/**
 * G20 Kamu Hesabı — Resmî kaynak okuyucuları (API anahtarı gerektirmez)
 * =====================================================================
 * Her okuyucu yalnızca { code, value, date, src } kayıtları döndürür; siteye yazmaz.
 * Kaydın siteye girip girmeyeceğine apply_g20.mjs karar verir (tarih, aralık ve sıçrama denetimi).
 * Bir kaynak yanıt vermezse o ülkenin eski değeri ve eski tarihi korunur.
 */
import zlib from "node:zlib";

const UA = "Mozilla/5.0 (compatible; G20KamuHesabi/2.0; +https://mfgyatirim.github.io/g20-hesabi/)";
const num = (s) => { const v = Number(String(s ?? "").trim().replace(",", ".")); return String(s ?? "").trim() !== "" && Number.isFinite(v) ? v : null; };
const r2 = (v) => Math.round((v + Number.EPSILON) * 100) / 100;
const pad = (n) => String(n).padStart(2, "0");
const monthsBack = (iso, n) => new Date(Date.UTC(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1 - n, 1)).toISOString().slice(0, 7);
const ymEnd = (ym) => new Date(Date.UTC(Number(ym.slice(0, 4)), Number(ym.slice(5, 7)), 0)).toISOString().slice(0, 10);
const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
const dmy = (s) => { const [d, m, y] = s.trim().split(/[./-]/); return `${y}-${pad(m)}-${pad(d)}`; }; // 14.12.2026
const dMonY = (s) => { const m = s.trim().match(/^(\d{1,2})[ -]([A-Za-z]{3})[a-z]*[ -](\d{4})$/); return m ? `${m[3]}-${pad(MON[m[2].toLowerCase()])}-${pad(m[1])}` : null; }; // 14 Dec 2026
const plain = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;?/g, " ").replace(/&#x27;|'/g, "'").replace(/\s+/g, " ");

export async function getBuffer(url, { headers = {}, ms = 30000 } = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": UA, ...headers }, signal: AbortSignal.timeout(ms) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return Buffer.from(await r.arrayBuffer());
    } catch (e) {
      if (attempt >= 2) throw new Error(`${e.message}${e.cause?.code ? ` (${e.cause.code})` : ""}`);
      await new Promise((ok) => setTimeout(ok, 1500));
    }
  }
}
export const getText = async (u, o) => (await getBuffer(u, o)).toString("utf8").replace(/^﻿/, "");
const getJson = async (u, o) => JSON.parse(await getText(u, o));

function splitLine(line, sep) {
  const out = []; let quoted = false, cur = "";
  for (const ch of line) { if (ch === '"') quoted = !quoted; else if (ch === sep && !quoted) { out.push(cur); cur = ""; } else cur += ch; }
  out.push(cur); return out;
}
export function parseCsv(text, sep = ",") {
  const lines = text.trim().split(/\r?\n/), head = splitLine(lines[0], sep);
  return lines.slice(1).map((l) => Object.fromEntries(splitLine(l, sep).map((v, i) => [head[i], v])));
}

