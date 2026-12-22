/**
 * G20 Kamu Hesabı — Kaynaktan gelen değeri siteye yazma kuralları ve gecikme takibi
 * ================================================================================
 *  1. Eski gözlem yeni değerin üzerine yazılmaz (tarih denetimi).
 *  2. Akla yatkın olmayan değer yazılmaz; olağan dışı sıçrama bir sonraki gözlemle doğrulanana
 *     kadar bekletilir (meta.feed_holds). Bu sırada eski değer ve eski tarihi korunur.
 *  3. Her ülkenin her kalemi için kaynak, tarih ve "en geç güncellenmesi gereken gün" (due) tutulur
 *     (meta.feeds). Bu gün geçerse site kalemi "Gecikti" olarak gösterir.
 *  4. Elle girilen değerlerin giriş tarihi otomatik saptanır: değer değiştiyse o gün yazılır
 *     (meta.manual_seen). CDS tarihleri de buradan gelir.
 */
export const TENORS = ["y2", "y5", "y10", "y30"];
const TR = ["", "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
const EN = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const r2 = (v) => Math.round((v + Number.EPSILON) * 100) / 100;
const pad = (n) => String(n).padStart(2, "0");
const f2 = (v, lang) => { const s = Math.abs(v).toFixed(2); return (v < 0 ? "−" : "") + (lang === "tr" ? s.replace(".", ",") : s); };
const pctTr = (v) => `%${f2(v, "tr")}`, pctEn = (v) => `${f2(v, "en")}%`;
const dTr = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${d} ${TR[m]} ${y}`; };
const dEn = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${EN[m]} ${d}, ${y}`; };
const addDays = (iso, n) => new Date(Date.parse(iso) + n * 86400000).toISOString().slice(0, 10);
const monthEnd = (ym, plus = 0) => new Date(Date.UTC(Number(ym.slice(0, 4)), Number(ym.slice(5, 7)) + plus, 0)).toISOString().slice(0, 10);
const fisher = (n, i) => r2(((1 + n / 100) / (1 + i / 100) - 1) * 100);

/* ---------- Akla yatkınlık denetimi ---------- */
const RANGE = { yield: [-1.5, 60], policy: [-1, 120], cpi: [-5, 300] };
const JUMP = { yield: (o) => Math.max(1, 0.15 * Math.abs(o)), policy: (o) => Math.max(1.5, 0.35 * Math.abs(o)), cpi: (o) => Math.max(2.5, 0.3 * Math.abs(o)) };
function accept(ctx, key, kind, oldV, newV, stamp) {
  const holds = ctx.data.meta.feed_holds;
  if (!(newV >= RANGE[kind][0] && newV <= RANGE[kind][1])) { ctx.warn(`${key}: ${newV} olası aralığın dışında, yazılmadı`); return false; }
  const limit = JUMP[kind](oldV);
  if (oldV === null || oldV === undefined) { delete holds[key]; return true; }
  if (Math.abs(newV - oldV) <= limit) { delete holds[key]; return true; }
  const h = holds[key];
  if (h && stamp > h.stamp && Math.abs(newV - h.value) <= limit) { delete holds[key]; return true; } // daha yeni gözlem de aynı düzeyde
  if (!h || h.value !== newV) holds[key] = { value: newV, old: oldV, stamp: h && h.stamp < stamp ? h.stamp : stamp, since: h?.since || ctx.today };
  ctx.warn(`${key}: ${oldV} → ${newV} olağan dışı sıçrama, sonraki gözlemle doğrulanana kadar bekletiliyor`);
  return false;
}

/* ---------- Getiriler ---------- */
function applyYields(ctx, list) {
  for (const x of list) {
    const c = ctx.C.get(x.code), cell = ctx.cell(x.code, "yields");
    const obsDate = x.date && x.date > ctx.today ? ctx.today : x.date;
    const prev = cell.auto?.[x.field];
    if (prev && obsDate < prev) continue;
    if (!accept(ctx, `${x.code}.${x.field}`, "yield", c.latest[x.field], x.value, obsDate)) continue;
    ctx.note(`${x.code}.${x.field}`, c.latest[x.field], x.value, `${x.src} ${obsDate}`);
    c.latest[x.field] = x.value;
    cell.src = x.src;
    (cell.auto ||= {})[x.field] = obsDate;
  }
}

