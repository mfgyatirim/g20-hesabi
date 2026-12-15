/**
 * G20 Kamu Hesabı — IMF SDMX 3.0 & DataMapper Tamamlayıcı Birincil Veri Çekicisi
 * ==============================================================================
 * IMF Fiscal Monitor'ın standart tabloda boş bıraktığı 5 kritik G20 hücresini +
 * AB-27 PPP payını doğrudan resmî api.imf.org SDMX 3.0 & DataMapper API'lerinden
 * 0 TL ve sıfır API anahtarıyla otomatik çeker:
 *   1. SAU CAPB (Yapısal / Petrol Dışı Denge): IMF.MCD/MCDREO (SAU.GGXOFBXO_GDPXO.A)
 *   2. RUS Net Borç (Nakit-net): IMF FM Brüt Borç − IMF.STA/GFS_BS (RUS.S13.BS.F2_A_SP)
 *   3. IND & ARG Net Borç (Nakit-net): IMF FM Brüt Borç − IMF.STA/MFS_DC (DCORP_L_LT_S1311MIXED) / IMF.RES/WEO (NGDP)
 *   4. CHN Net Borç (Nakit-net): IMF FM Brüt Borç − IMF.STA/MFS_NSRF (CHN.CBS.NSRF_16D) / IMF.RES/WEO (NGDP)
 *   5. Tüm 20 G20 (EUN dahil) Dünya PPP GSYH Payı: IMF DataMapper PPPSH
 */

const UA = "G20KamuHesabi/2.0 (+https://mfgyatirim.github.io/g20-hesabi/)";
const round = (v, d = 2) => Math.round((v + Number.EPSILON) * 10 ** d) / 10 ** d;

async function fetchSdmxCsv(url, ms = 18000) {
  const r = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/vnd.sdmx.data+csv;version=2.0.0" },
    signal: AbortSignal.timeout(ms),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const lines = (await r.text()).trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const head = lines[0].split(",");
  return lines.slice(1).map((line) => {
    const cols = line.split(",");
    return Object.fromEntries(head.map((h, i) => [h, cols[i] ?? ""]));
  });
}