/* ---------- Tahvil getirileri ---------- */
async function ecbAllIssuers() {
  const out = [];
  for (const [t, f] of [["2Y", "y2"], ["5Y", "y5"], ["10Y", "y10"], ["30Y", "y30"]]) {
    const r = parseCsv(await getText(`https://data-api.ecb.europa.eu/service/data/YC/B.U2.EUR.4F.G_N_C.SV_C_YM.SR_${t}?lastNObservations=1&format=csvdata`)).at(-1);
    out.push({ code: "EUN", field: f, value: r2(Number(r.OBS_VALUE)), date: r.TIME_PERIOD, src: "ECB YC" });
  }
  return out;
}
async function japanMof() {
  const rows = (await getText("https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/jgbcme.csv")).split(/\r?\n/);
  const head = rows.find((l) => l.startsWith("Date,")).split(",");
  const last = rows.filter((l) => /^\d{4}\/\d/.test(l)).at(-1).split(",");
  const date = last[0].split("/").map(pad).join("-");
  return [["2Y", "y2"], ["5Y", "y5"], ["10Y", "y10"], ["30Y", "y30"]].map(([h, f]) => ({ code: "JPN", field: f, value: r2(num(last[head.indexOf(h)])), date, src: "MoF Japan" }));
}
async function australiaRba() {
  const rows = (await getText("https://www.rba.gov.au/statistics/tables/csv/f2-data.csv")).split(/\r?\n/).map((l) => splitLine(l, ","));
  const title = rows.find((r) => r[0] === "Title");
  const last = rows.filter((r) => dMonY(r[0]) && num(r[1]) !== null).at(-1);
  return [["2 year", "y2"], ["5 year", "y5"], ["10 year", "y10"]].map(([h, f]) => ({ code: "AUS", field: f, value: r2(num(last[title.findIndex((x) => x === `Australian Government ${h} bond`)])), date: dMonY(last[0]), src: "RBA" }));
}
async function koreaEcos(today) {
  const from = new Date(Date.parse(today) - 9 * 86400000).toISOString().slice(0, 10).replace(/-/g, "");
  const out = [];
  for (const [i, f] of [["010195000", "y2"], ["010200001", "y5"], ["010210000", "y10"], ["010230000", "y30"]]) {
    const row = (await getJson(`https://ecos.bok.or.kr/api/StatisticSearch/sample/json/kr/1/10/817Y002/D/${from}/${today.replace(/-/g, "")}/${i}`)).StatisticSearch?.row?.at(-1);
    if (row) out.push({ code: "KOR", field: f, value: r2(num(row.DATA_VALUE)), date: row.TIME.replace(/(\d{4})(\d\d)(\d\d)/, "$1-$2-$3"), src: "Bank of Korea" });
  }
  return out;
}
async function chinaBond(today) {
  const from = new Date(Date.parse(today) - 12 * 86400000).toISOString().slice(0, 10);
  const j = await getJson(`https://yield.chinabond.com.cn/cbweb-czb-web/czb/historyQuery?startDate=${from}&endDate=${today}&gjqx=0&locale=en_US&qxmc=1`);
  const row = j.heList.filter((x) => num(x.tenYear) !== null).sort((a, b) => a.workTime.localeCompare(b.workTime)).at(-1);
  return [["twoYear", "y2"], ["fiveYear", "y5"], ["tenYear", "y10"], ["thirtyYear", "y30"]].map(([k, f]) => ({ code: "CHN", field: f, value: num(row[k]), date: row.workTime, src: "ChinaBond" }));
}
async function russiaCbr() {
  const t = plain(await getText("https://www.cbr.ru/eng/hd_base/zcyc_params/zcyc/"));
  const m = t.match(/Yield Curve (\d\d\.\d\d\.\d{4})\s+Remaining maturity ([\d. ]+?) Yield, % per annum ([\d. ]+)/);
  const T = m[2].trim().split(" ").map(Number), Y = m[3].trim().split(" ").map(Number);
  return [[2, "y2"], [5, "y5"], [10, "y10"], [30, "y30"]].map(([n, f]) => ({ code: "RUS", field: f, value: Y[T.indexOf(n)], date: dmy(m[1]), src: "CBR" })).filter((x) => typeof x.value === "number" && Number.isFinite(x.value));
}
async function indiaRbi() {
  const t = plain(await getText("https://www.rbi.org.in/"));
  const d = t.match(/as on ([A-Z][a-z]+) (\d{1,2}), (\d{4}) Government Securities Market/);
  const date = `${d[3]}-${pad(MON[d[1].slice(0, 3).toLowerCase()])}-${pad(d[2])}`, y0 = Number(d[3]);
  const block = t.slice(d.index, d.index + 500);
  const gs = [...block.matchAll(/[\d.]+% GS (20\d\d) : ([\d.]+)%/g)].map((x) => ({ n: Number(x[1]) - y0, v: Number(x[2]) }));
  const out = [];
  for (const [n, f] of [[5, "y5"], [10, "y10"], [30, "y30"]]) { // yalnızca vadesi ±1 yıl tutan gösterge tahvil
    const b = gs.filter((x) => Math.abs(x.n - n) <= 1).sort((a, c) => Math.abs(a.n - n) - Math.abs(c.n - n))[0];
    if (b) out.push({ code: "IND", field: f, value: r2(b.v), date, src: "RBI" });
  }
  return out;
}
async function southAfricaSarb() {
  const j = await getJson("https://custom.resbank.co.za/SarbWebApi/WebIndicators/CurrentMarketRates");
  const b = j.filter((x) => /\(closing yields\)/.test(x.Name)).map((x) => ({ n: Number(x.Name.match(/% (20\d\d)/)?.[1]) - Number(x.Date.slice(0, 4)), x })).find((o) => Math.abs(o.n - 10) <= 1);
  return b ? [{ code: "ZAF", field: "y10", value: r2(num(b.x.Value)), date: b.x.Date.slice(0, 10), src: "SARB" }] : [];
}
/** Fransa: Banque de France anahtar istediği için İsveç Merkez Bankası'nın yayımladığı Fransız gösterge tahvili */
async function franceRiksbank() {
  const out = [];
  for (const [id, field] of [["FRGVB10Y", "y10"], ["FRGVB5Y", "y5"]]) {
    if (out.length) await new Promise((ok) => setTimeout(ok, 13000)); // anahtarsız kullanım sınırı: dakikada 5 çağrı
    const o = await getJson(`https://api.riksbank.se/swea/v1/Observations/Latest/${id}`);
    out.push({ code: "FRA", field, value: r2(o.value), date: o.date, src: "Riksbank" });
  }
  return out;
}
async function brazilTesouro(today, known) {
  // Dosya ~15 MB; yalnızca elimizdeki tarih dünden eskiyse indirilir
  if (known && Date.parse(today) - Date.parse(known) < 2 * 86400000) return [];
  const rows = parseCsv((await getBuffer("https://www.tesourotransparente.gov.br/ckan/dataset/df56aa42-484a-4a59-8184-7676580c81e3/resource/796d2059-14e9-44e3-80c9-2d9e30b405c1/download/precotaxatesourodireto.csv", { ms: 180000 })).toString("latin1"), ";")
    .filter((x) => x["Tipo Titulo"]?.startsWith("Tesouro Prefixado"));
  const date = rows.map((x) => dmy(x["Data Base"])).sort().at(-1);
  const day = rows.filter((x) => dmy(x["Data Base"]) === date).map((x) => ({ n: (Date.parse(dmy(x["Data Vencimento"])) - Date.parse(date)) / 31557600000, v: num(x["Taxa Compra Manha"]) }));
  const out = [];
  for (const [n, f] of [[2, "y2"], [5, "y5"], [10, "y10"]]) {
    const b = day.filter((x) => Math.abs(x.n - n) <= 0.75).sort((a, c) => Math.abs(a.n - n) - Math.abs(c.n - n))[0];
    if (b) out.push({ code: "BRA", field: f, value: r2(b.v), date, src: "Tesouro Nacional" });
  }
  return out;
}

