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
    const prev = cell.auto?.[x.field];
    if (prev && x.date < prev) continue;
    if (!accept(ctx, `${x.code}.${x.field}`, "yield", c.latest[x.field], x.value, x.date)) continue;
    ctx.note(`${x.code}.${x.field}`, c.latest[x.field], x.value, `${x.src} ${x.date}`);
    c.latest[x.field] = x.value;
    cell.src = x.src;
    (cell.auto ||= {})[x.field] = x.date;
  }
}

/* ---------- Politika faizi ---------- */
function setPolicy(ctx, x) {
  const c = ctx.C.get(x.code), L = c ? c.latest : ctx.P.get(x.code), cell = ctx.cell(x.code, "policy");
  if (cell.date && x.date < cell.date) return;
  if (!accept(ctx, `${x.code}.policy_rate`, "policy", L.policy_rate, x.value, x.date)) return;
  const delta = r2(x.value - L.policy_rate);
  ctx.note(`${x.code}.policy_rate`, L.policy_rate, x.value, `${x.src} ${x.date}`);
  if (delta) {
    L.policy_rate = x.value;
    if (typeof L.effective_rate === "number") L.effective_rate = r2(L.effective_rate + delta); // efektif faiz için ayrı kaynak yoksa karar kadar kayar
  }
  if (typeof x.eff === "number" && accept(ctx, `${x.code}.effective_rate`, "policy", L.effective_rate, x.eff, x.date)) {
    ctx.note(`${x.code}.effective_rate`, L.effective_rate, x.eff, x.src);
    L.effective_rate = x.eff;
  }
  Object.assign(cell, { src: x.src, date: x.date });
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

/* ---------- Türkiye bütçesi (HMB, kamu-hesabi sitesinden) ---------- */
function applyTurkeyBudget(ctx, b) {
  if (!b) return;
  const c = ctx.C.get("TUR"), y = c.fiscal_actuals.ytd, L = c.latest, [ws, we] = y.window;
  const end = `${b.year}-${pad(b.months)}`;
  if (end <= we) return;
  if (b.unit !== "milyar TL" || Math.abs(b.gelir - b.gider - b.denge) > 1) { ctx.warn("TUR bütçe: gelir − gider = denge tutmuyor, yazılmadı"); return; }
  if (!end.startsWith(ws.slice(0, 4)) || b.months !== 12 || b.gider < y.exp_local_b) { ctx.warn(`TUR bütçe ${end}: yeni yılın ödeneği ve 5 yıllık medyanı veri dosyasında yok, yazılmadı`); return; }
  const item = (k) => ctx.data.seasonality.tur_items.find((i) => i.key === k).budget_2026_bn;
  const p1 = (v) => Math.round(v * 10) / 10, tr = (v, d = 2) => v.toFixed(d).replace(".", ","), T = (v) => v / 1000;
  const exec = p1((b.gider / item("exp_tot")) * 100), intExec = p1((b.faiz / item("interest")) * 100), intTax = p1((b.faiz / b.vergi) * 100);
  const bal = -T(Math.abs(b.denge)), gdp = ctx.data.seasonality.tur_summary.gdp_2026_bn;
  ctx.note("TUR.ytd", we, end, "HMB Muhasebat / kamu-hesabi");
  Object.assign(y, {
    status: "final", window: [ws, end],
    period_tr: `${b.year} Tam Yıl (HMB 12 Ay)`, period_en: `FY${b.year} (HMB 12M)`,
    rev_local: `${tr(T(b.gelir))} tr TL`, exp_local: `${tr(T(b.gider))} tr TL`, bal_local: `${tr(bal)} tr TL`,
    rev_local_b: p1(b.gelir), exp_local_b: p1(b.gider), bal_local_b: p1(b.denge),
    exec_pct: exec, pace_ref_pct: 100, med5_pct: 100, dev_vs_med5_pp: p1(exec - 100), linear_bias_pp: 0,
    implied_fy_bal_gdp: r2((b.denge / gdp) * 100),
    note_tr: `${b.year} yılında harcama ${tr(T(b.gider))} tr TL (${tr(T(item("exp_tot")))} tr başlangıç ödeneğinin %${tr(exec, 1)}'i), gelir ${tr(T(b.gelir))} tr TL, faiz dışı denge ${b.faiz_disi_denge < 0 ? "−" : "+"}${tr(Math.abs(b.faiz_disi_denge), 1)} mr TL, faiz gideri ${tr(T(b.faiz))} tr TL (ödeneğin %${tr(intExec, 1)}'i; verginin %${tr(intTax, 1)}'i).`,
    note_en: `${b.year} outlays TRY ${T(b.gider).toFixed(2)}T (${exec}% of the TRY ${T(item("exp_tot")).toFixed(2)}T initial budget), revenue TRY ${T(b.gelir).toFixed(2)}T, primary balance ${b.faiz_disi_denge < 0 ? "−" : "+"}TRY ${Math.abs(b.faiz_disi_denge).toFixed(1)}B, interest TRY ${T(b.faiz).toFixed(2)}T (${intExec}% of allocation; ${intTax}% of tax receipts).`,
    seasonality_note_tr: `${b.year} tamamlandı; karşılaştırma tam yıl başlangıç ödeneğine göredir.`,
    seasonality_note_en: `${b.year} is complete; compared with the full-year initial budget.`,
  });
  Object.assign(L.hmb_ytd, { period_tr: `Oca–Ara ${b.year}`, period_en: `Jan–Dec ${b.year}`, revenue_bn: b.gelir, tax_bn: b.vergi, interest_bn: b.faiz });
  L.interest_rev_central = p1((b.faiz / b.gelir) * 100);
  L.interest_tax = intTax;

  // 12 ay tamamlandığında kalem bazlı Türkiye mevsimsellik tablosunu da hmb-aylik.json'dan otomatik güncelle
  if (ctx.data.seasonality?.tur_items) {
    const map12 = { tax: b.vergi, rev: b.gelir, pers: b.personel, interest: b.faiz, curr_tr: b.cari_transfer, exp_tot: b.gider };
    for (const it of ctx.data.seasonality.tur_items) {
      const val = map12[it.key];
      if (typeof val !== "number" || !Number.isFinite(val)) continue;
      const ex = p1((val / it.budget_2026_bn) * 100);
      Object.assign(it, {
        actual_10m_bn: p1(val),
        actual_ytd_bn: p1(val),
        actual_12m_bn: p1(val),
        actual_exec_pct: ex,
        linear_pct: 100,
        med5_pct: 100,
        dev_vs_med5_pp: p1(ex - 100),
        implied_fy_bn: p1(val),
      });
    }
    if (ctx.data.seasonality.tur_summary) {
      Object.assign(ctx.data.seasonality.tur_summary, {
        months: 12,
        period_short_tr: "Tam Yıl 26",
        period_short_en: "FY 2026",
        linear_pct: 100,
        actual_exp_pct: exec,
        raw_med5_pct: 100,
        norm_med5_pct: 100,
        implied_rev_bn: p1(b.gelir),
        implied_exp_raw_bn: p1(b.gider),
        implied_exp_norm_bn: p1(b.gider),
        implied_bal_raw_bn: p1(b.denge),
        implied_bal_norm_bn: p1(b.denge),
        implied_bal_raw_gdp: r2((b.denge / gdp) * 100),
        implied_bal_norm_gdp: r2((b.denge / gdp) * 100),
      });
    }
  }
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
      ctx.feeds[code].ytd = { period: y.window[1], manual: code !== "TUR", due: addDays(monthEnd(y.window[1], step), lag) };
      if (code === "TUR") ctx.feeds[code].ytd.src = "HMB";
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
  for (const p of data.em_peers) { p.real_exante = fisher(p.effective_rate, p.cpi_exp_12m); p.real_expost = fisher(p.effective_rate, p.cpi); }
}
/** 2. adım: tüm bölümler bittikten sonra karar metinleri ve gecikme tarihleri */
export function finishFeeds(data, today) {
  const ctx = makeCtx(data, today, () => {}, () => {});
  refreshDue(ctx);
  refreshLastMove(ctx);
}
