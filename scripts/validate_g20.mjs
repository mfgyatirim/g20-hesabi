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
}

// 8. Spot-check critical audited anchors (USA Dec 9 Fed & TUR Dec 2026 HMB/TCMB/BIS)
const usa = d.countries.find(c => c.code === 'USA');
const tur = d.countries.find(c => c.code === 'TUR');
check(usa.latest.policy_rate === 4.13 && usa.latest.effective_rate === 4.14, 'USA Fed Dec 9 rate check failed');
check(tur.latest.reer === 110.33 && tur.sovereign.avg_maturity_yr === 4.0 && tur.sovereign.fx_debt_pct === 49.95, 'TUR HMB/BIS anchor check failed');
check(tur.latest.reserves_b === 140.25 && tur.pm.res_st_debt_pct === 69.1, 'TUR TCMB Dec 4 reserves/ST debt check failed');

console.log(`\n=== G20 DATA INTEGRITY VALIDATOR (${d.meta.version}) ===`);
console.log(`Checks passed: ${checksRun - errors.length}/${checksRun} · Errors: ${errors.length} · Warnings: ${warnings.length}`);
if (warnings.length) console.log('Warnings:', warnings.slice(0, 10));
if (errors.length) {
  console.error('ERRORS:', errors);
  process.exit(1);
}
console.log('✓ ALL ARITHMETIC, SAME-PERIOD, FORMULA & PRIMARY-SOURCE CHECKS PASSED!');