async function fetchJson(url, ms = 16000) {
  const r = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(ms) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

function normYm(sdmxPeriod) {
  const m = String(sdmxPeriod || "").match(/^(\d{4})-M(\d{2})$/);
  return m ? `${m[1]}-${m[2]}` : String(sdmxPeriod || "");
}

export async function syncImfSdmxSupplements(data, { noteChange = () => {}, todayIso = "" } = {}) {
  const byCode = new Map(data.countries.map((c) => [c.code, c]));
  const warnings = [];
  let reached = 0;

  // 1. Saudi Arabia (SAU): Official IMF MCDREO Non-Oil Fiscal Balance (% of Non-Oil GDP)
  try {
    const rows = await fetchSdmxCsv("https://api.imf.org/external/sdmx/3.0/data/dataflow/IMF.MCD/MCDREO/+/SAU.GGXOFBXO_GDPXO.A");
    reached++;
    const byYr = {};
    for (const r of rows) {
      if (r.COUNTRY !== "SAU" || r.INDICATOR !== "GGXOFBXO_GDPXO" || r.FREQUENCY !== "A") continue;
      const v = Number(r.OBS_VALUE);
      if (Number.isFinite(v)) byYr[r.TIME_PERIOD] = round(v, 2);
    }
    const sau = byCode.get("SAU");
    if (sau && typeof byYr["2026"] === "number") {
      const L = sau.latest;
      noteChange("SAU.capb_gdp", L.capb_gdp, byYr["2026"], "IMF MCDREO GGXOFBXO_GDPXO (2026)");
      L.capb_gdp = byYr["2026"];
      if (typeof byYr["2025"] === "number") L.capb_2025 = byYr["2025"];
      if (typeof byYr["2024"] === "number") L.capb_2024 = byYr["2024"];
      L.capb_basis = "non_oil_gdp";
      L.capb_src = "IMF MCDREO (GGXOFBXO_GDPXO)";
      L.capb_note_tr = "IMF MCDREO resmî petrol dışı mali denge (% petrol dışı GSYH; petrol ihracatçılarında standart çıktı açığı CAPB yerine kullanılır).";
      L.capb_note_en = "IMF MCDREO official non-oil fiscal balance (% of non-oil GDP; standard structural stance metric for oil exporters).";
      if (typeof L.capb_2025 === "number") {
        const imp26 = round(L.capb_2025 - L.capb_gdp, 2);
        noteChange("SAU.fiscal_impulse_2026", sau.pm.fiscal_impulse_2026, imp26, "IMF MCDREO Non-Oil Impulse");
        sau.pm.fiscal_impulse_2026 = imp26;
      }
      if (typeof L.capb_2024 === "number" && typeof L.capb_2025 === "number") {
        const imp25 = round(L.capb_2024 - L.capb_2025, 2);
        noteChange("SAU.fiscal_impulse_2025", sau.pm.fiscal_impulse_2025, imp25, "IMF MCDREO Non-Oil Impulse");
        sau.pm.fiscal_impulse_2025 = imp25;
      }
    }
  } catch (e) {
    warnings.push(`IMF MCDREO SAU CAPB: ${e.message}`);
  }

  // 2. IMF WEO Nominal GDP (national currency, units) for CHN, IND, ARG
  const weoNgdp = {};
  try {
    const rows = await fetchSdmxCsv("https://api.imf.org/external/sdmx/3.0/data/dataflow/IMF.RES/WEO/+/CHN,IND,ARG.NGDP.A?c%5BTIME_PERIOD%5D=ge:2025");
    reached++;
    for (const r of rows) {
      if (r.INDICATOR !== "NGDP" || r.FREQUENCY !== "A") continue;
      const v = Number(r.OBS_VALUE);
      if (Number.isFinite(v) && v > 0) {
        (weoNgdp[r.COUNTRY] ||= {})[r.TIME_PERIOD] = v;
      }
    }
  } catch (e) {
    warnings.push(`IMF WEO NGDP: ${e.message}`);
  }

  // 3. Russia (RUS): Official IMF GFS Balance Sheet S13 Currency & Deposits (% GDP) -> Cash-Net Debt
  try {
    const rows = await fetchSdmxCsv("https://api.imf.org/external/sdmx/3.0/data/dataflow/IMF.STA/GFS_BS/+/RUS.S13.BS.F2_A_SP.POGDP_PT.A?lastNObservations=1");
    reached++;
    const last = rows
      .filter((r) => r.COUNTRY === "RUS" && r.SECTOR === "S13" && r.GFS_GRP === "BS" && r.INDICATOR === "F2_A_SP" && r.TYPE_OF_TRANSFORMATION === "POGDP_PT" && r.FREQUENCY === "A" && r.OBS_VALUE !== "" && Number.isFinite(Number(r.OBS_VALUE)))
      .sort((a, b) => a.TIME_PERIOD.localeCompare(b.TIME_PERIOD))
      .at(-1);
    const rus = byCode.get("RUS");
    if (rus && last) {
      const assetsPct = round(Number(last.OBS_VALUE), 2);
      const netDebt = round(rus.latest.debt_gdp - assetsPct, 2);
      noteChange("RUS.net_debt_gdp", rus.latest.net_debt_gdp, netDebt, `IMF GFS_BS F2_A_SP (${last.TIME_PERIOD})`);
      rus.latest.net_debt_gdp = netDebt;
      rus.latest.net_debt_basis = "imf_cash_net";
      rus.latest.net_debt_assets_gdp = assetsPct;
      rus.latest.net_debt_period = last.TIME_PERIOD;
      rus.latest.net_debt_src = "IMF GFS_BS (F2_A_SP)";
      rus.latest.net_debt_note_tr = `Nakit-net kamu borcu: IMF FM brüt borç (%${rus.latest.debt_gdp.toFixed(1).replace(".", ",")}) eksi IMF GFS genel devlet nakit ve mevduat varlıkları (NWF likit hesaplar dahil, ${last.TIME_PERIOD}: %${assetsPct.toFixed(2).replace(".", ",")}).`;
      rus.latest.net_debt_note_en = `Cash-net public debt: IMF FM gross debt (${rus.latest.debt_gdp.toFixed(1)}%) minus IMF GFS general government currency & deposit assets incl. liquid NWF (${last.TIME_PERIOD}: ${assetsPct.toFixed(2)}%).`;
    }
  } catch (e) {
    warnings.push(`IMF GFS_BS RUS Net Debt: ${e.message}`);
  }

  // 4. India (IND) & Argentina (ARG): Official IMF MFS_DC Liabilities to Central Gov / IMF WEO NGDP -> Cash-Net Debt
  for (const code of ["IND", "ARG"]) {
    try {
      const rows = await fetchSdmxCsv(`https://api.imf.org/external/sdmx/3.0/data/dataflow/IMF.STA/MFS_DC/+/${code}.DCORP_L_LT_S1311MIXED.XDC.M?lastNObservations=1`);
      reached++;
      const last = rows
        .filter((r) => r.COUNTRY === code && r.INDICATOR === "DCORP_L_LT_S1311MIXED" && r.TYPE_OF_TRANSFORMATION === "XDC" && r.FREQUENCY === "M" && r.OBS_VALUE !== "" && Number.isFinite(Number(r.OBS_VALUE)))
        .sort((a, b) => a.TIME_PERIOD.localeCompare(b.TIME_PERIOD))
        .at(-1);
      const c = byCode.get(code);
      const gdp = weoNgdp[code]?.["2026"] || weoNgdp[code]?.["2025"];
      if (!c || !last || !gdp) continue;
      const dep = Number(last.OBS_VALUE);
      if (!(dep > 0)) continue;
      const assetsPct = round((dep / gdp) * 100, 2);
      const netDebt = round(c.latest.debt_gdp - assetsPct, 2);
      const per = normYm(last.TIME_PERIOD);
      noteChange(`${code}.net_debt_gdp`, c.latest.net_debt_gdp, netDebt, `IMF MFS_DC (${per}) / WEO NGDP`);
      c.latest.net_debt_gdp = netDebt;
      c.latest.net_debt_basis = "imf_cash_net";
      c.latest.net_debt_assets_gdp = assetsPct;
      c.latest.net_debt_period = per;
      c.latest.net_debt_src = "IMF MFS_DC / WEO";
      c.latest.net_debt_note_tr = `Nakit-net kamu borcu: IMF FM brüt borç (%${c.latest.debt_gdp.toFixed(1).replace(".", ",")}) eksi merkez bankası ve mevduat bankalarındaki kamu mevduatları (IMF MFS_DC ${per}: %${assetsPct.toFixed(2).replace(".", ",")} GSYH).`;
      c.latest.net_debt_note_en = `Cash-net public debt: IMF FM gross debt (${c.latest.debt_gdp.toFixed(1)}%) minus central government deposits in depository corporations (IMF MFS_DC ${per}: ${assetsPct.toFixed(2)}% GDP).`;
    } catch (e) {
      warnings.push(`IMF MFS_DC ${code} Net Debt: ${e.message}`);
    }
  }

  // 5. China (CHN): Official IMF MFS_NSRF PBOC Government Deposits (NSRF_16D) / IMF WEO NGDP -> Cash-Net Debt
  try {
    const rows = await fetchSdmxCsv("https://api.imf.org/external/sdmx/3.0/data/dataflow/IMF.STA/MFS_NSRF/+/CHN.CBS.NSRF_16D.XDC.M?lastNObservations=1");
    reached++;
    const last = rows
      .filter((r) => r.COUNTRY === "CHN" && r.MFS_SRVY === "CBS" && r.INDICATOR === "NSRF_16D" && r.TYPE_OF_TRANSFORMATION === "XDC" && r.FREQUENCY === "M" && r.OBS_VALUE !== "" && Number.isFinite(Number(r.OBS_VALUE)))
      .sort((a, b) => a.TIME_PERIOD.localeCompare(b.TIME_PERIOD))
      .at(-1);
    const chn = byCode.get("CHN");
    const gdp = weoNgdp.CHN?.["2026"] || weoNgdp.CHN?.["2025"];
    if (chn && last && gdp) {
      const dep = Number(last.OBS_VALUE);
      const assetsPct = round((dep / gdp) * 100, 2);
      const netDebt = round(chn.latest.debt_gdp - assetsPct, 2);
      const per = normYm(last.TIME_PERIOD);
      noteChange("CHN.net_debt_gdp", chn.latest.net_debt_gdp, netDebt, `IMF MFS_NSRF PBOC (${per}) / WEO NGDP`);
      chn.latest.net_debt_gdp = netDebt;
      chn.latest.net_debt_basis = "imf_cash_net";
      chn.latest.net_debt_assets_gdp = assetsPct;
      chn.latest.net_debt_period = per;
      chn.latest.net_debt_src = "IMF MFS_NSRF (PBOC) / WEO";
      chn.latest.net_debt_note_tr = `Nakit-net kamu borcu: IMF FM brüt borç (%${chn.latest.debt_gdp.toFixed(1).replace(".", ",")}) eksi PBoC kamu mali mevduatları (IMF MFS_NSRF ${per}: %${assetsPct.toFixed(2).replace(".", ",")} GSYH).`;
      chn.latest.net_debt_note_en = `Cash-net public debt: IMF FM gross debt (${chn.latest.debt_gdp.toFixed(1)}%) minus PBoC government fiscal deposits (IMF MFS_NSRF ${per}: ${assetsPct.toFixed(2)}% GDP).`;
    }
  } catch (e) {
    warnings.push(`IMF MFS_NSRF CHN Net Debt: ${e.message}`);
  }

  // 6. All 20 G20 economies (incl. EUN -> EU): IMF DataMapper World PPP GDP Share (PPPSH)
  try {
    const j = await fetchJson("https://www.imf.org/external/datamapper/api/v1/PPPSH");
    reached++;
    const vals = j?.values?.PPPSH || {};
    for (const c of data.countries) {
      const imfCode = c.code === "EUN" ? "EU" : c.code;
      const v26 = vals[imfCode]?.["2026"] ?? vals[imfCode]?.["2025"];
      if (typeof v26 === "number" && Number.isFinite(v26)) {
        const rv = round(v26, 2);
        if (c.latest.ppp_world_share !== rv) {
          noteChange(`${c.code}.ppp_world_share`, c.latest.ppp_world_share, rv, "IMF DataMapper PPPSH");
          c.latest.ppp_world_share = rv;
        }
      }
    }
  } catch (e) {
    warnings.push(`IMF DataMapper PPPSH: ${e.message}`);
  }

  if (reached > 0 && todayIso) {
    data.meta.api_watermarks = data.meta.api_watermarks || {};
    data.meta.api_watermarks.imf_sdmx_supplements = todayIso;
  }

  return { reached, warnings };
}