/* --- İngiltere ---
 * 5Y ve 10Y: BoE'nin yayımladığı par getiri (IADB, IUDSNPY / IUDMNPY).
 * 2Y ve 30Y için BoE par serisi yok; aynı günün BoE spot eğrisinden hesaplanır.
 * Aynı formül 5Y/10Y/20Y'de yayımlanan par getiriden en çok 4 bp sapıyor (8–11 Ara 2026 denemesi). */
function unzip(buf) {
  const files = {}; let p = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
  const n = buf.readUInt16LE(p + 10); p = buf.readUInt32LE(p + 16);
  for (let i = 0; i < n; i++) {
    const method = buf.readUInt16LE(p + 10), size = buf.readUInt32LE(p + 20), nl = buf.readUInt16LE(p + 28), el = buf.readUInt16LE(p + 30), cl = buf.readUInt16LE(p + 32), off = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nl), start = off + 30 + buf.readUInt16LE(off + 26) + buf.readUInt16LE(off + 28);
    files[name] = () => (method === 8 ? zlib.inflateRawSync(buf.subarray(start, start + size)) : buf.subarray(start, start + size));
    p += 46 + nl + el + cl;
  }
  return files;
}
async function ukBoe(today) {
  const from = new Date(Date.parse(today) - 14 * 86400000).toISOString().slice(0, 10), M3 = Object.keys(MON);
  const pub = (await getText(`https://www.bankofengland.co.uk/boeapps/database/_iadb-fromshowcolumns.asp?csv.x=yes&Datefrom=${from.slice(8)}/${M3[Number(from.slice(5, 7)) - 1]}/${from.slice(0, 4)}&Dateto=now&SeriesCodes=IUDSNPY,IUDMNPY&CSVF=TN&UsingCodes=Y&VPD=Y&VFD=N`)).trim().split(/\r?\n/).map((x) => x.split(",")).filter((x) => dMonY(x[0]) && num(x[1]) !== null && num(x[2]) !== null).at(-1);
  const date = dMonY(pub[0]), src = "Bank of England";
  const out = [{ code: "GBR", field: "y5", value: r2(num(pub[1])), date, src }, { code: "GBR", field: "y10", value: r2(num(pub[2])), date, src }];
  const outer = unzip(await getBuffer("https://www.bankofengland.co.uk/-/media/boe/files/statistics/yield-curves/latest-yield-curve-data.zip", { ms: 60000 }));
  const book = unzip(outer[Object.keys(outer).find((k) => /GLC Nominal daily data/i.test(k))]());
  const sheets = [...book["xl/workbook.xml"]().toString("utf8").matchAll(/<sheet [^>]*name="([^"]+)"[^>]*r:id="([^"]+)"/g)];
  const rid = sheets.find((s) => /spot curve/i.test(s[1]) && !/short/i.test(s[1]))[2];
  const rel = book["xl/_rels/workbook.xml.rels"]().toString("utf8").match(new RegExp(`<Relationship [^>]*Id="${rid}"[^>]*>`))[0].match(/Target="([^"]+)"/)[1];
  const xml = book[rel.startsWith("/") ? rel.slice(1) : `xl/${rel}`]().toString("utf8");
  const rows = [...xml.matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)].map((r) => Object.fromEntries([...r[1].matchAll(/<c r="([A-Z]+)\d+"(?![^>]*t="s")[^>]*>(?:<f[^>]*>[^<]*<\/f>|<f[^>]*\/>)?<v>([^<]+)<\/v>/g)].map((c) => [c[1], Number(c[2])]).filter(([, v]) => Number.isFinite(v))));
  const head = rows.find((r) => Math.abs(r.B - 0.5) < 0.01 && Math.abs(r.C - 1) < 0.01);
  const day = rows.find((r) => r.A > 40000 && new Date(Date.UTC(1899, 11, 30) + r.A * 86400000).toISOString().slice(0, 10) === date);
  if (!day) return out; // eğri dosyası yalnız içinde bulunulan ayı taşır; aynı gün yoksa 2Y/30Y bu turda güncellenmez
  const disc = new Map(Object.entries(head).filter(([k]) => k !== "A" && day[k] !== undefined).map(([k, n]) => [Math.round(n * 2) / 2, (1 + day[k] / 200) ** (-2 * Math.round(n * 2) / 2)]));
  if (!disc.has(0.5) && disc.has(1)) disc.set(0.5, Math.sqrt(disc.get(1))); // 6 aylık nokta boş bırakılırsa 1 yıllık oran
  const par = (N) => { let a = 0; for (let n = 0.5; n <= N; n += 0.5) { if (!disc.has(n)) return null; a += disc.get(n); } return (200 * (1 - disc.get(N))) / a; };
  for (const [N, field] of [[2, "y2"], [30, "y30"]]) { const v = par(N); if (v !== null) out.push({ code: "GBR", field, value: r2(v), date, src }); }
  return out;
}
/* ---------- Politika faizleri ---------- */
const BIS = { CHN: "CN", JPN: "JP", IND: "IN", GBR: "GB", KOR: "KR", MEX: "MX", AUS: "AU", RUS: "RU", TUR: "TR", IDN: "ID", SAU: "SA", ARG: "AR", ZAF: "ZA", POL: "PL", HUN: "HU", ROU: "RO", COL: "CO", CHL: "CL", PHL: "PH" };
async function bisPolicy(today) {
  const from = new Date(Date.parse(today) - 60 * 86400000).toISOString().slice(0, 10);
  const rows = parseCsv(await getText(`https://stats.bis.org/api/v2/data/dataflow/BIS/WS_CBPOL/1.0/D.${Object.values(BIS).join("+")}?startPeriod=${from}&format=csv`, { ms: 60000 })).filter((r) => num(r.OBS_VALUE) !== null);
  return Object.entries(BIS).map(([code, a]) => { const r = rows.filter((x) => x.REF_AREA === a).sort((p, q) => p.TIME_PERIOD.localeCompare(q.TIME_PERIOD)).at(-1); return r && { code, value: r2(Number(r.OBS_VALUE)), date: r.TIME_PERIOD, src: "BIS" }; }).filter(Boolean);
}
async function directPolicy(today) {
  const jobs = {
    TUR: async () => { const t = plain(await getText("https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Temel+Faaliyetler/Para+Politikasi/Merkez+Bankasi+Faiz+Oranlari/1+Hafta+Repo")); const m = [...t.matchAll(/(\d\d\.\d\d\.\d{4}) - (\d{1,2}[.,]\d\d)/g)].at(-1); return { value: num(m[2]), date: today, since: dmy(m[1]), src: "TCMB" }; },
    GBR: async () => { const y = Number(today.slice(0, 4)); const l = (await getText(`https://www.bankofengland.co.uk/boeapps/database/_iadb-fromshowcolumns.asp?csv.x=yes&Datefrom=01/Nov/${today.slice(5) < "02-15" ? y - 1 : y}&Dateto=now&SeriesCodes=IUDBEDR,IUDSOIA&CSVF=TN&UsingCodes=Y&VPD=Y&VFD=N`)).trim().split(/\r?\n/).map((x) => x.split(",")); const b = l.filter((x) => num(x[1]) !== null).at(-1), s = l.filter((x) => num(x[2]) !== null).at(-1); return { value: num(b[1]), date: dMonY(b[0]), eff: r2(num(s[2])), src: "Bank of England" }; },
    KOR: async () => { const f = new Date(Date.parse(today) - 9 * 86400000).toISOString().slice(0, 10).replace(/-/g, ""); const r = (await getJson(`https://ecos.bok.or.kr/api/StatisticSearch/sample/json/kr/1/10/722Y001/D/${f}/${today.replace(/-/g, "")}/0101000`)).StatisticSearch.row.at(-1); return { value: num(r.DATA_VALUE), date: r.TIME.replace(/(\d{4})(\d\d)(\d\d)/, "$1-$2-$3"), src: "Bank of Korea" }; },
    MEX: async () => { const t = plain(await getText("https://www.banxico.org.mx/tipcamb/llenarTasasInteresAction.do?idioma=sp")); const m = t.match(/Tasa objetivo (\d\d\/\d\d\/\d{4}) ([\d.]+)/), f = t.match(/TIIE de fondeo \d\d\/\d\d\/\d{4} ([\d.]+)/); return { value: num(m[2]), date: dmy(m[1]), eff: f ? r2(num(f[1])) : undefined, src: "Banxico" }; },
    RUS: async () => {
      try {
        const t = plain(await getText("https://www.cbr.ru/eng/hd_base/KeyRate/"));
        const m = t.match(/(\d\d\.\d\d\.20\d\d) (\d{1,2}\.\d\d)/);
        return { value: num(m[2]), date: dmy(m[1]), src: "CBR" };
      } catch {
        const doc = (await getJson("https://api.db.nomics.world/v22/series/BIS/WS_CBPOL/M.RU?observations=1&limit=1&metadata=false")).series.docs[0];
        const i = doc.value.findLastIndex((v) => num(v) !== null);
        return { value: r2(num(doc.value[i])), date: ymEnd(doc.period[i]), src: "BIS (DBnomics)" };
      }
    },
    IND: async () => { const t = plain(await getText("https://www.rbi.org.in/")); return { value: num(t.match(/Policy Repo Rate : ([\d.]+)%/)[1]), date: today, src: "RBI" }; },
    JPN: async () => {
      // BoJ hedef faizi, bankaların BoJ mevduatına uygulanan faizle aynıdır; efektif = TONA
      const t = plain(await getText("https://www.boj.or.jp/en/index.htm"));
      const m = t.match(/Complementary Deposit Facility\s+(-?[\d.]+)\s*%\s+since ([A-Z][a-z]+) (\d{1,2}), (\d{4})/);
      const v = (await getJson(`https://www.stat-search.boj.or.jp/api/v1/getDataCode?format=json&lang=en&db=FM01&code=STRDCLUCON&startDate=${monthsBack(today, 1).replace("-", "")}`)).RESULTSET[0].VALUES.VALUES.filter((x) => x !== null).at(-1);
      return { value: num(m[1]), date: today, since: `${m[4]}-${pad(MON[m[2].slice(0, 3).toLowerCase()])}-${pad(m[3])}`, eff: r2(v), src: "BoJ" };
    },
    AUS: async () => {
      const rows = (await getText("https://www.rba.gov.au/statistics/tables/csv/f1-data.csv")).split(/\r?\n/).map((l) => splitLine(l, ","));
      const i = rows.find((r) => r[0] === "Title").findIndex((x) => /^Cash Rate Target$/i.test(x.trim()));
      const last = rows.filter((r) => dMonY(r[0]) && num(r[i]) !== null).at(-1);
      return { value: num(last[i]), date: dMonY(last[0]), src: "RBA" };
    },
    IDN: async () => { const t = plain(await getText("https://www.bi.go.id/en/statistik/indikator/bi-rate.aspx")); const m = t.match(/\b1 (\d{1,2} [A-Z][a-z]+ 20\d\d) ([\d.]+) ?%/); return { value: num(m[2]), date: today, since: dMonY(m[1]), src: "Bank Indonesia" }; },
    POL: async () => { const m = (await getText("https://static.nbp.pl/dane/stopy/stopy_procentowe.xml")).match(/id="ref"[^>]*oprocentowanie="([\d,]+)"[^>]*obowiazuje_od="([\d-]+)"/); return { value: num(m[1]), date: today, since: m[2], src: "NBP" }; },
    ZAF: async () => { const r = (await getJson("https://custom.resbank.co.za/SarbWebApi/WebIndicators/CurrentMarketRates")).find((x) => x.Name === "SARB Policy Rate"); return { value: num(r.Value), date: r.Date.slice(0, 10), src: "SARB" }; },
  };
  const out = [];
  for (const [code, f] of Object.entries(jobs)) { try { out.push({ code, ...(await f()) }); } catch (e) { warn(`Politika faizi ${code}`, e); } }
  return out;
}

