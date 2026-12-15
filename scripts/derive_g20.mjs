/**
 * G20 Kamu Hesabı — Türetilmiş alanlar ve güncellik etiketleri
 * =============================================================
 * Faiz, kur veya enflasyon değiştiğinde bunlardan hesaplanan alanlar burada yeniden üretilir.
 * sync_live_g20.mjs veriyi çektikten sonra çağırır; validate_g20.mjs aynı hesabı yapıp
 * kayıtlı değerle karşılaştırır. Böylece kaynak değişip türetilmiş alan eski kalamaz.
 */
const round = (v, d = 2) => {
  const p = 10 ** d;
  return Math.round((v + Number.EPSILON) * p) / p;
};
const isNum = (v) => typeof v === "number" && Number.isFinite(v);
/** Fisher: (1 + nominal) / (1 + enflasyon) − 1, yüzde olarak */
const fisher = (nominal, inflation) => (isNum(nominal) && isNum(inflation) ? round(((1 + nominal / 100) / (1 + inflation / 100) - 1) * 100) : null);

export const effectiveRate = (c) => (c.latest.effective_rate !== undefined ? c.latest.effective_rate : c.latest.policy_rate);

/** Bir ülkenin türetilmiş pm alanlarını hesaplar (veriyi değiştirmez). */
export function derivedFields(c, byCode) {
  const L = c.latest;
  const usa = byCode.get("USA").latest;
  const eff = effectiveRate(c);
  // Tahvil getirisi başka para biriminde ise (Arjantin: USD Eurobond) o para biriminin enflasyonu kullanılır
  const foreignBond = c.pm.y10_ccy !== c.fx.code;
  const bond = foreignBond ? usa : L;
  const out = {
    real_policy_rate: fisher(eff, L.cpi),
    real_expost_eff: fisher(eff, L.cpi),
    real_exante_eff: fisher(eff, L.cpi_exp_12m),
    real_expost_headline: fisher(L.policy_rate, L.cpi),
    real_exante_headline: fisher(L.policy_rate, L.cpi_exp_12m),
    real_2y_exante: fisher(L.y2, bond.cpi_exp_12m),
    real_10y_exante: fisher(L.y10, bond.cpi_exp_12m),
    real_10y_expost: fisher(L.y10, bond.cpi),
    real_10y_lt: fisher(L.y10, bond.lt_cpi_exp),
    real_10y_yield: fisher(L.y10, bond.lt_cpi_exp),
    curve_2y_policy_bp: foreignBond ? null : Math.round((L.y2 - eff) * 100),
    twin_bal_gdp: round(L.fiscal_bal + L.ca_gdp, 1),
    mon_chg_2026: round(eff - c.series.policy_rate[6], 2),
  };
  // 10Y fark: gösterge ülkede 0, derecelendirmesi olmayan (NR) ülkede boş
  const ref = { UST: "USA", Bund: "DEU" }[c.pm.spread_ref];
  if (ref) out.spread_10y_bp = Math.round((L.y10 - byCode.get(ref).latest.y10) * 100);
  return out;
  // pm.cpi_target_gap bilerek burada değil: latest.cpi yanlışlıkla ezilirse denetim bu alandan yakalar.
}

export function recomputeDerived(data) {
  const byCode = new Map(data.countries.map((c) => [c.code, c]));
  const changes = [];
  for (const c of data.countries) {
    if (c.pm.y10_ccy !== c.fx.code) c.latest.lt_cpi_exp = byCode.get("USA").latest.lt_cpi_exp;
    for (const [k, v] of Object.entries(derivedFields(c, byCode))) {
      if (c.pm[k] !== v) {
        changes.push(`${c.code}.${k}: ${c.pm[k]} -> ${v}`);
        c.pm[k] = v;
      }
    }
  }
  return changes;
}

