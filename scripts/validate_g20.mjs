#!/usr/bin/env node
/**
 * G20 Kamu Hesabı — Automated Data Integrity & Arithmetic Consistency Validator
 * Run before every publish: node scripts/validate_g20.mjs
 * Writes the check count to meta.audit (shown in the UI). Use --check-only to leave the data files untouched.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { derivedFields, g4Texts, provenanceFields } from './derive_g20.mjs';
import { TENORS, cpiPeriod } from './apply_g20.mjs';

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
  // 1b. Zero missing core fiscal / PPP indicators across all 20 G20 economies
  check(typeof L.net_debt_gdp === 'number' && !Number.isNaN(L.net_debt_gdp), `${c.code}: Missing net_debt_gdp`);
  check(typeof L.capb_gdp === 'number' && !Number.isNaN(L.capb_gdp), `${c.code}: Missing capb_gdp`);
  check(typeof L.ppp_world_share === 'number' && L.ppp_world_share > 0, `${c.code}: Missing ppp_world_share`);
  if (L.net_debt_basis === 'imf_cash_net') {
    check(typeof L.net_debt_assets_gdp === 'number' && Math.abs((L.debt_gdp - L.net_debt_assets_gdp) - L.net_debt_gdp) <= 0.05, `${c.code}: Cash-net debt mismatch (${L.debt_gdp} - ${L.net_debt_assets_gdp} != ${L.net_debt_gdp})`);
  }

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

// 12. Perimeter & label consistency: catches a feed overwriting a value whose label says something else
const byCode = new Map(d.countries.map((c) => [c.code, c]));
for (const c of d.countries) {
  const L = c.latest;
  // 12a. latest.cpi is the national monthly print; pm.cpi_target_gap is derived from that same print
  const gapCalc = +(L.cpi - c.monetary.cpi_target).toFixed(2);
  check(Math.abs(gapCalc - c.pm.cpi_target_gap) <= 0.02, `${c.code}: latest.cpi (${L.cpi}) does not match cpi_target_gap (${c.pm.cpi_target_gap}); was "${L.cpi_period_en}" overwritten, or was only one of the two updated?`);
  // 12b. interest_rev is general government for every country: gross interest / revenue
  const irCalc = +((L.gross_interest_gdp / L.rev_gdp) * 100).toFixed(1);
  check(Math.abs(irCalc - L.interest_rev) <= 0.3, `${c.code}: interest_rev (${L.interest_rev}) is not gross interest / general government revenue (${irCalc})`);
}
// 12c. EU row: nominal GDP must be the EU-27 total (about 1.94x DEU+FRA+ITA), not the Euro Area (about 1.64x)
const big3 = ["DEU", "FRA", "ITA"].reduce((s, k) => s + byCode.get(k).latest.gdp_usd_b, 0);
const euGdp = byCode.get("EUN").latest.gdp_usd_b;
check(euGdp / big3 >= 1.8, `EUN: GDP ${euGdp} looks like the Euro Area, expected the EU-27 total`);
// 12d. Türkiye central-budget ratios come from one HMB release, the same one as the YTD figures
const hmb = tur.latest.hmb_ytd;
check(hmb && Math.abs((hmb.interest_bn / hmb.revenue_bn) * 100 - tur.latest.interest_rev_central) <= 0.06, 'TUR: interest_rev_central does not match hmb_ytd');
check(hmb && Math.abs((hmb.interest_bn / hmb.tax_bn) * 100 - tur.latest.interest_tax) <= 0.06, 'TUR: interest_tax does not match hmb_ytd');
check(hmb && Math.abs(hmb.revenue_bn - tur.fiscal_actuals.ytd.rev_local_b) <= 1, `TUR: hmb_ytd revenue (${hmb?.revenue_bn}) and YTD revenue (${tur.fiscal_actuals.ytd.rev_local_b}) are from different months`);
// 12e. IMF and HMB net debt are separate fields
check(typeof tur.latest.hmb_net_debt_gdp === 'number' && typeof tur.latest.net_debt_gdp === 'number', 'TUR: missing IMF or HMB net debt');
// 12f. Official local-currency redemptions must agree with the USD schedule at the programme rate
for (const c of d.countries) {
  const mw = c.maturity_wall;
  (mw?.schedule || []).filter((r) => r.local).forEach((r) => {
    const rate = mw.local_fx?.rate;
    check(rate > 0 && mw.local_fx.currency === r.local.currency && r.local.currency === c.fx.code, `${c.code} ${r.year}: local amounts without a matching programme FX rate`);
    const usd = (r.local.principal_dom_b + r.local.principal_fx_b) / rate;
    check(Math.abs(usd / r.principal_b - 1) <= 0.02, `${c.code} ${r.year}: official local principal implies $${usd.toFixed(1)}B, schedule says $${r.principal_b}B`);
  });
}

// 13. Derived fields must match the rates, yields and inflation they are computed from
for (const c of d.countries) {
  for (const [k, v] of Object.entries(derivedFields(c, byCode))) {
    const stored = c.pm[k];
    const tol = k.endsWith('_bp') ? 1 : k === 'twin_bal_gdp' ? 0.11 : 0.02;
    check(v === null ? stored === null : typeof stored === 'number' && Math.abs(stored - v) <= tol, `${c.code}: pm.${k} is stale (${stored}, inputs give ${v})`);
  }
}
// 14. Freshness labels: built from real observation dates, never later than the last run
for (const [k, f] of Object.entries(provenanceFields(d))) {
  const p = d.meta.provenance[k];
  check(p && p.mode === f.mode, `provenance.${k}: missing update mode`);
  check(p && ['period_tr', 'period_en', 'as_of'].every((x) => f[x] === undefined || p[x] === f[x]), `provenance.${k}: date label does not match the recorded observation dates`);
  check(f.mode === 'manual' || (f.as_of && f.as_of <= d.meta.updated_at), `provenance.${k}: as_of ${f.as_of} is missing or in the future`);
}
check(Object.keys(d.meta.provenance).every((k) => d.meta.provenance[k].mode), 'provenance: a row has no update mode');
const g4t = g4Texts(d.g4_liquidity, d.meta.api_watermarks || {});
check(Object.keys(g4t).every((k) => d.g4_liquidity[k] === g4t[k]), 'G4: commentary quotes numbers or dates that differ from the data');

// 15. Source tracking: every value has a source or an entry date, nothing is dated in the future, values are plausible
const fisher = (n, i) => ((1 + n / 100) / (1 + i / 100) - 1) * 100;
for (const c of [...d.countries, ...d.em_peers]) {
  const L = c.latest || c, f = d.meta.feeds?.[c.code];
  check(f && f.policy && f.yields && f.cpi, `${c.code}: no source record in meta.feeds`);
  if (!f) continue;
  for (const [k, cell] of Object.entries(f)) {
    check(cell.due || cell.hand_due, `${c.code}: ${k} has no due date`);
    check([cell.date, cell.hand_date, ...Object.values(cell.auto || {})].every((x) => !x || x <= d.meta.updated_at), `${c.code}: ${k} is dated after the last update`);
    check(k === 'ytd' || Boolean(cell.src) !== Boolean(cell.manual) || k === 'yields', `${c.code}: ${k} is neither automatic nor manual`);
  }
  const covered = [...Object.keys(f.yields.auto || {}), ...(f.yields.hand || [])];
  check(TENORS.filter((t) => typeof L[t] === 'number').every((t) => covered.includes(t)), `${c.code}: a yield has neither a source nor an entry date`);
  check(TENORS.every((t) => L[t] == null || (L[t] >= -1.5 && L[t] <= 60)), `${c.code}: implausible bond yield`);
  check(L.policy_rate >= -1 && L.policy_rate <= 120 && L.cpi >= -5 && L.cpi <= 300, `${c.code}: implausible policy rate or inflation`);
  if (c.latest) check(cpiPeriod(L.cpi_period_en) === f.cpi.period, `${c.code}: CPI label (${L.cpi_period_en}) does not match the recorded period (${f.cpi.period})`);
  else check(Math.abs(fisher(c.effective_rate, c.cpi) - c.real_expost) <= 0.02 && Math.abs(fisher(c.effective_rate, c.cpi_exp_12m) - c.real_exante) <= 0.02, `${c.code}: peer real rates are stale`);
}

console.log(`\n=== G20 DATA INTEGRITY VALIDATOR (${d.meta.version}) ===`);
console.log(`Checks passed: ${checksRun - errors.length}/${checksRun} · Errors: ${errors.length} · Warnings: ${warnings.length}`);
if (warnings.length) console.log('Warnings:', warnings.slice(0, 10));
if (errors.length) {
  console.error('ERRORS:', errors);
  process.exit(1);
}
console.log('✓ ALL ARITHMETIC, SAME-PERIOD, FORMULA, PERIMETER & ANCHOR CHECKS PASSED!');

// Publish the real check count so the UI never shows a hand-typed number
const audit = { checks: checksRun, errors: errors.length, warnings: warnings.length };
if (!process.argv.includes('--check-only') && JSON.stringify(d.meta.audit) !== JSON.stringify(audit)) {
  d.meta.audit = audit;
  const text = JSON.stringify(d, null, 2);
  const jsPath = DATA_PATH.replace(/\.json$/, '.js');
  const marker = 'window.G20_DATA = ';
  const oldJs = fs.readFileSync(jsPath, 'utf8');
  const header = oldJs.slice(0, Math.max(0, oldJs.indexOf(marker)));
  fs.writeFileSync(DATA_PATH, text + '\n', 'utf8');
  fs.writeFileSync(jsPath, `${header}${marker}${text};\n`, 'utf8');
  console.log(`meta.audit updated: ${audit.checks} checks`);
}