/* ---------- Aylık enflasyon (yıllık %) ---------- */
async function cpiDirect(today) {
  const jobs = {
    ECB: async () => { const o = []; for (const [c, a] of [["EUN", "U2"], ["DEU", "DE"], ["FRA", "FR"], ["ITA", "IT"]]) { const r = parseCsv(await getText(`https://data-api.ecb.europa.eu/service/data/HICP/M.${a}.N.000000.4D0.ANR?lastNObservations=1&format=csvdata`)).at(-1); o.push({ code: c, value: Number(r.OBS_VALUE), period: r.TIME_PERIOD, src: "Eurostat HICP" }); } return o; },
    USA: async () => { const r = (await getText("https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCNS")).trim().split(/\r?\n/).map((l) => l.split(",")).filter((x) => num(x[1]) !== null); const a = r.at(-1), p = r.find((x) => x[0] === `${Number(a[0].slice(0, 4)) - 1}${a[0].slice(4)}`); return [{ code: "USA", value: Math.round(1000 * (a[1] / p[1] - 1)) / 10, period: a[0].slice(0, 7), src: "BLS" }]; },
    GBR: async () => { const m = (await getJson("https://www.ons.gov.uk/economy/inflationandpriceindices/timeseries/d7g7/mm23/data")).months.at(-1); return [{ code: "GBR", value: num(m.value), period: `${m.year}-${pad(MON[m.month.slice(0, 3).toLowerCase()])}`, src: "ONS" }]; },
    CAN: async () => { const o = (await getJson("https://www.bankofcanada.ca/valet/observations/STATIC_TOTALCPICHANGE/json?recent=3")).observations.sort((a, b) => a.d.localeCompare(b.d)).at(-1); return [{ code: "CAN", value: num(o.STATIC_TOTALCPICHANGE.v), period: o.d.slice(0, 7), src: "StatCan" }]; },
    BRA: async () => { const o = (await getJson("https://api.bcb.gov.br/dados/serie/bcdata.sgs.13522/dados/ultimos/1?formato=json"))[0]; return [{ code: "BRA", value: num(o.valor), period: dmy(o.data).slice(0, 7), src: "IBGE (IPCA)" }]; },
    TUR: async () => { const t = plain(await getText("https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Enflasyon+Verileri/Tuketici+Fiyatlari")); const m = t.match(/\b(\d\d)-(20\d\d) (-?\d{1,3}[.,]\d{1,2}) (-?\d{1,2}[.,]\d{1,2})/); return [{ code: "TUR", value: num(m[3]), period: `${m[2]}-${m[1]}`, src: "TÜİK", srcEn: "TurkStat" }]; },
    AUS: async () => { const r = parseCsv(await getText(`https://data.api.abs.gov.au/rest/data/ABS,CPI,2.0.0/3.10001.10.50.M?startPeriod=${monthsBack(today, 6)}&format=csv`)).sort((a, b) => a.TIME_PERIOD.localeCompare(b.TIME_PERIOD)).at(-1); return [{ code: "AUS", value: num(r.OBS_VALUE), period: r.TIME_PERIOD, src: "ABS" }]; },
    JPN: async () => { const l = new TextDecoder("shift_jis").decode(await getBuffer("https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032103842&fileKind=1", { ms: 60000 })).split(/\r?\n/).filter((x) => /^20\d{4},/.test(x)).map((x) => x.split(",")); const a = l.at(-1), p = l.find((x) => x[0] === String(Number(a[0]) - 100)); return [{ code: "JPN", value: Math.round(1000 * (a[1] / p[1] - 1)) / 10, period: a[0].replace(/(\d{4})(\d\d)/, "$1-$2"), src: "e-Stat" }]; },
    CHN: async () => {
      const base = "https://www.stats.gov.cn/english/PressRelease/", h = await getText(base);
      const a = h.match(/<a[^>]*title="Consumer Price Index in ([A-Z][a-z]+) (20\d\d)"[^>]*href="([^"]+)"/);
      const t = plain(await getText(new URL(a[3], base).href));
      const v = t.match(/(went up|rose|increased|up|went down|fell|decreased|declined|down)(?: by)? ([\d.]+) ?(?:percent|%) year[- ]on[- ]year/i);
      const flat = /flat year[- ]on[- ]year|unchanged year[- ]on[- ]year/i.test(t.slice(0, 2500));
      return [{ code: "CHN", value: v ? (/down|fell|decre|decli/i.test(v[1]) ? -1 : 1) * num(v[2]) : flat ? 0 : null, period: `${a[2]}-${pad(MON[a[1].slice(0, 3).toLowerCase()])}`, src: "NBS" }];
    },
    ARG: async () => { const r = parseCsv((await getBuffer("https://www.indec.gob.ar/ftp/cuadros/economia/serie_ipc_divisiones.csv")).toString("latin1"), ";").filter((x) => x.Region === "Nacional" && /^NIVEL GENERAL$/i.test(x.Descripcion)).at(-1); return [{ code: "ARG", value: num(r.v_i_a_IPC), period: r.Periodo.replace(/(\d{4})(\d\d)/, "$1-$2"), src: "INDEC" }]; },
    RUS: async () => {
      try {
        const t = plain(await getText("https://www.cbr.ru/eng/hd_base/infl/"));
        const m = t.match(/(\d\d)\.(20\d\d) (\d{1,2}\.\d\d) (\d{1,2}\.\d\d)/);
        return [{ code: "RUS", value: num(m[4]), period: `${m[2]}-${m[1]}`, src: "Rosstat" }];
      } catch {
        const doc = (await getJson("https://api.db.nomics.world/v22/series/BIS/WS_LONG_CPI/M.RU.771?observations=1&limit=1&metadata=false")).series.docs[0];
        const i = doc.value.findLastIndex((v) => num(v) !== null);
        return [{ code: "RUS", value: Math.round(num(doc.value[i]) * 10) / 10, period: doc.period[i], src: "BIS (DBnomics)" }];
      }
    },
    IDN: async () => { const t = plain(await getText("https://www.bi.go.id/en/statistik/indikator/data-inflasi.aspx")); const m = t.match(/(January|February|March|April|May|June|July|August|September|October|November|December) (20\d\d) ([\d.]+) ?%/); return [{ code: "IDN", value: num(m[3]), period: `${m[2]}-${pad(MON[m[1].slice(0, 3).toLowerCase()])}`, src: "BPS" }]; },
    KOR: async () => { const q = async (a, b) => (await getJson(`https://ecos.bok.or.kr/api/StatisticSearch/sample/json/kr/1/10/901Y009/M/${a}/${b}/0`)).StatisticSearch?.row || []; const now = new Date(), ym = (k) => { const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - k, 1)); return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}`; }; const a = (await q(ym(5), ym(0))).at(-1); const p = (await q(`${Number(a.TIME.slice(0, 4)) - 1}${a.TIME.slice(4)}`, `${Number(a.TIME.slice(0, 4)) - 1}${a.TIME.slice(4)}`))[0]; return [{ code: "KOR", value: Math.round(1000 * (a.DATA_VALUE / p.DATA_VALUE - 1)) / 10, period: a.TIME.replace(/(\d{4})(\d\d)/, "$1-$2"), src: "KOSTAT" }]; },
  };
  const out = [];
  for (const [k, f] of Object.entries(jobs)) { try { out.push(...(await f())); } catch (e) { warn(`TÜFE ${k}`, e); } }
  return out;
}
/** BIS yaklaşık 1–2 ay geriden gelir; doğrudan kaynağı olmayan ülkeler için yedek */
async function cpiBis(today) {
  const map = { CHN: "CN", JPN: "JP", IND: "IN", MEX: "MX", IDN: "ID", SAU: "SA", ZAF: "ZA", KOR: "KR", RUS: "RU", POL: "PL", HUN: "HU", ROU: "RO", COL: "CO", CHL: "CL", PHL: "PH" };
  const from = new Date(Date.parse(today) - 200 * 86400000).toISOString().slice(0, 7);
  const rows = parseCsv(await getText(`https://stats.bis.org/api/v2/data/dataflow/BIS/WS_LONG_CPI/1.0/M.${Object.values(map).join("+")}.771?startPeriod=${from}&format=csv`, { ms: 60000 })).filter((r) => num(r.OBS_VALUE) !== null);
  return Object.entries(map).map(([code, a]) => { const r = rows.filter((x) => x.REF_AREA === a).sort((p, q) => p.TIME_PERIOD.localeCompare(q.TIME_PERIOD)).at(-1); return r && { code, value: Math.round(Number(r.OBS_VALUE) * 10) / 10, period: r.TIME_PERIOD, src: "BIS" }; }).filter(Boolean);
}