/* ---------- Politika faizi ---------- */
function setPolicy(ctx, x) {
  const c = ctx.C.get(x.code), L = c ? c.latest : ctx.P.get(x.code), cell = ctx.cell(x.code, "policy");
  // Banxico gibi bazı merkez bankaları ertesi iş gününün geçerlilik tarihini önceden yayımlar; gözlem tarihi bugünü aşmamalı
  const obsDate = x.date && x.date > ctx.today ? ctx.today : x.date;
  if (cell.date && cell.date > ctx.today) cell.date = ctx.today;
  if (cell.date && obsDate < cell.date) return;
  if (!accept(ctx, `${x.code}.policy_rate`, "policy", L.policy_rate, x.value, obsDate)) return;
  const delta = r2(x.value - L.policy_rate);
  ctx.note(`${x.code}.policy_rate`, L.policy_rate, x.value, `${x.src} ${obsDate}`);
  if (delta) {
    L.policy_rate = x.value;
    if (typeof L.effective_rate === "number") L.effective_rate = r2(L.effective_rate + delta); // efektif faiz için ayrı kaynak yoksa karar kadar kayar
  }
  if (typeof x.eff === "number" && accept(ctx, `${x.code}.effective_rate`, "policy", L.effective_rate, x.eff, obsDate)) {
    ctx.note(`${x.code}.effective_rate`, L.effective_rate, x.eff, x.src);
    L.effective_rate = x.eff;
  }
  Object.assign(cell, { src: x.src, date: obsDate });
  if (x.since) cell.since = x.since;
}
function applyPolicy(ctx, direct, bis) {
  direct.forEach((x) => setPolicy(ctx, x));
  // BIS 5–15 gün geriden gelir: yalnızca merkez bankasından okunamayan ülkelerde ve kayıtlı tarihten yeniyse
  for (const x of bis) {
    const cell = ctx.cell(x.code, "policy");
    if (direct.some((d) => d.code === x.code) || (cell.src && cell.src !== "BIS" && ctx.today <= cell.due)) continue;
    setPolicy(ctx, x);
  }
}
/** Elle değiştirilen oran, geriden gelen BIS verisiyle ezilmesin diye o günün tarihini alır */
function detectManualPolicy(ctx) {
  for (const c of [...ctx.data.countries, ...ctx.data.em_peers]) {
    const cell = ctx.cell(c.code, "policy"), rate = (c.latest || c).policy_rate;
    if (cell.known !== undefined && rate !== cell.known && (!cell.src || cell.src === "BIS")) { delete cell.src; cell.date = ctx.today; }
  }
}
const shiftNote = (s, d) => s && s.replace(/\d+[.,]\d\d(?!\d)/g, (m) => { const v = (Number(m.replace(",", ".")) + d).toFixed(2); return m.includes(",") ? v.replace(".", ",") : v; });
/** "Son karar" metni: oran değiştiğinde veya bir toplantı değişiklik olmadan geçtiğinde yeniden yazılır */
function refreshLastMove(ctx) {
  const events = (ctx.data.meta.calendar || []).filter((e) => e.type === "monetary").sort((a, b) => a.date.localeCompare(b.date));
  for (const p of ctx.data.em_peers) ctx.cell(p.code, "policy").known = p.policy_rate;
  for (const c of ctx.data.countries) {
    const cell = ctx.cell(c.code, "policy"), L = c.latest, rate = L.policy_rate, checked = cell.date;
    const bank = ["DEU", "FRA", "ITA"].includes(c.code) ? "EUN" : c.code;
    const ev = events.filter((e) => e.code === bank && e.date <= checked).at(-1);
    if (cell.known === undefined) { cell.known = rate; cell.meeting = ev?.date || ""; continue; }
    const delta = r2(rate - cell.known), bp = Math.round(Math.abs(delta) * 100);
    // Karar günü sabah okunan oran eski karardır; "sabit" demek için yeni oranın yürürlüğe gireceği süre beklenir
    const held = !cell.manual && ev && ev.date > cell.meeting && checked >= addDays(ev.date, bank === "EUN" ? 9 : 4);
    if (delta) {
      const when = ev && ev.date >= addDays(checked, -14) ? ev.date : cell.since && cell.since > addDays(checked, -60) ? cell.since : checked;
      const s = delta > 0 ? "+" : "−";
      c.monetary.last_move_tr = `${dTr(when)}: ${s}${bp} bp → ${pctTr(rate)}`;
      c.monetary.last_move_en = `${dEn(when)}: ${s}${bp} bps → ${pctEn(rate)}`;
      L.effective_rate_note_tr = shiftNote(L.effective_rate_note_tr, delta);
      L.effective_rate_note_en = shiftNote(L.effective_rate_note_en, delta);
      cell.known = rate;
    } else if (held) {
      c.monetary.last_move_tr = `${dTr(ev.date)}: ${pctTr(rate)} sabit`;
      c.monetary.last_move_en = `${dEn(ev.date)}: held at ${pctEn(rate)}`;
    }
    if (ev && (delta || held)) cell.meeting = ev.date;
    if (ctx.today.startsWith(String(ctx.data.meta.years[7]))) c.series.policy_rate[7] = rate;
  }
  // ABD efektif faiz notundaki gözlem tarihi
  const u = ctx.C.get("USA").latest, [, m, d] = ctx.data.meta.api_watermarks.usa_policy.split("-").map(Number);
  u.effective_rate_note_tr = u.effective_rate_note_tr.replace(/\d{1,2} [A-ZÇĞİÖŞÜ][a-zçğıöşü]{2}(?= FRED)/, `${d} ${TR[m]}`);
  u.effective_rate_note_en = u.effective_rate_note_en.replace(/[A-Z][a-z]{2} \d{1,2}(?= FRED)/, `${EN[m]} ${d}`);
}

/* ---------- Enflasyon ---------- */
const MONTH_RE = { tr: new RegExp(`(${TR.slice(1).join("|")}) \\d{4}`), en: new RegExp(`(${EN.slice(1).join("|")}) \\d{4}`) };
export function cpiPeriod(label) { const m = label.match(new RegExp(`(${EN.slice(1).join("|")}) (\\d{4})`)); return m ? `${m[2]}-${pad(EN.indexOf(m[1]))}` : null; }
function setCpi(ctx, x, fallback) {
  const c = ctx.C.get(x.code), L = c ? c.latest : ctx.P.get(x.code), cell = ctx.cell(x.code, "cpi");
  const have = c ? cpiPeriod(L.cpi_period_en) : L.cpi_period || "";
  // BIS'ten daha yeni dönem: BIS kaynaklıysa elle girilmiştir. Doğrudan kaynak bir tur yanıt vermediyse etiketi korunur
  if (fallback && x.period < have && cell.src === "BIS") delete cell.src;
  if (fallback ? x.period <= have : x.period < have) return;
  if (!fallback) cell.src = x.src;
  if (x.period > have || Math.abs(x.value - L.cpi) >= 0.06) {
    if (!accept(ctx, `${x.code}.cpi`, "cpi", L.cpi, x.value, x.period)) return;
    ctx.note(`${x.code}.cpi`, `${L.cpi} (${have || "?"})`, `${x.value} (${x.period})`, x.src);
    L.cpi = x.value;
    if (c) {
      // Etiket, dönem ve hedeften sapma tek adımda yazılır; denetim üçünün uyumunu ayrıca sınar
      const [y, m] = x.period.split("-").map(Number);
      L.cpi_period_tr = L.cpi_period_tr.replace(MONTH_RE.tr, `${TR[m]} ${y}`);
      L.cpi_period_en = L.cpi_period_en.replace(MONTH_RE.en, `${EN[m]} ${y}`);
      c.pm.cpi_target_gap = r2(L.cpi - c.monetary.cpi_target);
    } else L.cpi_period = x.period;
  }
  cell.src = x.src;
}