/* ---------- Güncellik etiketleri ---------- */
const TR = ["", "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
const EN = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dTr = (iso) => { const [y, m, d] = iso.split("-").map(Number); return d ? `${d} ${TR[m]} ${y}` : `${TR[m]} ${y}`; };
const dEn = (iso) => { const [y, m, d] = iso.split("-").map(Number); return d ? `${EN[m]} ${d}, ${y}` : `${EN[m]} ${y}`; };
const addDays = (iso, n) => new Date(Date.parse(iso) + n * 86400000).toISOString().slice(0, 10);
const isoFromTr = (s) => { const m = (s || "").match(/(\d{1,2}) (\S{3}) (\d{4})/); return m && TR.includes(m[2]) ? `${m[3]}-${String(TR.indexOf(m[2])).padStart(2, "0")}-${m[1].padStart(2, "0")}` : null; };
const earliest = (...ds) => ds.filter(Boolean).sort()[0];

/** G4 bilanço metinleri: rakamlar ve tarihler doğrudan veriden gelir. */
export function g4Texts(g4, wm) {
  const L = g4.latest, y = g4.yoy_by_cb;
  const num = (v, dec, lang) => Math.abs(v).toFixed(dec).replace(".", lang === "tr" ? "," : ".");
  const sg = (v) => (v > 0 ? "+" : v < 0 ? "−" : "");
  const usd = (v, lang) => `${sg(v)}$${num(v, 2, lang)}${lang === "tr" ? " tr" : "T"}`;
  const parts = (lang) => [["Fed", y.fed], ["ECB", y.ecb], ["BoJ", y.boj], ["PBoC", y.pboc]].map(([n, v]) => `${n} ${usd(v, lang)}`).join(", ");
  const p = L.yoy_pct;
  const toneTr = p <= -1 ? "Toplamdaki daralma EM tahvil akımları için hafif olumsuz." : p >= 1 ? "Toplamdaki genişleme EM tahvil akımlarını destekliyor." : "Toplam yatay; EM tahvil akımları için nötr.";
  const toneEn = p <= -1 ? "The overall contraction is a mild headwind for EM bond flows." : p >= 1 ? "The overall expansion supports EM bond flows." : "The total is flat, neutral for EM bond flows.";
  const dates = (f, manual) => [["Fed", wm.usa_g4], ["ECB", wm.ecb_g4], ["BoJ", wm.jpn_g4 && wm.jpn_g4.slice(0, 7)], ["Brent", wm.brent]]
    .filter(([, d]) => d).map(([n, d]) => `${n} ${f(d)}`).concat(`PBoC ${manual}`).join(" · ");
  return {
    em_signal_tr: `G4 bilançosu 2025 sonuna göre ${usd(L.yoy_usd_t, "tr")} (${sg(p)}%${num(p, 1, "tr")}) değişti: ${parts("tr")}. ${toneTr}`,
    em_signal_en: `G4 balance sheets changed by ${usd(L.yoy_usd_t, "en")} (${sg(p)}${num(p, 1, "en")}%) versus end-2025: ${parts("en")}. ${toneEn}`,
    as_of_tr: dates(dTr, "elle girilir"),
    as_of_en: dates(dEn, "entered by hand"),
  };
}

/**
 * Her kaynak satırı için gerçek gözlem tarihi ve güncelleme biçimi.
 *   mode:   auto (betik çeker) · mixed (bir kısmı) · manual (elle girilir)
 *   as_of:  otomatik kısımdaki EN ESKİ gözlemin tarihi
 *   max_age_days: bu süre aşılırsa arayüz satırı "Gecikti" olarak gösterir
 */
export function provenanceFields(data) {
  const wm = data.meta.api_watermarks || {};
  const C = new Map(data.countries.map((c) => [c.code, c]));
  const g4 = g4Texts(data.g4_liquidity, wm);
  const reerMonth = data.countries.map((c) => c.latest.reer_date || "").sort().at(-1).slice(0, 7);
  const spot = (code) => C.get(code).fx.spot_date;
  const bisSpot = earliest(spot("RUS"), spot("ARG"));
  const mspd = C.get("USA").maturity_wall.as_of_date || "2026-11-30";
  const cusips = C.get("USA").maturity_wall.cusip_count || 465;
  const feeds = data.meta.feeds || {};
  const codes = data.countries.map((c) => c.code);
  const names = (list, lang) => list.map((k) => C.get(k).name[lang]).join(", ");
  const cell = (k, item) => feeds[k]?.[item] || {};
  const latest = (list, item, f = "date") => list.map((k) => cell(k, item)[f]).filter(Boolean).sort();
  const pDirect = codes.filter((k) => cell(k, "policy").src && cell(k, "policy").src !== "BIS"), pBis = codes.filter((k) => cell(k, "policy").src === "BIS"), pHand = codes.filter((k) => !cell(k, "policy").src);
  const pDates = latest(pDirect, "policy");
  const yAuto = codes.filter((k) => cell(k, "yields").auto), yHand = codes.filter((k) => !cell(k, "yields").auto), yDates = latest(yAuto, "yields");
  const iAuto = codes.filter((k) => cell(k, "cpi").src), iHand = codes.filter((k) => !cell(k, "cpi").src), iPer = latest(iAuto, "cpi", "period");
  const resDate = isoFromTr(C.get("TUR").latest.reserves_date_tr);
  return {
    fiscal_imf: {
      mode: "auto",
      as_of: "2026-10",
      max_age_days: 215,
      source: "IMF Fiscal Monitor & WEO (Eki 2026) · IMF SDMX 3.0 (GFS_BS · MFS · MCDREO)",
    },
    ytd_treasury: (() => {
      const turEnd = C.get("TUR").fiscal_actuals.ytd.window[1];
      const gbrEnd = C.get("GBR").fiscal_actuals.ytd.window[1];
      const autoPer = [turEnd, gbrEnd].filter(Boolean).sort();
      return {
        mode: "mixed",
        as_of: autoPer[0],
        max_age_days: 75,
        period_tr: `TR (HMB ${dTr(turEnd)}), ABD (MTS), BK (ONS ${dTr(gbrEnd)}) otomatik · diğer 17 ekonomi ulusal hazine yayınında elle`,
        period_en: `TR (HMB ${dEn(turEnd)}), US (MTS), UK (ONS ${dEn(gbrEnd)}) automatic · other 17 economies updated on treasury release`,
      };
    })(),
    cpi_latest: {
      mode: "mixed", as_of: iPer[0], max_age_days: 75,
      period_tr: `${dTr(iPer[0])} – ${dTr(iPer.at(-1))} · ${iAuto.length} ülke istatistik kurumundan otomatik · yayımlandığında elle, yoksa BIS'ten: ${names(iHand, "tr") || "yok"}`,
      period_en: `${dEn(iPer[0])} – ${dEn(iPer.at(-1))} · ${iAuto.length} countries automatic from the statistics office · by hand on release, otherwise from BIS: ${names(iHand, "en") || "none"}`,
    },
    bis_total_credit: { mode: "manual" },
    tur_hmb_tcmb: { mode: "manual", ...(resDate ? { due: addDays(resDate, 14) } : {}) }, // TCMB rezervi her perşembe yayımlar
    budget_seasonality: (() => {
      const turEnd = C.get("TUR").fiscal_actuals.ytd.window[1];
      return {
        mode: "mixed",
        as_of: turEnd,
        max_age_days: 60,
        period_tr: `TR 7 kalem (HMB ${dTr(turEnd)}) otomatik · diğer ülkeler ulusal hazine takviminde`,
        period_en: `TR 7 items (HMB ${dEn(turEnd)}) automatic · other economies on national treasury schedule`,
      };
    })(),
    policy_rates: {
      mode: "mixed", as_of: pDates[0], max_age_days: 14,
      period_tr: `2019–2025 BIS yıl sonu · güncel oran ${pDirect.length} ülkede merkez bankasından (${dTr(pDates[0])} – ${dTr(pDates.at(-1))})${pBis.length ? ` · BIS'ten: ${names(pBis, "tr")}` : ""}${pHand.length ? ` · elle: ${names(pHand, "tr")}` : ""}`,
      period_en: `2019–2025 BIS year-end · current rate from the central bank in ${pDirect.length} countries (${dEn(pDates[0])} – ${dEn(pDates.at(-1))})${pBis.length ? ` · via BIS: ${names(pBis, "en")}` : ""}${pHand.length ? ` · by hand: ${names(pHand, "en")}` : ""}`,
    },
    yields_cds: {
      mode: "mixed", as_of: yDates[0], max_age_days: 14,
      period_tr: `${yAuto.length} ülke otomatik (${dTr(yDates[0])} – ${dTr(yDates.at(-1))}) · elle: ${names(yHand, "tr") || "yok"} · tüm CDS'ler elle girilir`,
      period_en: `${yAuto.length} countries automatic (${dEn(yDates[0])} – ${dEn(yDates.at(-1))}) · by hand: ${names(yHand, "en") || "none"} · all CDS entered by hand`,
      source: "Ulusal merkez bankaları ve hazineler (ülke tablosunda) · World Gov Bonds 5Y CDS",
    },
    reer_bis: { mode: "auto", as_of: reerMonth, max_age_days: 60 },
    g4_liquidity: { mode: "mixed", as_of: wm.usa_g4, max_age_days: 14, period_tr: g4.as_of_tr, period_en: g4.as_of_en, kind_tr: "Haftalık / Aylık Yayın", kind_en: "Weekly / Monthly Release" },
    maturity_wall: {
      mode: "mixed", as_of: mspd, max_age_days: 45,
      period_tr: `${dTr(mspd)} (ABD MSPD, ${cusips} CUSIP) · Ara 2026 (HMB/AFT/MEF/MoF/STN, elle girilir)`,
      period_en: `${dEn(mspd)} (US MSPD, ${cusips} CUSIPs) · Dec 2026 (HMB/AFT/MEF/MoF/STN, entered by hand)`,
    },
    fx_rates: {
      mode: "auto", as_of: earliest(spot("TUR"), spot("EUN"), bisSpot), max_age_days: 14, // BIS günlük kurları haftalık yayımlar
      period_tr: `2019–2026 BIS dönem ort. · Spot: TCMB ${dTr(spot("TUR"))}, ECB ${dTr(spot("EUN"))}, BIS (RUB/ARS) ${dTr(bisSpot)}`,
      period_en: `2019–2026 BIS period avg · Spot: CBRT ${dEn(spot("TUR"))}, ECB ${dEn(spot("EUN"))}, BIS (RUB/ARS) ${dEn(bisSpot)}`,
      freq_tr: "Günlük", freq_en: "Daily",
    },
  };
}

export function refreshLabels(data) {
  Object.assign(data.g4_liquidity, g4Texts(data.g4_liquidity, data.meta.api_watermarks || {}));
  for (const [k, f] of Object.entries(provenanceFields(data))) {
    if (data.meta.provenance[k]) Object.assign(data.meta.provenance[k], f);
  }
}