/* ---------- Türkiye bütçesi: kamu-hesabi sitesinin HMB aylık verisi ---------- */
async function turkeyBudget() {
  const j = await getJson("https://raw.githubusercontent.com/mfgyatirim/kamu-hesabi/main/data/hmb-aylik.json");
  const lastM = j.monthly && j.latest_month ? j.monthly[j.latest_month] : null;
  return {
    year: String(j.year),
    months: Number(j.months_count),
    latest_month: j.latest_month || null,
    unit: j.unit,
    ...j.ytd,
    bud: j.bud || null,
    last_month: lastM,
    borc: j.borc || null,
    parsed_at: j.parsed_at || null,
  };
}

/* ---------- ABD federal bütçesi: U.S. Treasury Monthly Treasury Statement (MTS Table 1) ---------- */
async function usaBudget() {
  const j = await getJson("https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/mts/mts_table_1?sort=-record_date&page[size]=35");
  const rows = j?.data || [];
  if (!rows.length) return null;
  const recDate = rows[0].record_date;
  const fy = Number(rows[0].record_fiscal_year);
  const batch = rows.filter((r) => r.record_date === recDate);
  const ytdRow = batch.find((r) => /^Year-to-Date$/i.test(String(r.classification_desc || "").trim()));
  if (!ytdRow) return null;
  const rcpt = num(ytdRow.current_month_gross_rcpt_amt);
  const out = num(ytdRow.current_month_gross_outly_amt);
  if (rcpt === null || out === null) return null;
  const recY = Number(recDate.slice(0, 4)), recM = Number(recDate.slice(5, 7));
  const months = recM >= 10 ? recM - 9 : recM + 3; // US FY: Oct (1) .. Sep (12)
  const fyStartY = fy - 1;
  const startYm = `${fyStartY}-10`, endYm = `${recY}-${pad(recM)}`;
  const monthNames = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const curMonthName = monthNames[recM];
  const mRows = batch.filter((r) => String(r.classification_desc || "").trim() === curMonthName && num(r.current_month_gross_outly_amt) !== null);
  const curMRow = mRows.at(-1); // current FY month appears after prior FY table block
  return {
    fy,
    months,
    record_date: recDate,
    start_ym: startYm,
    end_ym: endYm,
    rcpt_b: Math.round((rcpt / 1e9) * 10) / 10,
    out_b: Math.round((out / 1e9) * 10) / 10,
    bal_b: Math.round(((rcpt - out) / 1e9) * 10) / 10,
    last_month_num: recM,
    last_rcpt_b: curMRow ? Math.round((num(curMRow.current_month_gross_rcpt_amt) / 1e9) * 10) / 10 : null,
    last_out_b: curMRow ? Math.round((num(curMRow.current_month_gross_outly_amt) / 1e9) * 10) / 10 : null,
    last_bal_b: curMRow ? Math.round(((num(curMRow.current_month_gross_rcpt_amt) - num(curMRow.current_month_gross_outly_amt)) / 1e9) * 10) / 10 : null,
  };
}