/* ---------- Türkiye bütçesi (HMB, kamu-hesabi sitesinden — 1..12 ay & çok yıllı otomatik) ---------- */
// HMB 2021–2025 resmî Merkezi Yönetim Bütçe Denge tablolarından hesaplanmış kesin 12 aylık kümülatif pay medyanları (%)
const TUR_MED5 = {
  tax: [6.8, 12.6, 18.4, 25.1, 36.4, 43.2, 51.1, 61.2, 70.0, 77.7, 90.4, 100.0],
  rev: [6.4, 13.3, 18.9, 26.2, 37.4, 44.2, 52.2, 62.2, 70.2, 78.8, 90.2, 100.0],
  pers: [9.5, 17.3, 24.9, 32.8, 40.4, 48.1, 57.0, 65.3, 75.2, 84.3, 93.2, 100.0],
  interest: [7.9, 14.7, 22.6, 33.4, 39.2, 45.2, 52.5, 60.1, 71.8, 86.3, 94.1, 100.0],
  curr_tr: [7.2, 14.3, 21.3, 28.3, 36.1, 44.5, 53.9, 62.0, 70.4, 80.0, 88.4, 100.0],
  capex: [1.9, 5.1, 9.1, 15.0, 21.4, 26.5, 36.0, 41.7, 49.2, 58.6, 69.2, 100.0],
  exp_tot: [7.1, 13.1, 19.9, 26.9, 34.3, 41.4, 50.1, 57.8, 66.4, 75.3, 84.1, 100.0],
  exp_tot_norm: [6.1, 13.0, 20.4, 27.9, 34.5, 42.4, 50.6, 59.8, 69.2, 79.1, 87.5, 100.0],
};
// 2026 Bütçe Kanunu ve 2027 (7600 s. Kanun, 21 Ara 2026 TBMM kabul) başlangıç ödenekleri ve OVP nominal GSYH (milyar TL)
const TUR_BUDGETS = {
  "2026": { exp_tot: 18978.8, rev: 16266.1, tax: 13833.1, pers: 4907.3, interest: 2741.7, curr_tr: 6870.8, capex: 1312.3, gdp: 85346 },
  "2027": { exp_tot: 27309.1, rev: 23441.0, tax: 19906.0, pers: 6318.5, interest: 3975.0, curr_tr: 10240.1, capex: 1854.8, gdp: 111207 },
};
const TR_FULL = ["", "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

function applyTurkeyBudget(ctx, b) {
  if (!b) return;
  const c = ctx.C.get("TUR"), y = c.fiscal_actuals.ytd, L = c.latest, [, we] = y.window;
  const p1 = (v) => Math.round((v + Number.EPSILON) * 10) / 10;
  // Borç ortalama vade ve döviz payı güncellemesi (HMB aylık borç istatistiklerinden bağımsız olarak çalışır)
  if (b.borc?.vade_vals?.length >= 3 && b.borc.vade_label && b.borc.vade_label !== c.sovereign.avg_maturity_label) {
    const newDom = p1(b.borc.vade_vals[0]), newExt = p1(b.borc.vade_vals[1]), newMat = p1(b.borc.vade_vals[2]);
    if (newMat >= 2.0 && newMat <= 12.0) {
      ctx.note("TUR.avg_maturity_yr", c.sovereign.avg_maturity_yr, newMat, `HMB ${b.borc.vade_label}`);
      c.sovereign.avg_maturity_yr = newMat;
      if (newDom >= 0.5 && newDom <= 12.0) c.sovereign.dom_maturity_yr = newDom;
      if (newExt >= 1.0 && newExt <= 20.0) c.sovereign.ext_maturity_yr = newExt;
      c.sovereign.avg_maturity_label = b.borc.vade_label;
    }
  }
  if (typeof b.borc?.doviz_pct === "number" && b.borc.stok_label && b.borc.stok_label !== c.sovereign.debt_stock_label) {
    const newFx = p1(b.borc.doviz_pct);
    if (newFx >= 15 && newFx <= 85) {
      ctx.note("TUR.fx_debt_pct", c.sovereign.fx_debt_pct, newFx, `HMB ${b.borc.stok_label}`);
      c.sovereign.fx_debt_pct = newFx;
      if (c.maturity_wall) c.maturity_wall.fx_share_pct = newFx;
      c.sovereign.debt_stock_label = b.borc.stok_label;
      if (typeof b.borc.toplam_bn === "number") c.sovereign.debt_stock_tl_b = p1(b.borc.toplam_bn);
    }
  }
  const m = Number(b.months);
  if (!b.year || !(m >= 1 && m <= 12)) return;
  const end = `${b.year}-${pad(m)}`;
  if (end <= we) return;
  if (b.unit !== "milyar TL" || Math.abs(b.gelir - b.gider - b.denge) > 1.5) {
    ctx.warn("TUR bütçe: gelir − gider = denge tutmuyor, yazılmadı");
    return;
  }
  const yrStr = String(b.year);
  const sameYear = yrStr === we.slice(0, 4);
  if (sameYear && b.gider < y.exp_local_b) {
    ctx.warn(`TUR bütçe ${end}: kümülatif gider düşemez (${b.gider} < ${y.exp_local_b}), yazılmadı`);
    return;
  }
  const budRef = {
    ...(TUR_BUDGETS[yrStr] || {}),
    ...(b.bud?.gider > 0 ? {
      exp_tot: p1(b.bud.gider),
      rev: p1(b.bud.gelir || TUR_BUDGETS[yrStr]?.rev || 0),
      tax: p1(b.bud.vergi || TUR_BUDGETS[yrStr]?.tax || 0),
      pers: p1(b.bud.personel || TUR_BUDGETS[yrStr]?.pers || 0),
      interest: p1(b.bud.faiz || TUR_BUDGETS[yrStr]?.interest || 0),
      curr_tr: p1(b.bud.cari_transfer || TUR_BUDGETS[yrStr]?.curr_tr || 0),
      capex: p1(b.bud.sermaye || TUR_BUDGETS[yrStr]?.capex || 0),
    } : {}),
  };
  const gdp = budRef.gdp || ctx.data.seasonality?.tur_summary?.gdp_2026_bn || 85346;
  if (!(budRef.exp_tot > 0 && budRef.interest > 0)) {
    ctx.warn(`TUR bütçe ${end}: ${yrStr} bütçe ödeneği bulunamadı, yazılmadı`);
    return;
  }
  const trF = (v, d = 2) => Math.abs(v).toFixed(d).replace(".", ",");
  const sgn = (v) => (v < 0 ? "−" : v > 0 ? "+" : "");
  const T = (v) => v / 1000;
  const fmtTrAmt = (v) => (Math.abs(v) >= 1000 ? `${v < 0 ? "-" : ""}${trF(T(v), 2)} tr TL` : `${v < 0 ? "-" : ""}${trF(v, 1)} mr TL`);
  const exec = p1((b.gider / budRef.exp_tot) * 100);
  const intExec = p1((b.faiz / budRef.interest) * 100);
  const intTax = p1((b.faiz / b.vergi) * 100);
  const intRev = p1((b.faiz / b.gelir) * 100);
  const isFinal = m === 12;
  const lin = p1((m / 12) * 100);
  const medExp = isFinal ? 100 : TUR_MED5.exp_tot[m - 1];
  const medNorm = isFinal ? 100 : TUR_MED5.exp_tot_norm[m - 1];
  const medRev = isFinal ? 100 : TUR_MED5.rev[m - 1];
  const impRev = isFinal ? p1(b.gelir) : p1(b.gelir / (medRev / 100));
  const impExpRaw = isFinal ? p1(b.gider) : p1(b.gider / (medExp / 100));
  const impExpNorm = isFinal ? p1(b.gider) : p1(b.gider / (medNorm / 100));
  const impBalRaw = p1(impRev - impExpRaw);
  const impBalNorm = p1(impRev - impExpNorm);
  const impBalGdp = isFinal ? r2((b.denge / gdp) * 100) : r2((impBalNorm / gdp) * 100);
  const perTr = isFinal ? `${yrStr} Tam Yıl (HMB 12 Ay)` : m === 1 ? `Ocak ${yrStr} Kesin (HMB 1 Ay)` : `Ocak–${TR_FULL[m]} ${yrStr} Kesin (HMB ${m} Ay)`;
  const perEn = isFinal ? `FY${yrStr} Final (HMB 12M)` : m === 1 ? `Jan ${yrStr} Actual (HMB 1M)` : `Jan–${EN[m]} ${yrStr} Actual (HMB ${m}M)`;
  const lastTagTr = b.last_month?.denge != null ? ` ${TR_FULL[m]} tek ay bütçe dengesi ${sgn(b.last_month.denge)}${trF(b.last_month.denge, 1)} mr TL oldu.` : "";
  const lastTagEn = b.last_month?.denge != null ? ` ${EN[m]} alone posted ${b.last_month.denge < 0 ? "-" : "+"}TRY ${Math.abs(b.last_month.denge).toFixed(1)}B.` : "";

  ctx.note("TUR.ytd", we, end, "HMB Muhasebat / kamu-hesabi");
  Object.assign(y, {
    status: isFinal ? "final" : "ytd",
    window: [`${yrStr}-01`, end],
    period_tr: perTr,
    period_en: perEn,
    rev_local: fmtTrAmt(b.gelir),
    exp_local: fmtTrAmt(b.gider),
    bal_local: fmtTrAmt(b.denge),
    rev_local_b: p1(b.gelir),
    exp_local_b: p1(b.gider),
    bal_local_b: p1(b.denge),
    exec_pct: exec,
    pace_ref_pct: lin,
    med5_pct: medExp,
    dev_vs_med5_pp: p1(exec - medExp),
    linear_bias_pp: p1(medExp - lin),
    implied_fy_bal_gdp: impBalGdp,
    note_tr: `${isFinal ? `${yrStr} yılında` : `İlk ${m} ayda`} harcama ${fmtTrAmt(b.gider)} (${trF(T(budRef.exp_tot), 2)} tr başlangıç ödeneğinin %${trF(exec, 1)}'i), gelir ${fmtTrAmt(b.gelir)}, faiz dışı denge ${sgn(b.faiz_disi_denge)}${trF(b.faiz_disi_denge, 1)} mr TL, faiz gideri ${fmtTrAmt(b.faiz)} (%${trF(intExec, 1)}; verginin %${trF(intTax, 1)}'i).${lastTagTr}`,
    note_en: `${isFinal ? `Full-year ${yrStr}` : `${m}M`} outlays reached TRY ${T(b.gider).toFixed(2)}T (${exec}% of TRY ${T(budRef.exp_tot).toFixed(2)}T budget), revenue TRY ${T(b.gelir).toFixed(2)}T, primary balance ${b.faiz_disi_denge < 0 ? "-" : "+"}TRY ${Math.abs(b.faiz_disi_denge).toFixed(1)}B, interest TRY ${T(b.faiz).toFixed(2)}T (${intExec}% of allocation; ${intTax}% of tax receipts).${lastTagEn}`,
    seasonality_note_tr: isFinal
      ? `${yrStr} tamamlandı; karşılaştırma tam yıl başlangıç ödeneğine göredir.`
      : `HMB 2021–2025 ${m}A medyanı %${trF(medExp, 1)} (normal yıllar %${trF(medNorm, 1)}); düz ${m}/12 (%${trF(lin, 1)}) mevsimselliği gizler.`,
    seasonality_note_en: isFinal
      ? `${yrStr} is complete; compared with the full-year initial budget.`
      : `HMB 2021–2025 ${m}M median is ${medExp}% (normal years ${medNorm}%); naive ${m}/12 (${lin}%) masks seasonality.`,
  });
  Object.assign(L.hmb_ytd, {
    period_tr: m === 1 ? `Oca ${yrStr}` : `Oca–${TR[m]} ${yrStr}`,
    period_en: m === 1 ? `Jan ${yrStr}` : `Jan–${EN[m]} ${yrStr}`,
    revenue_bn: p1(b.gelir),
    tax_bn: p1(b.vergi),
    interest_bn: p1(b.faiz),
  });
  L.interest_rev_central = intRev;
  L.interest_tax = intTax;

  // 7 kalemlik Türkiye mevsimsellik tablosunu tüm 1..12 aylar için otomatik güncelle (capex dahil)
  if (ctx.data.seasonality?.tur_items) {
    ctx.data.seasonality.period_tr = isFinal
      ? `${yrStr} Tam Yıl (12 Ay) Kesin Gerçekleşme vs Başlangıç Ödeneği`
      : `${yrStr} ${m === 1 ? "Ocak" : `Ocak–${TR_FULL[m]}`} (${m} Ay) Gerçekleşme vs 2021–2025 (5 Yıllık) Aynı Ay Medyanı`;
    ctx.data.seasonality.period_en = isFinal
      ? `${yrStr} Full Year (12M) Actual Realization vs Initial Budget`
      : `${yrStr} ${m === 1 ? "Jan" : `Jan–${EN[m]}`} (${m}M) Realization vs 2021–2025 (5-Year) Same-Period Median`;
    const valMap = { tax: b.vergi, rev: b.gelir, pers: b.personel, interest: b.faiz, curr_tr: b.cari_transfer, capex: b.sermaye, exp_tot: b.gider };
    for (const it of ctx.data.seasonality.tur_items) {
      const val = valMap[it.key];
      const bItem = budRef[it.key] || it.budget_2026_bn;
      if (typeof val !== "number" || !Number.isFinite(val) || !(bItem > 0)) continue;
      const ex = p1((val / bItem) * 100);
      const med = isFinal ? 100 : (TUR_MED5[it.key]?.[m - 1] ?? lin);
      const imp = isFinal ? p1(val) : (med > 0 ? p1(val / (med / 100)) : p1(val));
      Object.assign(it, {
        budget_2026_bn: bItem,
        actual_10m_bn: p1(val),
        actual_ytd_bn: p1(val),
        actual_exec_pct: ex,
        linear_pct: lin,
        med5_pct: med,
        dev_vs_med5_pp: p1(ex - med),
        implied_fy_bn: imp,
      });
      if (it.key === "exp_tot") it.normal_ex_quake_pct = medNorm;
    }
    if (ctx.data.seasonality.tur_summary) {
      Object.assign(ctx.data.seasonality.tur_summary, {
        gdp_2026_bn: gdp,
        months: m,
        period_short_tr: isFinal ? `Tam Yıl ${yrStr.slice(2)}` : `${m}A ${yrStr.slice(2)}`,
        period_short_en: isFinal ? `FY ${yrStr}` : `${m}M ${yrStr}`,
        linear_pct: lin,
        actual_exp_pct: exec,
        raw_med5_pct: medExp,
        norm_med5_pct: medNorm,
        implied_rev_bn: impRev,
        implied_exp_raw_bn: impExpRaw,
        implied_exp_norm_bn: impExpNorm,
        implied_bal_raw_bn: impBalRaw,
        implied_bal_norm_bn: impBalNorm,
        implied_bal_raw_gdp: isFinal ? r2((b.denge / gdp) * 100) : r2((impBalRaw / gdp) * 100),
        implied_bal_norm_gdp: isFinal ? r2((b.denge / gdp) * 100) : r2((impBalNorm / gdp) * 100),
      });
    }
  }
}

/* ---------- ABD federal bütçesi (U.S. Treasury MTS Table 1 — her ay otomatik) ---------- */
const USA_MED5 = [8.2, 16.5, 25.0, 33.1, 41.3, 49.8, 57.6, 66.2, 74.9, 83.2, 91.5, 100.0];
function applyUsaBudget(ctx, u) {
  if (!u || !u.end_ym) return;
  const c = ctx.C.get("USA"), y = c.fiscal_actuals.ytd, [, we] = y.window;
  if (u.end_ym <= we) return;
  const p1 = (v) => Math.round((v + Number.EPSILON) * 10) / 10;
  const trN = (v, d = 1) => Math.abs(v).toLocaleString("tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const enN = (v, d = 1) => Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  // Yeni mali yılın ilk 1–2 ayında FY kesin verisini koruyup notu günceller; 3. aydan (Q1) itibaren yeni FY YTD'ye geçer
  if (y.status === "final" && u.months < 3) {
    const mNameTr = TR_FULL[u.last_month_num], mNameEn = EN[u.last_month_num];
    const tagTr = `Yeni mali yıl FY${u.fy} ilk ${u.months} ayda (Eki–${TR[u.last_month_num]} ${u.end_ym.slice(0, 4)}, resmî MTS) gelir $${trN(u.rcpt_b, 1)} mr, harcama $${trN(u.out_b, 1)} mr, açık ${u.bal_b < 0 ? "-" : "+"}$${trN(u.bal_b, 1)} mr${u.last_bal_b != null ? ` (${mNameTr} tek ay ${u.last_bal_b < 0 ? "-" : "+"}$${trN(u.last_bal_b, 1)} mr)` : ""}.`;
    const tagEn = `In the new FY${u.fy} first ${u.months} months (Oct–${mNameEn} ${u.end_ym.slice(0, 4)} official MTS), receipts reached $${enN(u.rcpt_b, 1)}B, outlays $${enN(u.out_b, 1)}B, balance ${u.bal_b < 0 ? "-" : "+"}$${enN(u.bal_b, 1)}B${u.last_bal_b != null ? ` (${mNameEn} alone ${u.last_bal_b < 0 ? "-" : "+"}$${enN(u.last_bal_b, 1)}B)` : ""}.`;
    y.note_tr = y.note_tr.includes("Yeni mali yıl") ? y.note_tr.replace(/Yeni mali yıl[\s\S]*$/, tagTr) : `${y.note_tr} ${tagTr}`;
    y.note_en = y.note_en.includes("In the new FY") ? y.note_en.replace(/In the new FY[\s\S]*$/, tagEn) : `${y.note_en} ${tagEn}`;
    return;
  }
  const isFinal = u.months === 12;
  const planOut = 7650; // CBO FY2027 federal outlays baseline ($B)
  const exec = p1((u.out_b / planOut) * 100);
  const lin = p1((u.months / 12) * 100);
  const med5 = USA_MED5[u.months - 1] ?? lin;
  const gdpB = c.latest.gdp_usd_b || 32642;
  const impBalGdp = r2(((isFinal ? u.bal_b : u.bal_b / (med5 / 100)) / gdpB) * 100);
  ctx.note("USA.ytd", we, u.end_ym, "U.S. Treasury MTS Table 1");
  Object.assign(y, {
    status: isFinal ? "final" : "ytd",
    window: [u.start_ym, u.end_ym],
    period_tr: isFinal ? `FY${u.fy} Kesin (Eki ${String(u.fy - 1).slice(2)}–Eyl ${String(u.fy).slice(2)})` : `Eki ${String(u.fy - 1).slice(2)}–${TR[u.last_month_num]} ${u.end_ym.slice(2, 4)} (MTS FY${String(u.fy).slice(2)} ${u.months} Ay)`,
    period_en: isFinal ? `FY${u.fy} Final (Oct ${String(u.fy - 1).slice(2)}–Sep ${String(u.fy).slice(2)})` : `Oct ${String(u.fy - 1).slice(2)}–${EN[u.last_month_num]} ${u.end_ym.slice(2, 4)} (MTS FY${String(u.fy).slice(2)} ${u.months}M)`,
    rev_local: `$${trN(u.rcpt_b, 0)} mr`,
    exp_local: `$${trN(u.out_b, 0)} mr`,
    bal_local: `${u.bal_b < 0 ? "-" : "+"}$${trN(u.bal_b, 1)} mr`,
    rev_local_b: u.rcpt_b,
    exp_local_b: u.out_b,
    bal_local_b: u.bal_b,
    exec_pct: exec,
    pace_ref_pct: lin,
    med5_pct: med5,
    dev_vs_med5_pp: p1(exec - med5),
    linear_bias_pp: p1(med5 - lin),
    implied_fy_bal_gdp: impBalGdp,
    note_tr: `FY${u.fy} ilk ${u.months} ayda (resmî MTS) federal gelir $${trN(u.rcpt_b, 1)} mr, harcama $${trN(u.out_b, 1)} mr, bütçe dengesi ${u.bal_b < 0 ? "-" : "+"}$${trN(u.bal_b, 1)} mr${u.last_bal_b != null ? ` (${TR_FULL[u.last_month_num]} tek ay ${u.last_bal_b < 0 ? "-" : "+"}$${trN(u.last_bal_b, 1)} mr)` : ""}.`,
    note_en: `FY${u.fy} ${u.months}M federal receipts hit $${enN(u.rcpt_b, 1)}B, outlays $${enN(u.out_b, 1)}B, balance ${u.bal_b < 0 ? "-" : "+"}$${enN(u.bal_b, 1)}B${u.last_bal_b != null ? ` (${EN[u.last_month_num]} alone ${u.last_bal_b < 0 ? "-" : "+"}$${enN(u.last_bal_b, 1)}B)` : ""} (U.S. Treasury MTS).`,
  });
}

/* ---------- Birleşik Krallık kamu maliyesi (ONS PUSF — her ay otomatik) ---------- */
function applyUkBudget(ctx, g) {
  if (!g || !g.end_ym) return;
  const c = ctx.C.get("GBR"), y = c.fiscal_actuals.ytd, [, we] = y.window;
  if (g.end_ym <= we) return;
  const p1 = (v) => Math.round((v + Number.EPSILON) * 10) / 10;
  const trN = (v, d = 1) => Math.abs(v).toLocaleString("tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const enN = (v, d = 1) => Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const isFinal = g.months === 12;
  const fxFy = c.fx?.annual_avg?.[String(g.fy_start)] || c.fx?.spot || 0.75;
  const gdpGbp = (c.latest.gdp_usd_b || 4268) * fxFy;
  const fyPlanTme = gdpGbp * ((c.latest.exp_gdp || 43.5) / 100);
  const exec = p1((g.exp_b / fyPlanTme) * 100);
  const lin = p1((g.months / 12) * 100);
  const med5 = isFinal ? 100 : g.med5_pct;
  const impBalGdp = r2(((isFinal ? g.bal_b : g.bal_b / (med5 / 100)) / gdpGbp) * 100);
  const endY = g.end_ym.slice(0, 4);
  ctx.note("GBR.ytd", we, g.end_ym, "UK ONS PUSF (jw2o/kx5q/j5ii)");
  Object.assign(y, {
    status: isFinal ? "final" : "ytd",
    window: [g.start_ym, g.end_ym],
    period_tr: isFinal ? `FY${String(g.fy_start).slice(2)}/${String(g.fy_start + 1).slice(2)} Kesin (ONS 12 Ay)` : `Nis ${String(g.fy_start).slice(2)}–${TR[g.last_month_num]} ${endY} (ONS ${g.months} Ay)`,
    period_en: isFinal ? `FY${String(g.fy_start).slice(2)}/${String(g.fy_start + 1).slice(2)} Final (ONS 12M)` : `Apr ${String(g.fy_start).slice(2)}–${EN[g.last_month_num]} ${endY} (ONS ${g.months}M)`,
    rev_local: `£${trN(g.rcpt_b, 0)} mr`,
    exp_local: `£${trN(g.exp_b, 0)} mr`,
    bal_local: `${g.bal_b < 0 ? "-" : "+"}£${trN(g.bal_b, 1)} mr`,
    rev_local_b: g.rcpt_b,
    exp_local_b: g.exp_b,
    bal_local_b: g.bal_b,
    exec_pct: exec,
    pace_ref_pct: lin,
    med5_pct: med5,
    dev_vs_med5_pp: p1(exec - med5),
    linear_bias_pp: p1(med5 - lin),
    implied_fy_bal_gdp: impBalGdp,
    note_tr: `Nisan–${TR_FULL[g.last_month_num]} kamu kesimi net borçlanması ${g.bal_b < 0 ? "-" : "+"}£${trN(g.bal_b, 1)} mr (gelir £${trN(g.rcpt_b, 1)} mr, harcama £${trN(g.exp_b, 1)} mr; yalnız ${TR_FULL[g.last_month_num]} ${g.last_bal_b < 0 ? "-" : "+"}£${trN(g.last_bal_b, 1)} mr — ONS PUSF).`,
    note_en: `Apr–${EN[g.last_month_num]} public sector net borrowing reached ${g.bal_b < 0 ? "-" : "+"}£${enN(g.bal_b, 1)}B (receipts £${enN(g.rcpt_b, 1)}B, TME £${enN(g.exp_b, 1)}B; ${EN[g.last_month_num]} alone ${g.last_bal_b < 0 ? "-" : "+"}£${enN(g.last_bal_b, 1)}B — ONS PUSF).`,
    seasonality_note_tr: `İngiltere ONS 5Y ${g.months}A (TME) medyanı %${trN(med5, 1)}; Ocak öz-beyan vergi zirvesi açığı son çeyrekte daraltır.`,
    seasonality_note_en: `UK ONS 5Y ${g.months}M TME median is ${med5}%; January self-assessment tax surge narrows Q4 borrowing.`,
  });
}

/* ---------- Gecikme takibi ---------- */
// Aylık TÜFE, izleyen ayın sonundan kaç gün önce/sonra yayımlanır: ay sonu + gün (resmî takvimlere göre, 3 gün pay eklenir)
const CPI_LAG = { TUR: 5, KOR: 5, IDN: 5, MEX: 9, CHN: 11, IND: 14, BRA: 12, USA: 15, RUS: 15, ARG: 15, SAU: 16, EUN: 19, DEU: 19, FRA: 19, ITA: 19, CAN: 20, GBR: 22, JPN: 23, ZAF: 24, AUS: 30, POL: 15, HUN: 12, ROU: 14, COL: 9, CHL: 8, PHL: 7, EGY: 12 };
const BIS_CPI_LAG = 55; // BIS ulusal veriyi 1–2 ay geriden derler
// Bütçe: [bir sonraki yayının kapsadığı ek ay, dönem bitiminden sonra gün]
const YTD_LAG = { CHN: [1, 30], EUN: [3, 115], DEU: [6, 60], JPN: [1, 62], IND: [1, 33], GBR: [1, 24], FRA: [1, 38], ITA: [1, 20], CAN: [1, 62], BRA: [1, 32], KOR: [1, 48], MEX: [1, 33], RUS: [1, 15], TUR: [1, 18], IDN: [1, 32], SAU: [3, 45], ARG: [1, 22], ZAF: [1, 33], USA: [3, 15], AUS: [4, 60] };
const DAYS = { yieldsAuto: 10, policyDirect: 10, rba: 14, // RBA tabloları haftalık yenilenir
  policyBis: 25, manualYield: 14, manualPolicy: 45, cds: 14 };
const min = (...d) => d.filter(Boolean).sort()[0];

function trackManual(ctx, key, value) {
  const seen = ctx.data.meta.manual_seen, s = seen[key];
  if (!s) seen[key] = { v: value, d: ctx.today, exact: false };
  else if (s.v !== value) seen[key] = { v: value, d: ctx.today, exact: true };
  return seen[key];
}
function refreshDue(ctx) {
  const { data } = ctx, wm = data.meta.api_watermarks, seen = data.meta.manual_seen;
  const legacy = { // sync_live_g20.mjs içinde ayrı bölümlerde çekilenler
    policy: { USA: ["FRED", wm.usa_policy], EUN: ["ECB", wm.ecb_policy_checked], DEU: ["ECB", wm.ecb_policy_checked], FRA: ["ECB", wm.ecb_policy_checked], ITA: ["ECB", wm.ecb_policy_checked], CAN: ["Bank of Canada", wm.can_policy], BRA: ["BCB", wm.bra_policy] },
    yields: { USA: ["FRED", wm.usa_yields], DEU: ["ECB AAA", wm.deu_yields], CAN: ["Bank of Canada", wm.can_yields] },
  };
  for (const c of [...data.countries, ...data.em_peers]) {
    const L = c.latest || c, code = c.code, isPeer = !c.latest;
    // politika faizi
    const p = ctx.cell(code, "policy");
    if (legacy.policy[code]) [p.src, p.date] = legacy.policy[code];
    if (p.date && p.date > ctx.today) p.date = ctx.today;
    if (p.src) { p.due = addDays(p.date, p.src === "BIS" ? DAYS.policyBis : p.src === "RBA" ? DAYS.rba : DAYS.policyDirect); delete p.manual; } else {
      const s = trackManual(ctx, `${code}.policy_rate`, L.policy_rate);
      const ev = data.meta.calendar.find((e) => e.type === "monetary" && e.code === code && e.date > s.d);
      Object.assign(p, { manual: true, date: s.d, exact: s.exact, due: min(addDays(s.d, DAYS.manualPolicy), ev && addDays(ev.date, 1)) });
    }
    // getiri eğrisi: otomatik ve elle girilen vadeler ayrı izlenir
    const yc = ctx.cell(code, "yields"), have = TENORS.filter((t) => typeof L[t] === "number");
    if (legacy.yields[code]) { const [src, d] = legacy.yields[code]; yc.src = src; yc.auto = Object.fromEntries(have.map((t) => [t, d])); }
    const auto = yc.auto || {}, hand = have.filter((t) => !auto[t]);
    have.filter((t) => auto[t]).forEach((t) => delete seen[`${code}.${t}`]);
    const hs = hand.map((t) => trackManual(ctx, `${code}.${t}`, L[t]));
    const aDate = min(...Object.values(auto)), hDate = min(...hs.map((s) => s.d));
    const keep = { src: yc.src, auto: yc.auto };
    Object.keys(yc).forEach((k) => delete yc[k]);
    if (aDate) Object.assign(yc, keep, { date: aDate, due: addDays(aDate, code === "AUS" ? DAYS.rba : DAYS.yieldsAuto) });
    if (hand.length) Object.assign(yc, { hand, hand_date: hDate, hand_exact: hs.filter((s) => s.d === hDate).every((s) => s.exact), hand_due: addDays(hDate, DAYS.manualYield) });
    // enflasyon
    const i = ctx.cell(code, "cpi"), per = isPeer ? L.cpi_period : cpiPeriod(L.cpi_period_en);
    if (per) Object.assign(i, { period: per, due: addDays(monthEnd(per, 1), (i.src === "BIS" ? BIS_CPI_LAG : CPI_LAG[code]) + 3) });
    else { const s = trackManual(ctx, `${code}.cpi`, L.cpi); Object.assign(i, { date: s.d, exact: s.exact, due: addDays(s.d, 45) }); }
    if (!i.src) i.manual = true; else delete i.manual;
    // 5Y CDS
    const cds = isPeer ? c.cds_5y_bp : c.pm.cds_5y_bp;
    if (typeof cds === "number") { const s = trackManual(ctx, `${code}.cds`, cds); ctx.feeds[code].cds = { manual: true, date: s.d, exact: s.exact, due: addDays(s.d, DAYS.cds) }; } else delete ctx.feeds[code].cds;
    // bütçe gerçekleşmesi
    if (!isPeer) {
      const y = c.fiscal_actuals.ytd, [step, lag] = YTD_LAG[code];
      const AUTO_YTD_SRC = { TUR: "HMB", USA: "U.S. Treasury MTS", GBR: "ONS" };
      const autoSrc = AUTO_YTD_SRC[code];
      ctx.feeds[code].ytd = { period: y.window[1], manual: !autoSrc, due: addDays(monthEnd(y.window[1], step), lag) };
      if (autoSrc) ctx.feeds[code].ytd.src = autoSrc;
    }
  }
}
/** Gecikmiş kalemler; site ile betik aynı kuralı kullanır: bugün > due */
export function overdueList(data, today) {
  const out = [];
  for (const [code, f] of Object.entries(data.meta.feeds || {})) for (const [k, cell] of Object.entries(f)) {
    if (cell.due && today > cell.due) out.push({ code, item: k, due: cell.due });
    if (cell.hand_due && today > cell.hand_due) out.push({ code, item: `${k} (${cell.hand.join("/")}, elle)`, due: cell.hand_due });
  }
  return out;
}

const makeCtx = (data, today, note, warn) => {
  const m = data.meta;
  m.feeds ||= {}; m.feed_holds ||= {}; m.manual_seen ||= {};
  return { data, today, note, warn, feeds: m.feeds, C: new Map(data.countries.map((c) => [c.code, c])), P: new Map(data.em_peers.map((c) => [c.code, c])), cell: (code, k) => ((m.feeds[code] ||= {})[k] ||= {}) };
};
/** 1. adım: kaynaktan gelenleri yaz (kur ve türetilmiş alan hesabından önce) */
export function applyFeeds(data, got, today, note, warn) {
  const ctx = makeCtx(data, today, note, warn);
  applyYields(ctx, got.yields);
  detectManualPolicy(ctx);
  applyPolicy(ctx, got.policy, got.policyBis);
  got.cpi.forEach((x) => setCpi(ctx, x, false));
  got.cpiFallback.filter((x) => !got.cpi.some((d) => d.code === x.code)).forEach((x) => setCpi(ctx, x, true));
  applyTurkeyBudget(ctx, got.budget);
  applyUsaBudget(ctx, got.usaBudget);
  applyUkBudget(ctx, got.ukBudget);
  for (const p of data.em_peers) { p.real_exante = fisher(p.effective_rate, p.cpi_exp_12m); p.real_expost = fisher(p.effective_rate, p.cpi); }
}
/** 2. adım: tüm bölümler bittikten sonra karar metinleri ve gecikme tarihleri */
export function finishFeeds(data, today) {
  const ctx = makeCtx(data, today, () => {}, () => {});
  refreshDue(ctx);
  refreshLastMove(ctx);
}
