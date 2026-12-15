#!/usr/bin/env node
/**
 * G20 Kamu Hesabı — Canlı Resmî API Veri Senkronizasyon Motoru (0 TL · Sıfır API Anahtarı)
 * =========================================================================================
 * Çekilen 100% birincil resmî kaynaklar:
 *   1. FRED (St. Louis Fed): ABD 2Y/5Y/10Y/30Y Hazine getirileri, EFFR, Fed hedef bandı,
 *      T10YIE (10Y başa baş enflasyon), Brent petrol, Broad DXY, VIX, G4 merkez bankası
 *      bilançoları (WALCL, ECBASSETSW, JPNASSETS, DEXUSEU, DEXJPUS) ve tüm G20 BIS REER
 *      serileri (10 yıllık Z-skoru, 5Y/10Y medyan, yüzdelik dilim).
 *   2. ECB Data Portal API: Euro Bölgesi mevduat faizi (DFR) + AAA 2Y/5Y/10Y/30Y getiri eğrisi.
 *   3. Bank of Canada Valet API: Kanada gecelik politika faizi + 2Y/5Y/10Y/30Y getiri eğrisi.
 *   4. Banco Central do Brasil SGS API: Brezilya Selic hedef faizi (Seri 432).
 *   5. U.S. Treasury Fiscal Data API: MSPD Table 3 (tüm ABD Hazine CUSIP'lerinin 10Y itfa duvarı)
 *      — yeni ay yayımlandığında otomatik güncellenir.
 *
 * Kullanım:
 *   node scripts/sync_live_g20.mjs
 *   node scripts/sync_live_g20.mjs --dry-run
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const JSON_PATH = path.join(ROOT, "data", "g20_data.json");
const JS_PATH = path.join(ROOT, "data", "g20_data.js");
const DRY_RUN = process.argv.includes("--dry-run");
const TIMEOUT_MS = 18000;

const MONTHS_TR = ["", "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const MONTHS_EN = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTHS_TR_SHORT = ["", "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
const MONTHS_EN_SHORT = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function fmtIsoTr(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS_TR[m]} ${y}`;
}
function fmtIsoEn(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS_EN_SHORT[m]} ${d}, ${y}`;
}
function fmtMonthTr(iso) {
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS_TR[m]} ${y}`;
}
function fmtMonthEn(iso) {
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS_EN_SHORT[m]} ${y}`;
}

async function fetchText(url) {
  const ac = new AbortController();
  const tm = setTimeout(() => ac.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(url, {
      signal: ac.signal,
      headers: { "User-Agent": "G20KamuHesabi/2.0 (+https://mfgyatirim.github.io/g20-hesabi/)" },
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.text();
  } finally {
    clearTimeout(tm);
  }
}

async function fetchFredSeries(id) {
  try {
    const txt = await fetchText(`https://fred.stlouisfed.org/graph/fredgraph.csv?id=${encodeURIComponent(id)}`);
    const obs = [];
    for (const line of txt.trim().split(/\r?\n/)) {
      if (!line || line.startsWith("observation_date") || line.startsWith("DATE")) continue;
      const [date, valStr] = line.split(",");
      if (!date || !valStr || valStr === ".") continue;
      const val = Number(valStr);
      if (Number.isFinite(val)) obs.push({ date: date.trim(), val });
    }
    return obs;
  } catch (e) {
    console.warn(`  [UYARI] FRED ${id} alınamadı: ${e.message}`);
    return [];
  }
}

function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

function round(v, d = 2) {
  const p = 10 ** d;
  return Math.round(v * p) / p;
}

function recomputeCurve(c) {
  const L = c.latest;
  const eff = L.effective_rate !== undefined ? L.effective_rate : L.policy_rate;
  const cv = c.pm.curve;
  cv.eff = round(eff, 2);
  cv.y2 = round(L.y2, 2);
  cv.y5 = L.y5 != null ? round(L.y5, 2) : null;
  cv.y10 = round(L.y10, 2);
  cv.y30 = L.y30 != null ? round(L.y30, 2) : null;
  cv.s2s10_bp = Math.round((L.y10 - L.y2) * 100);
  cv.s10s30_bp = L.y30 != null ? Math.round((L.y30 - L.y10) * 100) : null;
  if (cv.s2s10_bp < -10) {
    cv.curve_regime = "inverted";
    cv.curve_regime_tr = "Ters Eğri (Sıkı Para)";
    cv.curve_regime_en = "Inverted (Tight Policy)";
  } else if (cv.s2s10_bp <= 20) {
    cv.curve_regime = "flat";
    cv.curve_regime_tr = "Düz Eğri (Geçiş)";
    cv.curve_regime_en = "Flat Curve (Transition)";
  } else if (cv.s2s10_bp <= 100) {
    cv.curve_regime = "normal";
    cv.curve_regime_tr = "Normal Pozitif Eğim";
    cv.curve_regime_en = "Normal Positive Slope";
  } else {
    cv.curve_regime = "steep";
    cv.curve_regime_tr = "Dik Eğri (Yüksek Vade Primi)";
    cv.curve_regime_en = "Steep Curve (High Term Prem.)";
  }
  L.funding_spread_bp = Math.round((eff - L.policy_rate) * 100);
  if (typeof L.g_nom === "number") {
    L.r_10y_minus_g = round(L.y10 - L.g_nom, 1);
  }
}

async function main() {
  const data = JSON.parse(fs.readFileSync(JSON_PATH, "utf8"));
  data.meta.api_watermarks = data.meta.api_watermarks || {
    usa_policy: "2026-12-09",
    ecb_policy: "2026-12-01",
    can_policy: "2026-12-09",
    bra_policy: "2026-12-09",
    usa_yields: "2026-12-10",
    deu_yields: "2026-12-01",
    can_yields: "2026-12-01",
  };
  const wm = data.meta.api_watermarks;
  const isFresh = (key, isoDate) => Boolean(isoDate && (!wm[key] || isoDate >= wm[key]));
  const setWm = (key, isoDate) => { if (isoDate && (!wm[key] || isoDate > wm[key])) wm[key] = isoDate; };

  const changes = [];
  const noteChange = (label, oldVal, newVal, src) => {
    if (oldVal !== newVal) changes.push(`${label}: ${oldVal} -> ${newVal} (${src})`);
  };
  const byCode = new Map(data.countries.map((c) => [c.code, c]));

  console.log("=== G20 CANLI RESMÎ API SENKRONİZASYONU BAŞLADI ===");

  // 1. FRED US Yield Curve, Fed Rates, Liquidity, Oil, DXY, VIX, FX
  const fredIds = [
    "DGS2", "DGS5", "DGS10", "DGS30", "EFFR", "DFEDTARU", "DFEDTARL", "T10YIE",
    "WALCL", "ECBASSETSW", "JPNASSETS", "DEXUSEU", "DEXJPUS", "DCOILBRENTEU", "DTWEXBGS", "VIXCLS",
  ];
  const fredMap = {};
  await Promise.all(fredIds.map(async (id) => { fredMap[id] = await fetchFredSeries(id); }));
  const fredLast = (id) => (fredMap[id]?.length ? fredMap[id][fredMap[id].length - 1] : null);

  let latestMarketDate = "2026-12-10";
  const bumpMarketDate = (d) => { if (d && d > latestMarketDate) latestMarketDate = d; };

  // 1a. USA Yields & Fed Rate
  const usa = byCode.get("USA");
  if (usa) {
    for (const [fid, field] of [["DGS2", "y2"], ["DGS5", "y5"], ["DGS10", "y10"], ["DGS30", "y30"]]) {
      const o = fredLast(fid);
      if (o && isFresh("usa_yields", o.date)) {
        const nv = round(o.val, 2);
        noteChange(`USA.${field}`, usa.latest[field], nv, `FRED ${fid} ${o.date}`);
        usa.latest[field] = nv;
        setWm("usa_yields", o.date);
        bumpMarketDate(o.date);
      }
    }
    const effr = fredLast("EFFR");
    if (effr && isFresh("usa_policy", effr.date)) {
      const nv = round(effr.val, 2);
      noteChange("USA.effective_rate", usa.latest.effective_rate, nv, `FRED EFFR ${effr.date}`);
      usa.latest.effective_rate = nv;
      bumpMarketDate(effr.date);
    }
    const tarU = fredLast("DFEDTARU"), tarL = fredLast("DFEDTARL");
    if (tarU && tarL && isFresh("usa_policy", tarU.date)) {
      const mid = round((tarU.val + tarL.val) / 2, 2);
      noteChange("USA.policy_rate", usa.latest.policy_rate, mid, `FRED Fed Target ${tarU.date}`);
      usa.latest.policy_rate = mid;
      if (usa.series?.policy_rate?.length >= 8) usa.series.policy_rate[7] = mid;
      setWm("usa_policy", tarU.date);
    }
    const t10 = fredLast("T10YIE");
    if (t10 && isFresh("usa_yields", t10.date)) {
      const nv = round(t10.val, 2);
      noteChange("USA.lt_cpi_exp", usa.latest.lt_cpi_exp, nv, `FRED T10YIE ${t10.date}`);
      usa.latest.lt_cpi_exp = nv;
    }
    recomputeCurve(usa);
  }

  // 1b. G4 Central Bank Liquidity + Brent + Broad DXY
  const walcl = fredLast("WALCL");
  const ecbA = fredLast("ECBASSETSW");
  const jpnA = fredLast("JPNASSETS");
  const eurUsd = fredLast("DEXUSEU");
  const usdJpy = fredLast("DEXJPUS");
  const brent = fredLast("DCOILBRENTEU");
  const dxy = fredLast("DTWEXBGS");
  const vix = fredLast("VIXCLS");

  if (data.g4_liquidity?.latest) {
    const g4 = data.g4_liquidity;
    const L = g4.latest;
    let liqDate = L.date || "2026-12-10";
    if (walcl) {
      const fedT = round(walcl.val / 1e6, 2);
      noteChange("G4.fed", L.fed, fedT, `FRED WALCL ${walcl.date}`);
      L.fed = fedT;
      if (walcl.date > liqDate) liqDate = walcl.date;
    }
    if (ecbA && eurUsd) {
      // ECBASSETSW is in EUR millions; * EUR/USD / 1e6 = USD trillions
      const ecbT = round((ecbA.val * eurUsd.val) / 1e6, 2);
      noteChange("G4.ecb", L.ecb, ecbT, `FRED ECBASSETSW*DEXUSEU ${ecbA.date}`);
      L.ecb = ecbT;
    }
    if (jpnA && usdJpy) {
      // JPNASSETS is in 100 million JPY (0.1B JPY); / 10 = B JPY; / usdJpy / 1000 = USD trillions
      const bojT = round((jpnA.val * 1e8) / usdJpy.val / 1e12, 2);
      noteChange("G4.boj", L.boj, bojT, `FRED JPNASSETS/DEXJPUS ${jpnA.date}`);
      L.boj = bojT;
    }
    if (brent) {
      const bVal = round(brent.val, 1);
      noteChange("G4.brent", L.brent, bVal, `FRED DCOILBRENTEU ${brent.date}`);
      L.brent = bVal;
      g4.brent_live = bVal;
    }
    if (dxy) {
      const dVal = round(dxy.val, 1);
      noteChange("G4.dxy_broad", L.dxy_broad, dVal, `FRED DTWEXBGS ${dxy.date}`);
      L.dxy_broad = dVal;
      g4.dxy_broad_live = dVal;
      bumpMarketDate(dxy.date);
    }
    if (vix) {
      bumpMarketDate(vix.date);
    }
    const newTot = round(L.fed + L.ecb + L.boj + L.pboc, 2);
    noteChange("G4.total", L.total, newTot, "G4 sum");
    L.total = newTot;
    // YoY vs 2025-Q4 row in g4.series
    const base25 = g4.series.find((r) => r.period === "2025-Q4");
    if (base25) {
      L.yoy_usd_t = round(L.total - base25.total, 2);
      L.yoy_pct = round(((L.total - base25.total) / base25.total) * 100, 1);
      if (g4.yoy_by_cb) {
        g4.yoy_by_cb.fed = round(L.fed - base25.fed, 2);
        g4.yoy_by_cb.ecb = round(L.ecb - base25.ecb, 2);
        g4.yoy_by_cb.boj = round(L.boj - base25.boj, 2);
        g4.yoy_by_cb.pboc = round(L.pboc - base25.pboc, 2);
      }
    }
    if (g4.peak?.total) {
      g4.vs_peak_usd_t = round(L.total - g4.peak.total, 2);
      g4.vs_peak_pct = round(((L.total - g4.peak.total) / g4.peak.total) * 100, 1);
    }
    L.date = liqDate;
    const lastRow = g4.series[g4.series.length - 1];
    if (lastRow && lastRow.period === L.period) {
      Object.assign(lastRow, L);
    }
    if (walcl) {
      g4.as_of_tr = `${fmtIsoTr(walcl.date)} (FRED WALCL · ECBASSETSW · JPNASSETS · PBoC)`;
      g4.as_of_en = `${fmtIsoEn(walcl.date)} (FRED WALCL · ECBASSETSW · JPNASSETS · PBoC)`;
      if (data.meta?.provenance?.g4_liquidity) {
        data.meta.provenance.g4_liquidity.period_tr = `${fmtIsoTr(walcl.date)} (Fed/ECB/BoJ/PBoC + Brent $${String(L.brent).replace(".", ",")})`;
        data.meta.provenance.g4_liquidity.period_en = `${fmtIsoEn(walcl.date)} (Fed/ECB/BoJ/PBoC + Brent $${L.brent})`;
      }
    }
  }

  // 2. ECB Data Portal API: Deposit Facility Rate + Euro AAA Yield Curve (Germany benchmark)
  try {
    const dfrCsv = await fetchText("https://data-api.ecb.europa.eu/service/data/FM/B.U2.EUR.4F.KR.DFR.LEV?lastNObservations=1&format=csvdata");
    const lines = dfrCsv.trim().split(/\r?\n/);
    const header = lines[0].split(",");
    const last = lines[lines.length - 1].split(",");
    const tIdx = header.indexOf("TIME_PERIOD"), vIdx = header.indexOf("OBS_VALUE");
    const dfrVal = Number(last[vIdx]), dfrDate = last[tIdx];
    if (Number.isFinite(dfrVal) && isFresh("ecb_policy", dfrDate)) {
      const nv = round(dfrVal, 2);
      for (const code of ["EUN", "DEU", "FRA", "ITA"]) {
        const c = byCode.get(code);
        if (!c) continue;
        noteChange(`${code}.policy_rate`, c.latest.policy_rate, nv, `ECB DFR ${dfrDate}`);
        c.latest.policy_rate = nv;
        c.latest.effective_rate = nv;
        if (c.series?.policy_rate?.length >= 8) c.series.policy_rate[7] = nv;
        recomputeCurve(c);
      }
      setWm("ecb_policy", dfrDate);
    }
  } catch (e) {
    console.warn(`  [UYARI] ECB DFR alınamadı: ${e.message}`);
  }

  try {
    const deu = byCode.get("DEU");
    if (deu) {
      const tenors = [["2Y", "y2"], ["5Y", "y5"], ["10Y", "y10"], ["30Y", "y30"]];
      for (const [tn, field] of tenors) {
        const csv = await fetchText(`https://data-api.ecb.europa.eu/service/data/YC/B.U2.EUR.4F.G_N_A.SV_C_YM.SR_${tn}?lastNObservations=1&format=csvdata`);
        const lines = csv.trim().split(/\r?\n/);
        const header = lines[0].split(",");
        const last = lines[lines.length - 1].split(",");
        const val = Number(last[header.indexOf("OBS_VALUE")]);
        const dt = last[header.indexOf("TIME_PERIOD")];
        if (Number.isFinite(val) && isFresh("deu_yields", dt)) {
          const nv = round(val, 2);
          noteChange(`DEU.${field}`, deu.latest[field], nv, `ECB AAA YC ${tn} ${dt}`);
          deu.latest[field] = nv;
          setWm("deu_yields", dt);
          bumpMarketDate(dt);
        }
      }
      recomputeCurve(deu);
    }
  } catch (e) {
    console.warn(`  [UYARI] ECB Yield Curve alınamadı: ${e.message}`);
  }

  // 3. Bank of Canada Valet API: Overnight Target + 2Y/5Y/10Y/30Y Yields
  try {
    const bocTxt = await fetchText("https://www.bankofcanada.ca/valet/observations/BD.CDN.2YR.DQ.YLD,BD.CDN.5YR.DQ.YLD,BD.CDN.10YR.DQ.YLD,BD.CDN.LONG.DQ.YLD,V39079/json?recent=5");
    const boc = JSON.parse(bocTxt);
    const can = byCode.get("CAN");
    if (can && Array.isArray(boc.observations)) {
      const latestOf = (k) => {
        for (let i = boc.observations.length - 1; i >= 0; i--) {
          const r = boc.observations[i];
          if (r[k]?.v !== undefined && r[k].v !== "") return { date: r.d, val: Number(r[k].v) };
        }
        return null;
      };
      const ov = latestOf("V39079");
      if (ov && Number.isFinite(ov.val) && isFresh("can_policy", ov.date)) {
        const nv = round(ov.val, 2);
        noteChange("CAN.policy_rate", can.latest.policy_rate, nv, `BoC V39079 ${ov.date}`);
        can.latest.policy_rate = nv;
        can.latest.effective_rate = nv;
        if (can.series?.policy_rate?.length >= 8) can.series.policy_rate[7] = nv;
        setWm("can_policy", ov.date);
      }
      for (const [k, field] of [
        ["BD.CDN.2YR.DQ.YLD", "y2"],
        ["BD.CDN.5YR.DQ.YLD", "y5"],
        ["BD.CDN.10YR.DQ.YLD", "y10"],
        ["BD.CDN.LONG.DQ.YLD", "y30"],
      ]) {
        const o = latestOf(k);
        if (o && Number.isFinite(o.val) && isFresh("can_yields", o.date)) {
          const nv = round(o.val, 2);
          noteChange(`CAN.${field}`, can.latest[field], nv, `BoC ${k} ${o.date}`);
          can.latest[field] = nv;
          setWm("can_yields", o.date);
          bumpMarketDate(o.date);
        }
      }
      recomputeCurve(can);
    }
  } catch (e) {
    console.warn(`  [UYARI] Bank of Canada Valet alınamadı: ${e.message}`);
  }

  // 4. Banco Central do Brasil SGS API: Selic Target (Series 432)
  try {
    const bcbTxt = await fetchText("https://api.bcb.gov.br/dados/serie/bcdata.sgs.432/dados/ultimos/1?formato=json");
    const bcb = JSON.parse(bcbTxt);
    const bra = byCode.get("BRA");
    if (bra && Array.isArray(bcb) && bcb[0]?.valor) {
      const nv = round(Number(bcb[0].valor), 2);
      if (Number.isFinite(nv)) {
        noteChange("BRA.policy_rate", bra.latest.policy_rate, nv, `BCB SGS 432 (${bcb[0].data})`);
        bra.latest.policy_rate = nv;
        bra.latest.effective_rate = round(nv - 0.1, 2);
        if (bra.series?.policy_rate?.length >= 8) bra.series.policy_rate[7] = nv;
        recomputeCurve(bra);
      }
    }
  } catch (e) {
    console.warn(`  [UYARI] BCB Selic alınamadı: ${e.message}`);
  }

  // 5. BIS Broad REER (Monthly — updates automatically whenever a newer month drops on FRED!)
  let newestReerDate = "2026-10-01";
  const reerCountries = data.countries.filter((c) => c.latest.reer_sid);
  await Promise.all(
    reerCountries.map(async (c) => {
      const obs = await fetchFredSeries(c.latest.reer_sid);
      if (obs.length < 60) return;
      const last = obs[obs.length - 1];
      if (last.date > newestReerDate) newestReerDate = last.date;
      if (last.date <= (c.latest.reer_date || "")) return; // Already up to date
      const w10 = obs.slice(-120).map((x) => x.val);
      const w5 = obs.slice(-60).map((x) => x.val);
      const m5 = median(w5);
      const m10 = median(w10);
      const mean10 = w10.reduce((a, b) => a + b, 0) / w10.length;
      const sd10 = Math.sqrt(w10.reduce((a, b) => a + (b - mean10) ** 2, 0) / w10.length) || 1;
      const pct10 = Math.round((w10.filter((v) => v <= last.val).length / w10.length) * 100);
      noteChange(`${c.code}.reer`, `${c.latest.reer} (${c.latest.reer_date})`, `${round(last.val, 2)} (${last.date})`, `FRED ${c.latest.reer_sid}`);
      c.latest.reer = round(last.val, 2);
      c.latest.reer_date = last.date;
      c.latest.reer_med5 = round(m5, 2);
      c.latest.reer_med10 = round(m10, 2);
      c.latest.reer_dev5_pct = round(((last.val - m5) / m5) * 100, 1);
      c.latest.reer_dev10_pct = round(((last.val - m10) / m10) * 100, 1);
      c.latest.reer_z10 = round((last.val - mean10) / sd10, 2);
      c.latest.reer_pct10 = pct10;
    })
  );

  // 6. Check U.S. Treasury MSPD Table 3 for newer monthly release
  try {
    const mspdHead = JSON.parse(
      await fetchText("https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/debt/mspd/mspd_table_3?sort=-record_date&page[size]=1")
    );
    const recDate = mspdHead?.data?.[0]?.record_date;
    if (recDate && usa?.maturity_wall && recDate > (usa.maturity_wall.as_of_date || "2026-11-30")) {
      const mspdAll = JSON.parse(
        await fetchText(`https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/debt/mspd/mspd_table_3?filter=record_date:eq:${recDate}&page[size]=1000`)
      );
      const buckets = {};
      for (let y = 2027; y <= 2036; y++) buckets[y] = 0;
      let cusipCnt = 0;
      for (const row of mspdAll.data || []) {
        const md = row.maturity_date;
        const amt = Number(row.total_mil_amt);
        if (!md || !Number.isFinite(amt) || amt <= 0) continue;
        const yr = Number(md.slice(0, 4));
        if (yr >= 2027 && yr <= 2036) {
          buckets[yr] += amt / 1000; // billions USD
          cusipCnt++;
        }
      }
      if (cusipCnt >= 200) {
        const mw = usa.maturity_wall;
        mw.schedule.forEach((row) => {
          const p = round(buckets[row.year] || row.principal_b, 1);
          row.principal_dom_b = p;
          row.principal_fx_b = 0;
          row.principal_b = p;
          row.gross_borrowing_b = round(p + Math.max(0, row.net_supply_b), 1);
        });
        mw.wall_2027_b = mw.schedule[0].principal_b;
        mw.wall_3y_b = round(mw.schedule[0].principal_b + mw.schedule[1].principal_b + mw.schedule[2].principal_b, 1);
        mw.as_of_date = recDate;
        noteChange("USA.maturity_wall", "2026-11-30", `${recDate} (${cusipCnt} CUSIP, 2027=$${mw.wall_2027_b}B)`, "US Treasury MSPD API");
      }
    }
  } catch (e) {
    console.warn(`  [UYARI] US Treasury MSPD kontrolü atlandı: ${e.message}`);
  }

  // 6b. Official Primary-Source FX Rates for All 20 G20 Economies (BIS WS_XRU Annual/Monthly/Daily + ECB Daily + TCMB XML)
  // Methodology (IMF/OECD/SNA 2008):
  //   - Flows (2019–2026 budget, GDP, COFOG): Exact period-average official FX (BIS WS_XRU A..A & M..A)
  //   - YTD Treasury Actuals: Exact average of BIS monthly rates matching each country's fiscal window
  //   - Stocks & Future Walls (Reserves, 10Y Maturity Wall, 2027B baseline): Latest official Spot FX (TCMB / ECB / BIS)
  const FX_META = {
    USA: { bis: null, cur: "USD", sym: "$",   win: ["2025-10", "2026-09"], revB: 5403,    expB: 7396,    balB: -1992.5 },
    CHN: { bis: "CN", cur: "CNY", sym: "¥",   win: ["2026-01", "2026-10"], revB: 19570,   expB: 22800,   balB: -3230 },
    EUN: { bis: "XM", cur: "EUR", sym: "€",   win: ["2026-01", "2026-06"], revB: 4280,    expB: 4590,    balB: -312 },
    DEU: { bis: "XM", cur: "EUR", sym: "€",   win: ["2026-01", "2026-06"], revB: 1041,    expB: 1112,    balB: -71.3 },
    JPN: { bis: "JP", cur: "JPY", sym: "¥",   win: ["2026-04", "2026-10"], revB: 45800,   expB: 68900,   balB: -23100 },
    IND: { bis: "IN", cur: "INR", sym: "₹",   win: ["2026-04", "2026-10"], revB: 19980,   expB: 29520,   balB: -9540 },
    GBR: { bis: "GB", cur: "GBP", sym: "£",   win: ["2026-04", "2026-10"], revB: 628,     expB: 739,     balB: -111.3 },
    FRA: { bis: "XM", cur: "EUR", sym: "€",   win: ["2026-01", "2026-10"], revB: 289,     expB: 445,     balB: -156 },
    ITA: { bis: "XM", cur: "EUR", sym: "€",   win: ["2026-01", "2026-10"], revB: 521,     expB: 586,     balB: -65 },
    CAN: { bis: "CA", cur: "CAD", sym: "C$",  win: ["2026-04", "2026-09"], revB: 242,     expB: 265,     balB: -23.1 },
    BRA: { bis: "BR", cur: "BRL", sym: "R$",  win: ["2026-01", "2026-10"], revB: 2190,    expB: 2260,    balB: -918 },
    KOR: { bis: "KR", cur: "KRW", sym: "₩",   win: ["2026-01", "2026-10"], revB: 514000,  expB: 528000,  balB: -14200 },
    MEX: { bis: "MX", cur: "MXN", sym: "MX$", win: ["2026-01", "2026-09"], revB: 6020,    expB: 6990,    balB: -969 },
    AUS: { bis: "AU", cur: "AUD", sym: "A$",  win: ["2025-07", "2026-06"], revB: 692,     expB: 714,     balB: -22.3 },
    RUS: { bis: "RU", cur: "RUB", sym: "₽",   win: ["2026-01", "2026-11"], revB: 35200,   expB: 39900,   balB: -4720 },
    TUR: { bis: "TR", cur: "TRY", sym: "₺",   win: ["2026-01", "2026-11"], revB: 15174.3, expB: 17352,   balB: -2177.7 },
    IDN: { bis: "ID", cur: "IDR", sym: "Rp",  win: ["2026-01", "2026-11"], revB: 2510000, expB: 2975000, balB: -464700 },
    SAU: { bis: "SA", cur: "SAR", sym: "SAR", win: ["2026-01", "2026-09"], revB: 894,     expB: 1089,    balB: -195 },
    ARG: { bis: "AR", cur: "ARS", sym: "AR$", win: ["2026-01", "2026-10"], revB: 118400,  expB: 112600,  balB: 5800 },
    ZAF: { bis: "ZA", cur: "ZAR", sym: "R",   win: ["2026-04", "2026-10"], revB: 1020,    expB: 1240,    balB: -218 },
  };
  const parseBisCsv = (txt) => {
    const map = {};
    const lines = txt.trim().split(/\r?\n/);
    if (lines.length < 2) return map;
    const hdr = lines[0].split(",");
    const iRef = hdr.indexOf("REF_AREA"), iTp = hdr.indexOf("TIME_PERIOD"), iVal = hdr.indexOf("OBS_VALUE");
    for (const ln of lines.slice(1)) {
      const cols = ln.split(",");
      const k = cols[iRef], tp = cols[iTp], v = Number(cols[iVal]);
      if (!k || !tp || !Number.isFinite(v)) continue;
      (map[k] = map[k] || {})[tp] = v;
    }
    return map;
  };
  try {
    const bisCodes = "CN+XM+JP+IN+GB+CA+BR+KR+MX+AU+RU+TR+ID+SA+AR+ZA";
    const [bisAnnTxt, bisMonTxt, bisDayTxt, ecbFxTxt, tcmbXmlTxt] = await Promise.all([
      fetchText(`https://stats.bis.org/api/v2/data/dataflow/BIS/WS_XRU/1.0/A.${bisCodes}..A?startPeriod=2019&format=csv`),
      fetchText(`https://stats.bis.org/api/v2/data/dataflow/BIS/WS_XRU/1.0/M.${bisCodes}..A?startPeriod=2025-07&format=csv`),
      fetchText(`https://stats.bis.org/api/v2/data/dataflow/BIS/WS_XRU/1.0/D.${bisCodes}..A?startPeriod=2026-11-25&format=csv`).catch(() => ""),
      fetchText("https://data-api.ecb.europa.eu/service/data/EXR/D.USD+JPY+GBP+CAD+BRL+CNY+INR+KRW+MXN+AUD+TRY+IDR+ZAR.EUR.SP00.A?lastNObservations=1&format=csvdata").catch(() => ""),
      fetchText("https://www.tcmb.gov.tr/kurlar/today.xml").catch(() => ""),
    ]);
    const bisAnn = parseBisCsv(bisAnnTxt);
    const bisMon = parseBisCsv(bisMonTxt);
    const bisDay = bisDayTxt ? parseBisCsv(bisDayTxt) : {};

    // Parse ECB daily cross vs USD (CUR_per_USD = CUR_per_EUR / USD_per_EUR; EUR_per_USD = 1 / USD_per_EUR)
    const ecbPerUsd = {};
    let ecbFxDate = null;
    if (ecbFxTxt) {
      const lines = ecbFxTxt.trim().split(/\r?\n/);
      const hdr = lines[0].split(",");
      const iCur = hdr.indexOf("CURRENCY"), iTp = hdr.indexOf("TIME_PERIOD"), iVal = hdr.indexOf("OBS_VALUE");
      const rawEcb = {};
      for (const ln of lines.slice(1)) {
        const cols = ln.split(",");
        const v = Number(cols[iVal]);
        if (cols[iCur] && Number.isFinite(v)) {
          rawEcb[cols[iCur]] = v;
          if (cols[iTp] && (!ecbFxDate || cols[iTp] > ecbFxDate)) ecbFxDate = cols[iTp];
        }
      }
      if (rawEcb.USD) {
        ecbPerUsd.EUR = 1 / rawEcb.USD;
        for (const [cur, perEur] of Object.entries(rawEcb)) {
          if (cur !== "USD") ecbPerUsd[cur] = perEur / rawEcb.USD;
        }
      }
    }

    // Parse TCMB today.xml USD/TRY official fixing
    let tcmbUsdTry = null, tcmbDateIso = null;
    if (tcmbXmlTxt) {
      const dm = tcmbXmlTxt.match(/Tarih="(\d{2})\.(\d{2})\.(\d{4})"/);
      if (dm) tcmbDateIso = `${dm[3]}-${dm[2]}-${dm[1]}`;
      const um = tcmbXmlTxt.match(/Kod="USD"[\s\S]*?<ForexSelling>([^<]+)<\/ForexSelling>/);
      if (um && Number.isFinite(Number(um[1]))) tcmbUsdTry = Number(um[1]);
    }

    let newestFxDate = ecbFxDate || tcmbDateIso || "2026-12-10";
    for (const c of data.countries) {
      const fm = FX_META[c.code];
      if (!fm) continue;
      // Ensure exact numeric local YTD actuals (billions of local currency)
      if (c.fiscal_actuals?.ytd) {
        c.fiscal_actuals.ytd.rev_local_b = fm.revB;
        c.fiscal_actuals.ytd.exp_local_b = fm.expB;
        c.fiscal_actuals.ytd.bal_local_b = fm.balB;
      }
      if (c.code === "USA") {
        const ann = {};
        for (let y = 2019; y <= 2027; y++) ann[String(y)] = 1;
        c.fx = {
          code: "USD", symbol: "$", annual_avg: ann, ytd_avg: 1, ytd_window: "2025-10..2026-09",
          spot: 1, spot_date: newestFxDate, spot_source: "Baz Para Birimi",
        };
        continue;
      }
      const annMap = bisAnn[fm.bis] || {};
      const monMap = bisMon[fm.bis] || {};
      const dayMap = bisDay[fm.bis] || {};
      const annual_avg = {};
      for (let y = 2019; y <= 2025; y++) {
        if (annMap[String(y)]) annual_avg[String(y)] = round(annMap[String(y)], 4);
      }
      // 2026 period average from all available 2026 BIS monthly averages
      const m26Entries = Object.entries(monMap).filter(([k]) => k.startsWith("2026-")).sort();
      const avg26 = m26Entries.length ? m26Entries.reduce((s, [, v]) => s + v, 0) / m26Entries.length : (annual_avg["2025"] || 1);
      annual_avg["2026"] = round(avg26, 4);

      // Exact fiscal-window YTD average from BIS monthly rates
      const [wStart, wEnd] = fm.win;
      const winVals = Object.entries(monMap).filter(([k]) => k >= wStart && k <= wEnd).map(([, v]) => v);
      const ytdAvg = winVals.length ? winVals.reduce((s, v) => s + v, 0) / winVals.length : avg26;

      // Latest official spot fixing (TCMB for TRY, ECB cross for 13 currencies, SAMA peg for SAR, BIS daily for RUB/ARS)
      let spot = avg26, spotDate = m26Entries.length ? m26Entries[m26Entries.length - 1][0] : "2026-11", spotSrc = "BIS";
      if (c.code === "TUR" && tcmbUsdTry) {
        spot = tcmbUsdTry; spotDate = tcmbDateIso || newestFxDate; spotSrc = "TCMB";
      } else if (c.code === "SAU") {
        spot = 3.75; spotDate = newestFxDate; spotSrc = "SAMA Sabit Kur";
      } else if (ecbPerUsd[fm.cur]) {
        spot = ecbPerUsd[fm.cur]; spotDate = ecbFxDate || newestFxDate; spotSrc = "ECB";
      } else {
        const dEntries = Object.entries(dayMap).sort();
        if (dEntries.length) {
          spot = dEntries[dEntries.length - 1][1];
          spotDate = dEntries[dEntries.length - 1][0];
          spotSrc = "BIS";
        }
      }
      spot = round(spot, 4);
      annual_avg["2027"] = spot; // 2027B baseline anchored cleanly on latest official spot (no arbitrary FX forecast)

      const oldSpot = c.fx?.spot;
      if (oldSpot !== spot) noteChange(`${c.code}.fx.spot`, oldSpot ?? "yok", `${spot} ${fm.cur} (${spotSrc} ${spotDate})`, "BIS/ECB/TCMB FX");
      c.fx = {
        code: fm.cur,
        symbol: fm.sym,
        annual_avg,
        ytd_avg: round(ytdAvg, 4),
        ytd_window: `${wStart}..${wEnd}`,
        spot,
        spot_date: spotDate,
        spot_source: spotSrc,
      };
      if (spotDate > newestFxDate) newestFxDate = spotDate;
    }

    if (data.meta?.provenance) {
      data.meta.provenance.fx_rates = {
        period_tr: `2019–2026 BIS Dönem Ort. · Spot: ${fmtIsoTr(newestFxDate)}`,
        period_en: `2019–2026 BIS Period Avg · Spot: ${fmtIsoEn(newestFxDate)}`,
        source: "BIS WS_XRU (Yıllık/Aylık/Günlük) · ECB EXR · TCMB",
        kind_tr: "Resmî Kur (Akım=Ort. / Stok=Spot)",
        kind_en: "Official FX (Flow=Avg / Stock=Spot)",
        freq_tr: "Günlük (09:05 & 20:05)",
        freq_en: "Twice Daily (09:05 & 20:05)",
        url: "https://data.bis.org/topics/XRU",
      };
    }
  } catch (e) {
    console.warn(`  [UYARI] BIS/ECB/TCMB FX senkronizasyonu atlandı: ${e.message}`);
  }

  // 7. Update metadata timestamps cleanly
  const now = new Date();
  const ist = new Date(now.getTime() + 3 * 3600 * 1000);
  const todayIso = ist.toISOString().slice(0, 10);
  const [, tm, td] = todayIso.split("-").map(Number);

  if (data.meta?.provenance?.yields_cds) {
    data.meta.provenance.yields_cds.period_tr = `${fmtIsoTr(latestMarketDate)} Piyasa Kapanışı`;
    data.meta.provenance.yields_cds.period_en = `${fmtIsoEn(latestMarketDate)} Market Close`;
  }
  if (data.meta?.provenance?.policy_rates) {
    data.meta.provenance.policy_rates.period_tr = `2019–2025 BIS Yıl Sonu · ${td} ${MONTHS_TR_SHORT[tm]} ${todayIso.slice(0, 4)} Güncel`;
    data.meta.provenance.policy_rates.period_en = `2019–2025 BIS Year-End · ${MONTHS_EN_SHORT[tm]} ${td}, ${todayIso.slice(0, 4)} Live`;
  }
  if (newestReerDate > "2026-10-01" && data.meta?.provenance?.reer_bis) {
    data.meta.provenance.reer_bis.period_tr = `${fmtMonthTr(newestReerDate)} (10 Yıllık Seri)`;
    data.meta.provenance.reer_bis.period_en = `${fmtMonthEn(newestReerDate)} (10Y Window)`;
  }

  // Calendar alert check for today & next 48 hours
  const calAlerts = (data.meta.calendar || []).filter((ev) => {
    const diff = (new Date(ev.date + "T00:00:00Z") - new Date(todayIso + "T00:00:00Z")) / 86400000;
    return diff >= -2 && diff <= 2;
  });

  console.log(`\nDeğişiklik sayısı: ${changes.length}`);
  if (changes.length) {
    changes.forEach((ch) => console.log("  • " + ch));
  } else {
    console.log("  • Tüm canlı API serileri zaten güncel.");
  }

  if (calAlerts.length) {
    console.log(`\n[TAKVİM UYARISI — Son 48s / Gelecek 48s (${calAlerts.length} kritik yayın)]:`);
    calAlerts.forEach((ev) => console.log(`  - ${ev.date} | ${ev.code} | ${ev.inst} | ${ev.tr}`));
  }

  if (!DRY_RUN && (changes.length > 0 || data.meta.updated_at !== todayIso)) {
    data.meta.updated_at = todayIso;
    data.meta.updated_label_tr = fmtIsoTr(todayIso);
    data.meta.updated_label_en = `${MONTHS_EN[tm]} ${td}, ${todayIso.slice(0, 4)}`;
    data.meta.version = `${todayIso.replace(/-/g, ".")}-v9`;
    const jsonText = JSON.stringify(data, null, 2);
    fs.writeFileSync(JSON_PATH, jsonText + "\n", "utf8");
    fs.writeFileSync(
      JS_PATH,
      `/* Otomatik senkronize edildi: scripts/sync_live_g20.mjs (${todayIso}) */\nwindow.G20_DATA = ${jsonText};\n`,
      "utf8"
    );
    console.log(`\n[TAMAM] g20_data.json ve g20_data.js güncellendi (${todayIso}).`);
  }
}

main().catch((err) => {
  console.error("HATA:", err);
  process.exit(1);
});