/* ---------- Birleşik Krallık kamu maliyesi: UK ONS PUSF (jw2o / kx5q / j5ii) ---------- */
async function ukBudget() {
  const base = "https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance/timeseries";
  const [rcpt, exp, psnb] = await Promise.all(["jw2o", "kx5q", "j5ii"].map((id) => getJson(`${base}/${id}/pusf/data`)));
  const rMap = new Map((rcpt?.months || []).map((x) => [x.date, num(x.value)]));
  const eMap = new Map((exp?.months || []).map((x) => [x.date, num(x.value)]));
  const pMap = new Map((psnb?.months || []).map((x) => [x.date, num(x.value)]));
  const latest = (psnb?.months || []).filter((x) => rMap.get(x.date) !== null && eMap.get(x.date) !== null && num(x.value) !== null).at(-1);
  if (!latest) return null;
  const [yStr, mStr] = latest.date.split(" ");
  const y = Number(yStr), m = MON[mStr.slice(0, 3).toLowerCase()];
  if (!y || !m) return null;
  const fyStart = m >= 4 ? y : y - 1;
  const FY_MS = ["APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC", "JAN", "FEB", "MAR"];
  const months = m >= 4 ? m - 3 : m + 9;
  let rSum = 0, eSum = 0, pSum = 0;
  for (let i = 0; i < months; i++) {
    const key = `${i < 9 ? fyStart : fyStart + 1} ${FY_MS[i]}`;
    const rv = rMap.get(key), ev = eMap.get(key), pv = pMap.get(key);
    if (rv == null || ev == null || pv == null) return null;
    rSum += rv; eSum += ev; pSum += pv;
  }
  // 5 yıllık gerçek ONS TME medyanı (son 5 tamamlanmış mali yıl)
  const medVals = [];
  for (let fy = fyStart - 5; fy < fyStart; fy++) {
    const vals = FY_MS.map((mn, i) => eMap.get(`${i < 9 ? fy : fy + 1} ${mn}`));
    if (vals.every((v) => typeof v === "number" && Number.isFinite(v))) {
      const tot = vals.reduce((a, b) => a + b, 0);
      const cum = vals.slice(0, months).reduce((a, b) => a + b, 0);
      if (tot > 0) medVals.push(Math.round((cum / tot) * 1000) / 10);
    }
  }
  medVals.sort((a, b) => a - b);
  const med5 = medVals.length ? medVals[Math.floor(medVals.length / 2)] : Math.round((months / 12) * 1000) / 10;
  const lastBal = Math.round((pMap.get(latest.date) / 1000) * 10) / 10;
  return {
    fy_start: fyStart,
    months,
    start_ym: `${fyStart}-04`,
    end_ym: `${y}-${pad(m)}`,
    rcpt_b: Math.round((rSum / 1000) * 10) / 10,
    exp_b: Math.round((eSum / 1000) * 10) / 10,
    bal_b: Math.round((pSum / 1000) * 10) / 10,
    last_month_num: m,
    last_bal_b: lastBal,
    med5_pct: med5,
  };
}

