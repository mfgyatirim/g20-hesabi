#!/usr/bin/env node
/**
 * G20 Kamu Hesabı — Automated Data Integrity & Arithmetic Consistency Validator
 * Run before every publish: node scripts/validate_g20.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.resolve(__dirname, '..', 'data', 'g20_data.json');
const d = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));

const errors = [];
const warnings = [];
let checksRun = 0;

function check(cond, msg, isWarn = false) {
  checksRun++;
  if (!cond) (isWarn ? warnings : errors).push(msg);
}

// 1. Country completeness & 0 NaN/undefined on core indicators
check(d.countries.length === 20, `Expected 20 G20 economies, got ${d.countries.length}`);
check(Array.isArray(d.em_peers) && d.em_peers.length >= 7, `Expected >=7 EM peers, got ${d.em_peers?.length}`);
check(d.cds_model && d.cds_model.r2 >= 0.70, `CDS OLS R² too low: ${d.cds_model?.r2}`);
check(d.meta.provenance && Object.keys(d.meta.provenance).length >= 7, 'Missing cell-level provenance catalog');

for (const c of d.countries) {
  const L = c.latest, m = c.pm, s = c.series;
  // 2. 9-year arithmetic identity checks: bal + net_int = primary_bal (180 cells!)
  for (let i = 0; i < 9; i++) {
    const yr = d.meta.years[i];
    const pbDiff = Math.abs((s.fiscal_bal[i] + s.interest_gdp[i]) - s.primary_bal[i]);
    check(pbDiff <= 0.25, `${c.code} ${yr}: bal(${s.fiscal_bal[i]}) + int(${s.interest_gdp[i]}) != pb(${s.primary_bal[i]})`);
    const revExpDiff = Math.abs((s.rev_gdp[i] - s.exp_gdp[i]) - s.fiscal_bal[i]);
    check(revExpDiff <= 0.35, `${c.code} ${yr}: rev(${s.rev_gdp[i]}) - exp(${s.exp_gdp[i]}) != bal(${s.fiscal_bal[i]})`, true);
  }

  // 3. Same-period BIS Total Economy Debt (2024-Q4)
  const totCalc = +(m.pub_debt_2024 + m.hh_debt_gdp + m.corp_debt_gdp).toFixed(1);
  check(Math.abs(totCalc - m.total_econ_debt_gdp) <= 0.15, `${c.code}: Total debt mismatch ${totCalc} vs ${m.total_econ_debt_gdp}`);

  // 4. Debt sustainability sign consistency (r_eff - g vs pb*)
  const pbStarCalc = +(((L.r_eff - L.g_nom) / (100 + L.g_nom)) * L.debt_gdp).toFixed(2);
  check(Math.abs(pbStarCalc - L.pb_star) <= 0.05, `${c.code}: pb* mismatch ${pbStarCalc} vs ${L.pb_star}`);

  // 5. Curve arithmetic: 10Y - 2Y
  check(Math.abs(Math.round((L.y10 - L.y2) * 100) - m.curve.s2s10_bp) <= 1, `${c.code}: 2s10s spread mismatch`);

  // 6. REER 10Y Z-Score presence & non-stale date
  check(typeof L.reer_z10 === 'number' && !Number.isNaN(L.reer_z10), `${c.code}: Missing 10Y REER Z-Score`);
  check(L.reer_date >= '2026-09-01', `${c.code}: Stale REER date ${L.reer_date}`, true);

  // 7. Twin balance arithmetic
  const twinCalc = +(L.fiscal_bal + L.ca_gdp).toFixed(1);
  check(Math.abs(twinCalc - m.twin_bal_gdp) <= 0.15, `${c.code}: Twin balance mismatch ${twinCalc} vs ${m.twin_bal_gdp}`);

  // 8. 10-Year Sovereign Maturity Wall (2027-2036) identities (v8)
  const mw = c.maturity_wall;
  check(mw && Array.isArray(mw.schedule) && mw.schedule.length === 10, `${c.code}: Missing 10Y maturity wall schedule`);
  if (mw && mw.schedule) {
    mw.schedule.forEach((r) => {
      const pSum = +(r.principal_dom_b + r.principal_fx_b).toFixed(1);
      check(Math.abs(pSum - r.principal_b) <= 0.15, `${c.code} ${r.year}: dom+fx(${pSum}) != principal(${r.principal_b})`);
      const gbCalc = +(r.principal_b + Math.max(0, r.net_supply_b)).toFixed(1);
      check(Math.abs(gbCalc - r.gross_borrowing_b) <= 0.15, `${c.code} ${r.year}: gross_borr(${r.gross_borrowing_b}) != ${gbCalc}`);
    });
    const w3Calc = +(mw.schedule[0].principal_b + mw.schedule[1].principal_b + mw.schedule[2].principal_b).toFixed(1);
    check(Math.abs(w3Calc - mw.wall_3y_b) <= 0.2, `${c.code}: 3Y wall mismatch ${w3Calc} vs ${mw.wall_3y_b}`);
  }

  // 9. 5Y Seasonality YTD check (v8)
  const ytd = c.fiscal_actuals.ytd;
  check(typeof ytd.med5_pct === 'number' && Math.abs(+(ytd.exec_pct - ytd.med5_pct).toFixed(1) - ytd.dev_vs_med5_pp) <= 0.15, `${c.code}: 5Y seasonality dev mismatch`);

  // 9b. Primary-Source FX Rate completeness (BIS WS_XRU 2019–2027 + YTD avg + Spot)
  const fx = c.fx;
  check(fx && typeof fx.spot === 'number' && fx.spot > 0 && typeof fx.ytd_avg === 'number' && fx.ytd_avg > 0, `${c.code}: Missing/invalid fx spot or ytd_avg`);
  if (fx && fx.annual_avg) {
    for (const yr of d.meta.years) {
      check(typeof fx.annual_avg[String(yr)] === 'number' && fx.annual_avg[String(yr)] > 0, `${c.code} ${yr}: Missing annual_avg FX`);
    }
  }
  check(typeof ytd.rev_local_b === 'number' && typeof ytd.exp_local_b === 'number' && typeof ytd.bal_local_b === 'number', `${c.code}: Missing numeric YTD local currency figures`);
}

// 10. Turkey 7-item HMB Seasonality identities (v8)
check(d.seasonality && Array.isArray(d.seasonality.tur_items) && d.seasonality.tur_items.length === 7, 'Missing 7-item TUR HMB seasonality table');
if (d.seasonality?.tur_items) {
  d.seasonality.tur_items.forEach((it) => {
    const execC = +(it.actual_10m_bn / it.budget_2026_bn * 100).toFixed(1);
    check(Math.abs(execC - it.actual_exec_pct) <= 0.15, `TUR ${it.key}: exec% mismatch ${execC} vs ${it.actual_exec_pct}`);
    const devC = +(it.actual_exec_pct - it.med5_pct).toFixed(1);
    check(Math.abs(devC - it.dev_vs_med5_pp) <= 0.15, `TUR ${it.key}: dev mismatch ${devC} vs ${it.dev_vs_med5_pp}`);
  });
}

// 11. Spot-check critical audited anchors (Dynamic-safe for live daily FRED/ECB/BoC/BCB/HMB/TCMB syncs)
const usa = d.countries.find(c => c.code === 'USA');
const tur = d.countries.find(c => c.code === 'TUR');
check(typeof usa.latest.policy_rate === 'number' && Math.abs(usa.latest.effective_rate - usa.latest.policy_rate) <= 0.5, 'USA Fed policy vs effective rate sanity check failed');
check(usa.maturity_wall.wall_2027_b >= 5000 && usa.maturity_wall.source_type === 'official_schedule', 'USA MSPD live 2027 wall anchor check failed');
check(tur.latest.reer >= 80 && tur.sovereign.avg_maturity_yr >= 2.0 && tur.sovereign.fx_debt_pct >= 20 && tur.sovereign.fx_debt_pct <= 80, 'TUR HMB/BIS anchor check failed');
check(tur.latest.reserves_b >= 100 && tur.pm.res_st_debt_pct >= 30 && tur.pm.res_st_debt_pct <= 150, 'TUR TCMB reserves/ST debt sanity check failed');

console.log(`\n=== G20 DATA INTEGRITY VALIDATOR (${d.meta.version}) ===`);
console.log(`Checks passed: ${checksRun - errors.length}/${checksRun} · Errors: ${errors.length} · Warnings: ${warnings.length}`);
if (warnings.length) console.log('Warnings:', warnings.slice(0, 10));
if (errors.length) {
  console.error('ERRORS:', errors);
  process.exit(1);
}
console.log('✓ ALL ARITHMETIC, SAME-PERIOD, FORMULA & PRIMARY-SOURCE CHECKS PASSED!');