const warnings = [];
export const sourceWarnings = () => [...warnings].sort();
function warn(name, e) { warnings.push(`${name}: ${e.message}`);
  console.warn(`  [UYARI] ${name} alınamadı: ${e.message}`); }

export async function collect(today, known = {}) {
  const tryAll = async (list) => (await Promise.all(list.map(async ([n, f]) => { try { const r = await f(); const bad = r.filter((x) => typeof x.value !== "number" || !Number.isFinite(x.value) || !(x.date || x.period)); if (bad.length) warn(n, new Error(`${bad.length} okunamayan değer`)); return r.filter((x) => !bad.includes(x)); } catch (e) { warn(n, e); return []; } }))).flat();
  const [yields, policyBis, policy, cpi, cpiFallback, budget, usaBud, ukBud] = await Promise.all([
    tryAll([["ECB eğrisi", ecbAllIssuers], ["Japonya MoF", japanMof], ["RBA", australiaRba], ["Bank of Korea", () => koreaEcos(today)], ["ChinaBond", () => chinaBond(today)], ["Rusya MB eğrisi", russiaCbr], ["RBI", indiaRbi], ["SARB", southAfricaSarb], ["Bank of England eğrisi", () => ukBoe(today)], ["Tesouro Nacional", () => brazilTesouro(today, known.bra_yields)], ["Riksbank (Fransa)", franceRiksbank]]),
    tryAll([["BIS politika faizi", () => bisPolicy(today)]]),
    tryAll([["Merkez bankaları", () => directPolicy(today)]]),
    tryAll([["Enflasyon", () => cpiDirect(today)]]),
    tryAll([["BIS enflasyon", () => cpiBis(today)]]),
    turkeyBudget().catch((e) => { warn("kamu-hesabi bütçe", e); return null; }),
    usaBudget().catch((e) => { warn("ABD MTS bütçe", e); return null; }),
    ukBudget().catch((e) => { warn("BK ONS bütçe", e); return null; }),
  ]);
  return { yields, policyBis, policy, cpi, cpiFallback, budget, usaBudget: usaBud, ukBudget: ukBud };
}
