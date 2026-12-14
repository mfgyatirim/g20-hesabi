/* ==========================================================================
   G20 Makro & Kamu Hesabı — Uygulama Çekirdeği
   6 Görünüm, TR/EN Dil, Global Birim Dönüştürücü, (i)/(hesap) Şeffaflık,
   Ctrl+K Arama, r-g Borç Simülatörü, Canlı IMF/WB Senkronizasyonu
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.G20_DATA;
  const C = window.G20Charts;

  const state = {
    lang: localStorage.getItem("g20_lang") || "tr",
    theme: localStorage.getItem("g20_theme") || "light",
    unit: localStorage.getItem("g20_unit") || "pct_gdp",
    view: "genel",
    country: "TUR",
    mapMetric: "debt_gdp",
    tableGroup: "ALL",
    tableQuery: "",
    sortKey: "gdp_usd_b",
    sortDir: "desc",
    compareCodes: ["TUR", "USA", "DEU", "BRA"],
    compareMetric: "debt_gdp",
    simCountry: "USA",
    sim: null,
    announceClosed: false
  };

  function realRate(c) { return +(c.latest.policy_rate - c.latest.cpi).toFixed(2); }
  function spreadBps(c) { return Math.round((c.latest.y10 - c.latest.y2) * 100); }
  function gdpPerCapita(c) { return Math.round((c.latest.gdp_usd_b * 1000) / c.pop_m); }
  function cyclePhase(c) {
    const cli = c.latest.cli, mom = c.latest.cli_mom;
    if (cli >= 100 && mom >= 0) return { key: "exp", tr: "Genişleme", en: "Expansion", cls: "st-exp" };
    if (cli < 100 && mom >= 0) return { key: "rec", tr: "Toparlanma", en: "Recovery", cls: "st-rec" };
    if (cli >= 100 && mom < 0) return { key: "slo", tr: "Yavaşlama", en: "Slowdown", cls: "st-slo" };
    return { key: "con", tr: "Daralma", en: "Contraction", cls: "st-con" };
  }
  function leadingScore(c) {
    const cliPart = ((c.latest.cli - 100) / 1.8) * 45 + (c.latest.cli_mom / 0.6) * 15;
    const pmiPart = ((c.latest.pmi - 50) / 6.0) * 30;
    const spPart = (Math.max(-150, Math.min(150, spreadBps(c))) / 150) * 10;
    return Math.round(Math.max(-100, Math.min(100, cliPart + pmiPart + spPart)));
  }
  function getCountry(code) { return DATA.countries.find((x) => x.code === code) || DATA.countries[0]; }
  function t(trText, enText) { return state.lang === "tr" ? trText : enText; }
  function fmt(v, dec = 1) { return C.fmt(v, dec, state.lang); }
  function signedFmt(v, dec = 1, suffix = "") {
    if (v === null || v === undefined || Number.isNaN(v)) return "—";
    return `${v > 0 ? "+" : ""}${fmt(v, dec)}${suffix}`;
  }
  function infoBadge(key, isCalc = false) {
    if (isCalc) return `<button type="button" class="calc-badge" data-info="${key}" data-calc="1" title="${t("Hesaplama formülünü gör", "View formula")}">(${t("hesap", "calc")})</button>`;
    return `<button type="button" class="info-btn" data-info="${key}" title="${t("Tanım ve kaynak", "Definition & source")}">i</button>`;
  }

  function transformSeries(c, metricKey, overrideUnit) {
    const u = overrideUnit || state.unit;
    const base = c.series[metricKey];
    const gdpArr = c.series.gdp_usd_b;
    const isPctOfGdp = metricKey === "debt_gdp" || metricKey === "fiscal_bal" || metricKey === "ca_gdp";

    if (u === "index_100") {
      if (metricKey === "fiscal_bal" || metricKey === "ca_gdp" || metricKey === "gdp_growth") {
        const v0 = base[0];
        return { values: base.map((v) => +(v - v0).toFixed(2)), unit: t("puan (2020=0)", "pp vs 2020"), dec: 1 };
      }
      const v0 = base[0] || 1;
      return { values: base.map((v) => +((v / v0) * 100).toFixed(1)), unit: t("Endeks (2020=100)", "Index (2020=100)"), dec: 1 };
    }
    if (isPctOfGdp) {
      if (u === "usd_b") return { values: base.map((v, i) => +((v * gdpArr[i]) / 100).toFixed(0)), unit: t("mr USD", "B USD"), dec: 0 };
      if (u === "per_capita") return { values: base.map((v, i) => Math.round(((v * gdpArr[i]) / 100) * 1000 / c.pop_m)), unit: t("USD / kişi", "USD / capita"), dec: 0 };
      return { values: base.slice(), unit: t("% GSYH", "% GDP"), dec: 1 };
    }
    if (metricKey === "gdp_usd_b") {
      if (u === "per_capita") return { values: base.map((v) => Math.round((v * 1000) / c.pop_m)), unit: t("USD / kişi", "USD / capita"), dec: 0 };
      return { values: base.slice(), unit: t("mr USD", "B USD"), dec: 0 };
    }
    return { values: base.slice(), unit: metricKey === "cli" ? t("endeks", "index") : "%", dec: 1 };
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function openPopover(btn) {
    const key = btn.getAttribute("data-info");
    const isCalc = btn.getAttribute("data-calc") === "1";
    const entry = DATA.glossary[key];
    if (!entry) return;
    const pop = document.getElementById("popover");
    pop.classList.toggle("calc", isCalc);
    document.getElementById("popoverTitle").textContent = state.lang === "tr" ? entry.title_tr : entry.title_en;
    document.getElementById("popoverBody").textContent = state.lang === "tr" ? entry.body_tr : entry.body_en;
    pop.classList.add("open");
    const r = btn.getBoundingClientRect();
    const pw = pop.offsetWidth || 340, ph = pop.offsetHeight || 140;
    let left = r.left, top = r.bottom + 8;
    if (left + pw > window.innerWidth - 12) left = window.innerWidth - pw - 12;
    if (top + ph > window.innerHeight - 12) top = r.top - ph - 8;
    pop.style.left = Math.max(10, left) + "px";
    pop.style.top = Math.max(10, top) + "px";
  }
  function closePopover() { document.getElementById("popover").classList.remove("open"); }

  function attachChartTools(cardEl, getSvg, getCsvData, filename) {
    const host = cardEl.querySelector(".svg-host");
    const tblBox = cardEl.querySelector(".chart-table-box");
    const btnTbl = cardEl.querySelector("[data-act='table']");
    const btnCsv = cardEl.querySelector("[data-act='csv']");
    const btnPng = cardEl.querySelector("[data-act='png']");

    if (btnTbl && tblBox) {
      btnTbl.addEventListener("click", () => {
        const showTbl = tblBox.style.display === "none";
        if (showTbl) {
          const { headers, rows } = getCsvData();
          tblBox.innerHTML = `<div class="table-wrap" style="margin-top:8px"><table class="g20-table"><thead><tr>${headers.map((h, i) => `<th class="${i > 0 ? "num" : ""}">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((cell, i) => `<td class="${i > 0 ? "num" : ""}">${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
          tblBox.style.display = "block";
          host.style.display = "none";
          btnTbl.textContent = t("Grafik", "Chart");
        } else {
          tblBox.style.display = "none";
          host.style.display = "block";
          btnTbl.textContent = t("Tablo", "Table");
        }
      });
    }
    if (btnCsv) btnCsv.addEventListener("click", () => { const { headers, rows } = getCsvData(); C.downloadCsv(headers, rows, filename); showToast(t("CSV indirildi", "CSV downloaded")); });
    if (btnPng) btnPng.addEventListener("click", () => { C.exportSvgToPng(getSvg(), filename); showToast(t("PNG grafiği hazırlanıyor", "Exporting PNG")); });
  }

  function renderOverview(root) {
    const sovereign19 = DATA.countries.filter((c) => c.code !== "EUN");
    const totalGdpT = sovereign19.reduce((s, c) => s + c.latest.gdp_usd_b, 0) / 1000;
    const avgDebt = sovereign19.reduce((s, c) => s + c.latest.debt_gdp, 0) / sovereign19.length;
    const avgFiscal = sovereign19.reduce((s, c) => s + c.latest.fiscal_bal, 0) / sovereign19.length;
    const avgGrowth = sovereign19.reduce((s, c) => s + c.latest.gdp_growth, 0) / sovereign19.length;
    const expandingCount = DATA.countries.filter((c) => cyclePhase(c).key === "exp").length;
    const contractingCount = DATA.countries.filter((c) => cyclePhase(c).key === "con").length;

    const mapMetrics = {
      debt_gdp:   { label: t("Kamu Borcu (% GSYH)", "Public Debt (% GDP)"), higherBad: true, get: (c) => c.latest.debt_gdp, fmt: (v) => `%${fmt(v, 1)}` },
      fiscal_bal: { label: t("Bütçe Dengesi (% GSYH)", "Fiscal Balance (% GDP)"), higherBad: false, get: (c) => c.latest.fiscal_bal, fmt: (v) => `${signedFmt(v, 1)}%` },
      gdp_growth: { label: t("Reel Büyüme (%)", "Real GDP Growth (%)"), higherBad: false, get: (c) => c.latest.gdp_growth, fmt: (v) => `%${fmt(v, 1)}` },
      cpi:        { label: t("TÜFE Enflasyon (%)", "CPI Inflation (%)"), higherBad: true, get: (c) => c.latest.cpi, fmt: (v) => `%${fmt(v, 1)}` },
      real_rate:  { label: t("Reel Politika Faizi (%)", "Real Policy Rate (%)"), higherBad: false, get: (c) => realRate(c), fmt: (v) => `${signedFmt(v, 1)}%` },
      cli:        { label: t("Öncü Gösterge (OECD CLI)", "Leading Indicator (CLI)"), higherBad: false, get: (c) => c.latest.cli, fmt: (v) => fmt(v, 1) },
      pmi:        { label: t("İmalat PMI", "Manufacturing PMI"), higherBad: false, get: (c) => c.latest.pmi, fmt: (v) => fmt(v, 1) }
    };

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker"><span>${t("G20 MAKRO & KAMU MALİYESİ GÖZLEMEVİ", "G20 MACRO & PUBLIC FINANCE OBSERVATORY")}</span><span>·</span><span>${t("19 ÜLKE + AVRUPA BİRLİĞİ", "19 COUNTRIES + EUROPEAN UNION")}</span></div>
        <h1 class="editorial-h1">${t(`G20 ekonomileri 2026'da ${fmt(totalGdpT, 1)} trilyon dolar üretiyor; ortalama kamu borcu %${fmt(avgDebt, 1)} seviyesinde`, `G20 economies produce $${fmt(totalGdpT, 1)} trillion in 2026; average public debt reaches ${fmt(avgDebt, 1)}% of GDP`)}</h1>
        <p class="hero-lead">${t("19 egemen G20 ülkesi ve Avrupa Birliği'nin kamu maliyesi, borç dinamiği, merkez bankası faizleri ve öncü döngü göstergeleri (OECD CLI, PMI, 10Y–2Y getiri eğrisi) tek veri katmanında.", "Public finance, sovereign debt, central bank rates, and cyclical leading indicators (OECD CLI, PMI, 10Y–2Y curve) across all 19 G20 nations and the EU in one open layer.")}</p>
        <div class="meta-actions">
          <span>${t("Son güncelleme", "Last updated")}: <strong>${t(DATA.meta.updated_label_tr, DATA.meta.updated_label_en)}</strong></span>
          <span>·</span>
          <button class="pill-btn teal" id="btnDlJson">↓ ${t("Açık Veri (JSON)", "Open Data (JSON)")}</button>
          <button class="pill-btn" id="btnDlAllCsv">↓ ${t("G20 Matris (CSV)", "G20 Matrix (CSV)")}</button>
          <button class="pill-btn" onclick="window.print()">↓ ${t("Yazdır (Vektörel PDF)", "Print (Vector PDF)")}</button>
          <button class="pill-btn" id="btnCopyLink">🔗 ${t("Linki kopyala", "Copy link")}</button>
        </div>
      </section>

      <div class="search-box-wrap">
        <div class="search-row">
          <input type="text" id="heroSearchInput" class="search-input" value="${state.tableQuery}" placeholder="${t("Ülke, merkez bankası veya kod arayın (örn. Türkiye, ABD, ECB, BoJ, DEU)...", "Search country, central bank, or ISO code (e.g. USA, Japan, ECB, TUR)...")}" />
          <button class="pill-btn red" id="heroSearchClear" style="padding:10px 16px;border-radius:8px">${t("Temizle", "Clear")}</button>
        </div>
        <div class="search-chips">
          <span>${t("Hızlı erişim:", "Quick jump:")}</span>
          ${["TUR", "USA", "CHN", "DEU", "JPN", "IND", "EUN"].map((code) => { const cc = getCountry(code); return `<button class="quick-chip" data-jump="${code}">${cc.flag} ${cc.name[state.lang]}</button>`; }).join("")}
          <button class="quick-chip" data-view-jump="dongu">⏱ ${t("Döngü Saati", "Cycle Clock")}</button>
          <button class="quick-chip" data-view-jump="simulator">⚖ ${t("r − g Borç Simülatörü", "r − g Debt Simulator")}</button>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:20px">
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("19 Ülke Toplam GSYH", "19-Nation Nominal GDP")} ${infoBadge("debt_gdp")}</span></div><div class="lead-tile-val">$${fmt(totalGdpT, 1)} ${t("tr", "T")}</div><div class="lead-tile-foot">${t("AB-27 çift sayımı hariç (AB tek başına $22,8 tr)", "Excl. EU double-counting (EU-27: $22.8T)")}</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("Ort. Kamu Borcu / GSYH", "Avg. Public Debt / GDP")} ${infoBadge("debt_gdp")}</span></div><div class="lead-tile-val" style="color:var(--red)">%${fmt(avgDebt, 1)}</div><div class="lead-tile-foot">${t("Ort. bütçe dengesi:", "Avg. fiscal balance:")} <strong>${signedFmt(avgFiscal, 1)}%</strong></div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("G20 Ortalama Büyüme", "G20 Avg. Real Growth")}</span></div><div class="lead-tile-val" style="color:var(--teal)">%${fmt(avgGrowth, 1)}</div><div class="lead-tile-foot">${t("En yüksek: Hindistan (%6,7) · Endonezya (%5,1)", "Leaders: India (6.7%) · Indonesia (5.1%)")}</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("Öncü Döngü Nabzı (CLI)", "Leading Cycle Pulse")} ${infoBadge("cli")}</span></div><div class="lead-tile-val">${expandingCount} <span style="font-size:.9rem;font-weight:600;color:var(--green)">${t("Genişleme", "Expanding")}</span></div><div class="lead-tile-foot">${contractingCount} ${t("ülke soğuma/daralma fazında", "economies in cooling/contraction")}</div></div>
      </div>

      <section class="card" id="mapCard">
        <div class="card-head">
          <div><h2 class="card-title">${t("G20 İnteraktif Haritası", "G20 Interactive Map")} ${infoBadge("cli")}</h2><p class="card-sub">${t("Daire boyutu nominal GSYH'yi, renk seçili göstergeyi yansıtır. Detaylı karne için herhangi bir ülkeye tıklayın.", "Bubble size shows nominal GDP; color maps the active indicator. Click any economy to open its full card.")}</p></div>
          <div class="card-tools"><button class="pill-btn" data-act="png">↓ PNG</button></div>
        </div>
        <div class="segmented" style="margin-bottom:12px;flex-wrap:wrap" id="mapMetricBar">
          ${Object.entries(mapMetrics).map(([k, m]) => `<button class="seg-btn ${state.mapMetric === k ? "active" : ""}" data-mkey="${k}">${m.label}</button>`).join("")}
        </div>
        <div class="svg-host" id="g20MapHost"></div>
        <div class="chart-footnote"><span>${t("Kaynak: IMF WEO Ekim 2026, BIS, OECD CLI, Merkez Bankaları.", "Source: IMF WEO Oct 2026, BIS, OECD CLI, Central Banks.")}</span><span>${t("Renk ölçeği: Petrol = Olumlu / Düşük Risk · Kehribar = Orta · Kırmızı = Yüksek Baskı", "Color scale: Teal = Favorable · Amber = Mid · Crimson = High Pressure")}</span></div>
      </section>

      <section class="card" id="matrixCard">
        <div class="card-head">
          <div><h2 class="card-title">${t("G20 Makro, Maliye ve Öncü Göstergeler Matrisi", "G20 Macro, Fiscal & Leading Indicators Matrix")}</h2><p class="card-sub">${t("Sütun başlıklarına tıklayarak sıralayın; ülke satırına tıklayarak tam karneyi açın.", "Click column headers to sort; click any row to inspect the full country card.")}</p></div>
          <div class="card-tools"><div class="segmented" id="groupFilterBar">
            ${[["ALL", t("Tümü (20)", "All (20)")], ["G7", "G7"], ["EM", t("Gelişen G20", "EM G20")], ["Europe", t("Avrupa", "Europe")], ["Asia-Pacific", t("Asya-Pasifik", "Asia-Pac")], ["Americas", t("Amerika", "Americas")]].map(([k, lbl]) => `<button class="seg-btn ${state.tableGroup === k ? "active" : ""}" data-grp="${k}">${lbl}</button>`).join("")}
          </div></div>
        </div>
        <div class="table-wrap" id="matrixTableWrap"></div>
      </section>

      <div class="grid-2">
        <section class="card" id="rankDebtCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Kamu Borç Stoku Sıralaması (% GSYH)", "Public Debt Ranking (% GDP)")} ${infoBadge("debt_gdp")}</h2><p class="card-sub">${t("2026 genel devlet brüt borcu — IMF WEO", "2026 general government gross debt — IMF WEO")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="rankDebtHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="rankRealCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Ex-Post Reel Politika Faizi Sıralaması", "Ex-Post Real Policy Rate Ranking")} ${infoBadge("real_rate", true)}</h2><p class="card-sub">${t("Politika faizi − Manşet TÜFE (Aralık 2026)", "Policy rate − Headline CPI (Dec 2026)")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="rankRealHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>
      </div>
    `;

    const mCfg = mapMetrics[state.mapMetric];
    const mapSvg = C.renderG20Map(document.getElementById("g20MapHost"), DATA.countries, mCfg, state.lang, (code) => navigate(`ulke/${code}`));
    document.querySelector("#mapCard [data-act='png']").addEventListener("click", () => C.exportSvgToPng(mapSvg, `g20-harita-${state.mapMetric}`));
    document.querySelectorAll("#mapMetricBar button").forEach((b) => b.addEventListener("click", () => { state.mapMetric = b.dataset.mkey; renderOverview(root); }));

    renderMatrixTable();
    document.querySelectorAll("#groupFilterBar button").forEach((b) => b.addEventListener("click", () => {
      state.tableGroup = b.dataset.grp;
      document.querySelectorAll("#groupFilterBar button").forEach((x) => x.classList.toggle("active", x === b));
      renderMatrixTable();
    }));

    const searchInp = document.getElementById("heroSearchInput");
    searchInp.addEventListener("input", () => { state.tableQuery = searchInp.value; renderMatrixTable(); });
    document.getElementById("heroSearchClear").addEventListener("click", () => { state.tableQuery = ""; searchInp.value = ""; renderMatrixTable(); });
    document.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => navigate(`ulke/${b.dataset.jump}`)));
    document.querySelectorAll("[data-view-jump]").forEach((b) => b.addEventListener("click", () => navigate(b.dataset.viewJump)));

    const debtItems = [...DATA.countries].sort((a, b) => b.latest.debt_gdp - a.latest.debt_gdp).slice(0, 12).map((c) => ({ code: c.code, label: `${c.flag} ${c.name[state.lang]}`, value: c.latest.debt_gdp }));
    const debtSvg = C.renderHorizontalBars(document.getElementById("rankDebtHost"), debtItems, { unit: "%", dec: 1, lang: state.lang, color: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("rankDebtCard"), () => debtSvg, () => ({ headers: [t("Ülke", "Country"), t("Borç / GSYH (%)", "Debt / GDP (%)")], rows: debtItems.map((x) => [x.label, x.value]) }), "g20-kamu-borcu");

    const realItems = [...DATA.countries].map((c) => ({ code: c.code, label: `${c.flag} ${c.name[state.lang]}`, value: realRate(c) })).sort((a, b) => b.value - a.value).slice(0, 12);
    const realSvg = C.renderHorizontalBars(document.getElementById("rankRealHost"), realItems, { unit: "%", dec: 1, lang: state.lang, diverging: true, posColor: "#0b5d63", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("rankRealCard"), () => realSvg, () => ({ headers: [t("Ülke", "Country"), t("Reel Politika Faizi (%)", "Real Policy Rate (%)")], rows: realItems.map((x) => [x.label, x.value]) }), "g20-reel-faiz");

    document.getElementById("btnDlJson").addEventListener("click", downloadFullJson);
    document.getElementById("btnDlAllCsv").addEventListener("click", downloadMatrixCsv);
    document.getElementById("btnCopyLink").addEventListener("click", copyCurrentLink);
  }

  function filteredCountries() {
    const q = state.tableQuery.trim().toLowerCase();
    return DATA.countries.filter((c) => {
      if (state.tableGroup === "G7" && c.group !== "G7") return false;
      if (state.tableGroup === "EM" && c.group !== "EM") return false;
      if (["Europe", "Asia-Pacific", "Americas"].includes(state.tableGroup) && c.region !== state.tableGroup) return false;
      if (!q) return true;
      return c.code.toLowerCase().includes(q) || c.name.tr.toLowerCase().includes(q) || c.name.en.toLowerCase().includes(q) || c.centralBank.tr.toLowerCase().includes(q) || c.centralBank.en.toLowerCase().includes(q) || c.currency.toLowerCase().includes(q);
    });
  }

  function renderMatrixTable() {
    const wrap = document.getElementById("matrixTableWrap");
    if (!wrap) return;
    const cols = [
      { key: "name", label: t("Ülke / Birim", "Country / Bloc"), num: false, get: (c) => c.name[state.lang] },
      { key: "gdp_usd_b", label: t("GSYH ($ mr)", "GDP ($B)"), num: true, get: (c) => c.latest.gdp_usd_b },
      { key: "gdp_growth", label: t("Büyüme %", "Growth %"), num: true, get: (c) => c.latest.gdp_growth },
      { key: "cpi", label: t("TÜFE %", "CPI %"), num: true, get: (c) => c.latest.cpi },
      { key: "policy_rate", label: t("Faiz %", "Policy %"), num: true, get: (c) => c.latest.policy_rate },
      { key: "real_rate", label: t("Reel Faiz", "Real Rate"), num: true, get: (c) => realRate(c) },
      { key: "spread", label: t("10Y–2Y bp", "10Y–2Y bp"), num: true, get: (c) => spreadBps(c) },
      { key: "fiscal_bal", label: t("Bütçe %", "Fiscal %"), num: true, get: (c) => c.latest.fiscal_bal },
      { key: "debt_gdp", label: t("Borç %", "Debt %"), num: true, get: (c) => c.latest.debt_gdp },
      { key: "ca_gdp", label: t("Cari %", "CA %"), num: true, get: (c) => c.latest.ca_gdp },
      { key: "cli", label: "CLI", num: true, get: (c) => c.latest.cli },
      { key: "pmi", label: "PMI", num: true, get: (c) => c.latest.pmi },
      { key: "phase", label: t("Döngü Fazı", "Cycle Phase"), num: false, get: (c) => leadingScore(c) }
    ];
    const sortCol = cols.find((x) => x.key === state.sortKey) || cols[1];
    const rows = filteredCountries().sort((a, b) => {
      const av = sortCol.get(a), bv = sortCol.get(b);
      const cmp = typeof av === "string" ? av.localeCompare(bv, state.lang) : av - bv;
      return state.sortDir === "asc" ? cmp : -cmp;
    });

    wrap.innerHTML = `<table class="g20-table"><thead><tr>${cols.map((col, idx) => { const arrow = state.sortKey === col.key ? (state.sortDir === "asc" ? " ▲" : " ▼") : ""; return `<th class="sortable ${col.num ? "num" : ""} ${idx === 0 ? "sticky-col" : ""}" data-skey="${col.key}">${col.label}${arrow}</th>`; }).join("")}</tr></thead><tbody>${rows.map((c) => {
      const rr = realRate(c), sp = spreadBps(c), ph = cyclePhase(c);
      return `<tr class="clickable" data-code="${c.code}"><td class="sticky-col"><strong>${c.flag} ${c.name[state.lang]}</strong> <span style="color:var(--muted);font-size:.74rem">${c.code}</span></td><td class="num">${fmt(c.latest.gdp_usd_b, 0)}</td><td class="num ${c.latest.gdp_growth >= 3 ? "cell-pos" : c.latest.gdp_growth < 1 ? "cell-warn" : ""}">${fmt(c.latest.gdp_growth, 1)}%</td><td class="num ${c.latest.cpi >= 6 ? "cell-neg" : ""}">${fmt(c.latest.cpi, 1)}%</td><td class="num">${fmt(c.latest.policy_rate, 2)}%</td><td class="num ${rr > 0 ? "cell-pos" : "cell-neg"}">${signedFmt(rr, 1)}%</td><td class="num ${sp < 0 ? "cell-neg" : "cell-pos"}">${sp >= 0 ? "+" : ""}${sp}</td><td class="num ${c.latest.fiscal_bal < -5 ? "cell-neg" : c.latest.fiscal_bal >= 0 ? "cell-pos" : ""}">${signedFmt(c.latest.fiscal_bal, 1)}%</td><td class="num ${c.latest.debt_gdp >= 100 ? "cell-neg" : c.latest.debt_gdp <= 45 ? "cell-pos" : ""}">${fmt(c.latest.debt_gdp, 1)}%</td><td class="num ${c.latest.ca_gdp >= 0 ? "cell-pos" : "cell-neg"}">${signedFmt(c.latest.ca_gdp, 1)}%</td><td class="num ${c.latest.cli >= 100 ? "cell-pos" : "cell-neg"}">${fmt(c.latest.cli, 1)}</td><td class="num ${c.latest.pmi >= 50 ? "cell-pos" : "cell-neg"}">${fmt(c.latest.pmi, 1)}</td><td><span class="status-pill ${ph.cls}">${ph[state.lang]}</span></td></tr>`;
    }).join("")}</tbody></table>`;

    wrap.querySelectorAll("th[data-skey]").forEach((th) => th.addEventListener("click", () => {
      const k = th.dataset.skey;
      if (state.sortKey === k) state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      else { state.sortKey = k; state.sortDir = k === "name" ? "asc" : "desc"; }
      renderMatrixTable();
    }));
    wrap.querySelectorAll("tbody tr[data-code]").forEach((tr) => tr.addEventListener("click", () => navigate(`ulke/${tr.dataset.code}`)));
  }

  function renderCountryCard(root) {
    const c = getCountry(state.country), L = c.latest;
    const rr = realRate(c), sp = spreadBps(c), ph = cyclePhase(c), lScore = leadingScore(c), pc = gdpPerCapita(c);
    const expUsdB = (L.gdp_usd_b * L.exp_gdp) / 100;

    const headlineTr = L.fiscal_bal >= 0 ? `${c.name.tr} 2026'da +%${fmt(L.fiscal_bal, 1)} bütçe fazlası veriyor; kamu borcu GSYH'nin %${fmt(L.debt_gdp, 1)}'i seviyesinde` : `${c.name.tr} 2026'da GSYH'sinin %${fmt(L.exp_gdp, 1)}'ini harcıyor; kamu borcu %${fmt(L.debt_gdp, 1)}, faiz payı %${c.waffle.interest}`;
    const headlineEn = L.fiscal_bal >= 0 ? `${c.name.en} posts a +${fmt(L.fiscal_bal, 1)}% fiscal surplus in 2026; public debt stands at ${fmt(L.debt_gdp, 1)}% of GDP` : `${c.name.en} spends ${fmt(L.exp_gdp, 1)}% of GDP in 2026; public debt is ${fmt(L.debt_gdp, 1)}%, with ${c.waffle.interest}% going to interest`;
    const curveTag = sp < 0 ? { cls: "st-con", txt: t("Ters Eğri", "Inverted") } : sp < 35 ? { cls: "st-slo", txt: t("Yatay Eğri", "Flat") } : { cls: "st-exp", txt: t("Normal Eğri", "Normal") };

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker"><span>${c.flag} ${c.name[state.lang].toUpperCase()} (${c.code})</span><span>·</span><span>${c.centralBank[state.lang]}</span><span>·</span><span class="status-pill ${ph.cls}">${ph[state.lang]}</span></div>
        <h1 class="editorial-h1">${t(headlineTr, headlineEn)}</h1>
        <div class="meta-actions">
          <select id="countryPicker" class="ui-select">${DATA.countries.map((x) => `<option value="${x.code}" ${x.code === c.code ? "selected" : ""}>${x.flag} ${x.name[state.lang]} (${x.code})</option>`).join("")}</select>
          <button class="pill-btn teal" id="btnCompareThis">⇄ ${t("Diğer G20 ile Kıyasla", "Compare with G20")}</button>
          <button class="pill-btn red" id="btnSimThis">⚖ ${t("Borç Simülatöründe Aç", "Open in Debt Simulator")}</button>
          <button class="pill-btn" onclick="window.print()">↓ ${t("Karne PDF Yazdır", "Print Card PDF")}</button>
        </div>
      </section>

      <section class="card">
        <div class="card-head"><div><h2 class="card-title">${t("Kamu Harcaması Kompozisyonu (100 Kare = %100 Harcama)", "Public Spending Composition (100 Squares = 100%)")} ${infoBadge("cofog")}</h2><p class="card-sub">${t(`2026 tahmini toplam genel devlet harcaması: ~$${fmt(expUsdB, 0)} milyar USD (GSYH'nin %${fmt(L.exp_gdp, 1)}'i)`, `2026 est. general government expenditure: ~$${fmt(expUsdB, 0)}B (${fmt(L.exp_gdp, 1)}% of GDP)`)}</p></div></div>
        <div class="hero-split">
          <div><div class="waffle-grid" id="waffleGrid"></div><p style="font-size:.74rem;color:var(--muted);margin:10px 0 0">${t("Her kare toplam kamu harcamasının %1'ini gösterir. Vurgulamak için satırların üzerine gelin.", "Each square equals 1% of total public outlays. Hover legend items to highlight.")}</p></div>
          <div class="waffle-legend" id="waffleLegend"></div>
          <div class="kpi-stack">
            <div class="kpi-block"><div class="kpi-lbl">${t("Nominal GSYH (2026)", "Nominal GDP (2026)")}</div><div class="kpi-val">$${fmt(L.gdp_usd_b, 0)} ${t("mr", "B")}</div><div class="kpi-note">${t("Kişi başı:", "Per capita:")} <strong>$${fmt(pc, 0)}</strong> · ${t("Nüfus:", "Pop:")} ${fmt(c.pop_m, 1)} mn</div></div>
            <div class="kpi-block"><div class="kpi-lbl">${t("Genel Devlet Brüt Borcu", "General Govt Gross Debt")} ${infoBadge("debt_gdp")}</div><div class="kpi-val" style="color:${L.debt_gdp >= 100 ? "var(--red)" : "var(--ink)"}">%${fmt(L.debt_gdp, 1)}</div><div class="kpi-note">${t("Faiz / Kamu Geliri:", "Interest / Revenue:")} <strong>%${fmt(L.interest_rev, 1)}</strong></div></div>
            <div class="kpi-block"><div class="kpi-lbl">${t("Bütçe & Faiz Dışı Denge", "Fiscal & Primary Balance")} ${infoBadge("primary_bal")}</div><div class="kpi-val" style="color:${L.fiscal_bal >= 0 ? "var(--green)" : "var(--red)"}">${signedFmt(L.fiscal_bal, 1)}%</div><div class="kpi-note">${t("Faiz dışı:", "Primary:")} <strong>${signedFmt(L.primary_bal, 1)}%</strong> · ${t("Gelir:", "Rev:")} %${fmt(L.rev_gdp, 1)}</div></div>
            <div class="kpi-block"><div class="kpi-lbl">${t("Politika Faizi & 10Y Tahvil", "Policy Rate & 10Y Yield")}</div><div class="kpi-val">%${fmt(L.policy_rate, 2)}</div><div class="kpi-note">10Y: <strong>%${fmt(L.y10, 2)}</strong> · ${t("Reel faiz:", "Real rate:")} <strong>${signedFmt(rr, 1)}%</strong></div></div>
          </div>
        </div>
      </section>

      <div class="editorial-note" style="margin-bottom:20px"><strong>${t("Analist & Metodoloji Notu:", "Analyst & Methodology Note:")}</strong> ${c.notes[state.lang]}</div>

      <section style="margin-bottom:20px">
        <div class="card-head" style="margin-bottom:10px"><div><h2 class="card-title">${t("Öncü Göstergeler ve Döngü Nabzı", "Leading Indicators & Cycle Pulse")}</h2><p class="card-sub">${t("Büyüme dönüm noktalarını ve finansal koşulları 6–9 ay önceden izleyen temel göstergeler", "High-frequency cyclical and financial signals tracking turning points 6–9 months ahead")}</p></div></div>
        <div class="grid-6">
          <div class="lead-tile"><div class="lead-tile-top"><span>OECD CLI ${infoBadge("cli")}</span><span class="status-pill ${ph.cls}">${ph[state.lang]}</span></div><div class="lead-tile-val">${fmt(L.cli, 1)}</div><div class="lead-tile-foot">${t("3 ay ivme:", "3m mom:")} <strong>${signedFmt(L.cli_mom, 1)}</strong></div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("İmalat PMI", "Mfg PMI")} ${infoBadge("pmi")}</span><span class="status-pill ${L.pmi >= 50 ? "st-exp" : "st-con"}">${L.pmi >= 50 ? t(">50 Genişleme", ">50 Expand") : t("<50 Daralma", "<50 Contract")}</span></div><div class="lead-tile-val">${fmt(L.pmi, 1)}</div><div class="lead-tile-foot">${c.code === "SAU" ? t("Petrol-dışı PMI", "Non-oil PMI") : t("50 = nötr eşik", "50 = neutral")}</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>10Y–2Y ${infoBadge("spread", true)}</span><span class="status-pill ${curveTag.cls}">${curveTag.txt}</span></div><div class="lead-tile-val">${sp >= 0 ? "+" : ""}${sp} <span style="font-size:.82rem">bp</span></div><div class="lead-tile-foot">10Y %${fmt(L.y10, 2)} · 2Y %${fmt(L.y2, 2)}</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Sanayi Üretimi", "Ind. Output")}</span></div><div class="lead-tile-val" style="color:${L.ind_prod >= 0 ? "var(--green)" : "var(--red)"}">${signedFmt(L.ind_prod, 1)}%</div><div class="lead-tile-foot">${t("Yıllık reel değişim (YoY)", "Annual real change (YoY)")}</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("İş / Tüketici Güveni", "BCI / CCI")}</span></div><div class="lead-tile-val">${fmt(L.bci, 1)} <span style="font-size:.9rem;color:var(--muted)">/ ${fmt(L.cci, 1)}</span></div><div class="lead-tile-foot">${t("100 = uzun dönem ortalama", "100 = long-run average")}</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Öncü Skor", "Pulse Score")} ${infoBadge("lead_score", true)}</span></div><div class="lead-tile-val" style="color:${lScore >= 0 ? "var(--teal)" : "var(--red)"}">${lScore >= 0 ? "+" : ""}${lScore}</div><div class="lead-tile-foot">${t("REER:", "REER:")} ${fmt(L.reer, 1)} · ${t("Kredi açığı:", "Credit gap:")} ${signedFmt(L.credit_gap, 1)}</div></div>
        </div>
      </section>

      <div class="grid-2">
        <section class="card" id="ccDebtCard"><div class="card-head"><div><h2 class="card-title">${t("Kamu Borç Stoku (2020–2027T)", "Public Debt Trajectory (2020–2027F)")} ${infoBadge("debt_gdp")}</h2><p class="card-sub" id="ccDebtSub"></p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccDebtHost"></div><div class="chart-table-box" style="display:none"></div><div class="chart-footnote"><span>${t("Taralı çubuklar IMF WEO 2026–2027 projeksiyonlarını gösterir.", "Hatched bars represent IMF WEO 2026–2027 forecasts.")}</span></div></section>
        <section class="card" id="ccFiscalCard"><div class="card-head"><div><h2 class="card-title">${t("Genel Devlet Bütçe Dengesi (2020–2027T)", "General Govt Fiscal Balance (2020–2027F)")}</h2><p class="card-sub" id="ccFiscalSub"></p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccFiscalHost"></div><div class="chart-table-box" style="display:none"></div><div class="chart-footnote"><span>${t("Pozitif değerler bütçe fazlasını, negatif değerler bütçe açığını gösterir.", "Positive values indicate fiscal surplus; negative indicate deficit.")}</span></div></section>
        <section class="card" id="ccMacroCard"><div class="card-head"><div><h2 class="card-title">${t("Büyüme, Enflasyon ve Politika Faizi", "Growth, Inflation & Policy Rate")}</h2><p class="card-sub">${t("2020–2027T makro-parasal denge (%)", "2020–2027F macro-monetary mix (%)")}</p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccMacroHost"></div><div class="chart-table-box" style="display:none"></div><div class="chart-footnote"><span><span style="color:#0b5d63">●</span> ${t("Reel Büyüme", "Real Growth")} &nbsp; <span style="color:#c8102e">●</span> ${t("TÜFE", "CPI")} &nbsp; <span style="color:#1d4ed8">●</span> ${t("Politika Faizi", "Policy Rate")}</span></div></section>
        <section class="card" id="ccCliCard"><div class="card-head"><div><h2 class="card-title">${t("Cari Denge & Dış Tamponlar", "Current Account & External Buffers")}</h2><p class="card-sub">${t(`Döviz Rezervleri: $${fmt(L.reserves_b, 0)} mr USD · İşsizlik: %${fmt(L.unemp, 1)}`, `FX Reserves: $${fmt(L.reserves_b, 0)}B · Unemployment: ${fmt(L.unemp, 1)}%`)}</p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccCaHost"></div><div class="chart-table-box" style="display:none"></div><div class="chart-footnote"><span>${t("Birim seçicisi ile % GSYH, Milyar USD veya Kişi Başı USD olarak görüntüleyin.", "Switch global unit bar to view in % GDP, USD Billions, or Per Capita.")}</span></div></section>
      </div>
    `;

    C.renderWaffle(document.getElementById("waffleGrid"), document.getElementById("waffleLegend"), c.waffle, DATA.waffleCategories, L.exp_gdp, L.gdp_usd_b, state.lang);
    const yrs = DATA.meta.years, fcIdx = yrs.indexOf(DATA.meta.forecast_from);

    const debtS = transformSeries(c, "debt_gdp");
    document.getElementById("ccDebtSub").textContent = `${t("Birim:", "Unit:")} ${debtS.unit}`;
    const debtSvg = C.renderBarChart(document.getElementById("ccDebtHost"), { labels: yrs, values: debtS.values, unit: debtS.unit, color: "#c8102e", forecastFromIdx: fcIdx, dec: debtS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccDebtCard"), () => debtSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Kamu Borcu", "Public Debt")} (${debtS.unit})`], rows: yrs.map((y, i) => [y, debtS.values[i]]) }), `${c.code.toLowerCase()}-kamu-borcu`);

    const fiscS = transformSeries(c, "fiscal_bal");
    document.getElementById("ccFiscalSub").textContent = `${t("Birim:", "Unit:")} ${fiscS.unit}`;
    const fiscSvg = C.renderBarChart(document.getElementById("ccFiscalHost"), { labels: yrs, values: fiscS.values, unit: fiscS.unit, diverging: true, posColor: "#0b5d63", negColor: "#c8102e", forecastFromIdx: fcIdx, dec: fiscS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccFiscalCard"), () => fiscSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Bütçe Dengesi", "Fiscal Balance")} (${fiscS.unit})`], rows: yrs.map((y, i) => [y, fiscS.values[i]]) }), `${c.code.toLowerCase()}-butce-dengesi`);

    const macroSeries = [{ name: t("Reel Büyüme", "Real Growth"), color: "#0b5d63", values: c.series.gdp_growth }, { name: t("TÜFE Enflasyon", "CPI Inflation"), color: "#c8102e", values: c.series.cpi }, { name: t("Politika Faizi", "Policy Rate"), color: "#1d4ed8", values: c.series.policy_rate }];
    const macroSvg = C.renderLineChart(document.getElementById("ccMacroHost"), { labels: yrs, series: macroSeries, unit: "%", dec: 1, lang: state.lang, refLine: 0 });
    attachChartTools(document.getElementById("ccMacroCard"), () => macroSvg, () => ({ headers: [t("Yıl", "Year"), t("Büyüme (%)", "Growth (%)"), t("TÜFE (%)", "CPI (%)"), t("Faiz (%)", "Policy (%)")], rows: yrs.map((y, i) => [y, c.series.gdp_growth[i], c.series.cpi[i], c.series.policy_rate[i]]) }), `${c.code.toLowerCase()}-makro`);

    const caS = transformSeries(c, "ca_gdp");
    const caSvg = C.renderBarChart(document.getElementById("ccCaHost"), { labels: yrs, values: caS.values, unit: caS.unit, diverging: true, posColor: "#0b5d63", negColor: "#d97706", forecastFromIdx: fcIdx, dec: caS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccCliCard"), () => caSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Cari Denge", "Current Account")} (${caS.unit})`], rows: yrs.map((y, i) => [y, caS.values[i]]) }), `${c.code.toLowerCase()}-cari-denge`);

    document.getElementById("countryPicker").addEventListener("change", (e) => navigate(`ulke/${e.target.value}`));
    document.getElementById("btnCompareThis").addEventListener("click", () => { if (!state.compareCodes.includes(c.code)) state.compareCodes = [c.code, ...state.compareCodes.slice(0, 3)]; navigate("kiyasla"); });
    document.getElementById("btnSimThis").addEventListener("click", () => { state.simCountry = c.code; state.sim = null; navigate("simulator"); });
  }

  function renderCycleView(root) {
    const groups = { exp: [], rec: [], slo: [], con: [] };
    DATA.countries.forEach((c) => groups[cyclePhase(c).key].push(c));

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">${t("ÖNCÜ GÖSTERGE RADARI", "LEADING INDICATOR RADAR")}</div>
        <h1 class="editorial-h1">${t("G20 İş Döngüsü Saati: Hangi ekonomiler hızlanıyor, hangileri soğuyor?", "G20 Business Cycle Clock: Which economies are accelerating or cooling?")}</h1>
        <p class="hero-lead">${t("OECD Bileşik Öncü Göstergesi (CLI) seviyesi ve 3 aylık momentum yönüne göre 20 G20 ekonomisinin anlık konumu. Daire boyutu nominal GSYH ile orantılıdır.", "Real-time cyclical positioning of all 20 G20 economies by OECD CLI level and 3-month momentum. Bubble size scales with nominal GDP.")}</p>
      </section>
      <section class="card" id="clockCard">
        <div class="card-head"><div><h2 class="card-title">${t("4 Kadranlı G20 Döngü Saati (Aralık 2026)", "4-Quadrant G20 Cycle Clock (Dec 2026)")} ${infoBadge("cli")}</h2><p class="card-sub">${t("Ülke balonuna tıklayarak detaylı karneye geçebilirsiniz.", "Click any country bubble to open its detailed card.")}</p></div><div class="card-tools"><button class="pill-btn" data-act="png">↓ PNG</button></div></div>
        <div class="svg-host" id="clockHost"></div>
      </section>
      <div class="grid-4" style="margin-bottom:20px">
        ${[{ k: "exp", title: t("Genişleme", "Expansion"), cls: "st-exp", desc: t("CLI ≥ 100 ve İvme ≥ 0", "CLI ≥ 100 & Mom ≥ 0") }, { k: "rec", title: t("Toparlanma", "Recovery"), cls: "st-rec", desc: t("CLI < 100 ve İvme ≥ 0", "CLI < 100 & Mom ≥ 0") }, { k: "slo", title: t("Yavaşlama", "Slowdown"), cls: "st-slo", desc: t("CLI ≥ 100 ve İvme < 0", "CLI ≥ 100 & Mom < 0") }, { k: "con", title: t("Daralma / Soğuma", "Contraction"), cls: "st-con", desc: t("CLI < 100 ve İvme < 0", "CLI < 100 & Mom < 0") }].map((q) => `<div class="card" style="margin-bottom:0"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span class="status-pill ${q.cls}">${q.title}</span><strong class="num">${groups[q.k].length}</strong></div><div style="font-size:.75rem;color:var(--muted);margin-bottom:10px">${q.desc}</div><div style="display:flex;flex-wrap:wrap;gap:6px">${groups[q.k].length ? groups[q.k].map((c) => `<button class="quick-chip" data-jump="${c.code}">${c.flag} ${c.name[state.lang]}</button>`).join("") : `<span style="font-size:.8rem;color:var(--muted)">—</span>`}</div></div>`).join("")}
      </div>
      <section class="card" id="pulseScoreCard">
        <div class="card-head"><div><h2 class="card-title">${t("Bileşik Öncü Nabız Skoru Sıralaması", "Composite Leading Pulse Score Ranking")} ${infoBadge("lead_score", true)}</h2><p class="card-sub">${t("CLI (%45) + İmalat PMI (%35) + 10Y–2Y Getiri Eğrisi (%20) ağırlıklı bileşik skor (−100 ile +100 arası)", "Weighted score of CLI (45%), Manufacturing PMI (35%), and 10Y–2Y Yield Curve (20%) from −100 to +100")}</p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div>
        <div class="svg-host" id="pulseScoreHost"></div><div class="chart-table-box" style="display:none"></div>
      </section>
    `;

    const clockSvg = C.renderCycleClock(document.getElementById("clockHost"), DATA.countries, state.lang, (code) => navigate(`ulke/${code}`));
    document.querySelector("#clockCard [data-act='png']").addEventListener("click", () => C.exportSvgToPng(clockSvg, "g20-dongu-saati"));

    const scoreItems = DATA.countries.map((c) => ({ code: c.code, label: `${c.flag} ${c.name[state.lang]}`, value: leadingScore(c) })).sort((a, b) => b.value - a.value);
    const scoreSvg = C.renderHorizontalBars(document.getElementById("pulseScoreHost"), scoreItems, { unit: "", dec: 0, lang: state.lang, diverging: true, posColor: "#0b5d63", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("pulseScoreCard"), () => scoreSvg, () => ({ headers: [t("Ülke", "Country"), t("Öncü Skor", "Leading Score")], rows: scoreItems.map((x) => [x.label, x.value]) }), "g20-oncu-skor");
    root.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => navigate(`ulke/${b.dataset.jump}`)));
  }

  function renderCompareView(root) {
    const palette = ["#c8102e", "#0b5d63", "#1d4ed8", "#d97706"];
    const metrics = [
      { key: "debt_gdp", label: t("Kamu Borç Stoku", "Public Debt") }, { key: "fiscal_bal", label: t("Bütçe Dengesi", "Fiscal Balance") },
      { key: "gdp_growth", label: t("Reel GSYH Büyümesi", "Real GDP Growth") }, { key: "cpi", label: t("TÜFE Enflasyon", "CPI Inflation") },
      { key: "policy_rate", label: t("Politika Faizi", "Policy Rate") }, { key: "gdp_usd_b", label: t("Nominal GSYH", "Nominal GDP") },
      { key: "ca_gdp", label: t("Cari Denge", "Current Account") }, { key: "cli", label: t("Öncü Gösterge (CLI)", "Leading Indicator (CLI)") }
    ];

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">${t("ÇOKLU ÜLKE KIYASLAMA", "MULTI-COUNTRY COMPARATOR")}</div>
        <h1 class="editorial-h1">${t("4 G20 ekonomisini aynı grafikte yan yana kıyaslayın", "Compare up to 4 G20 economies side by side")}</h1>
        <p class="hero-lead">${t("Üstteki global birim çubuğunu kullanarak serileri % GSYH, Milyar USD, Kişi Başı veya 2020=100 Endeks bazında anında dönüştürebilirsiniz.", "Use the global unit bar above to switch between % GDP, USD Billions, Per Capita, or 2020=100 Index instantly.")}</p>
      </section>
      <section class="card" id="cmpCard">
        <div class="card-head">
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
            <select id="cmpMetricSel" class="ui-select">${metrics.map((m) => `<option value="${m.key}" ${m.key === state.compareMetric ? "selected" : ""}>${m.label}</option>`).join("")}</select>
            ${[0, 1, 2, 3].map((idx) => `<select class="ui-select cmp-country-sel" data-slot="${idx}" style="border-left:4px solid ${palette[idx]}">${idx >= 2 ? `<option value="">— ${t("Yok", "None")} —</option>` : ""}${DATA.countries.map((x) => `<option value="${x.code}" ${state.compareCodes[idx] === x.code ? "selected" : ""}>${x.flag} ${x.name[state.lang]}</option>`).join("")}</select>`).join("")}
          </div>
          <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
        </div>
        <div class="svg-host" id="cmpChartHost"></div><div class="chart-table-box" style="display:none"></div>
      </section>
      <section class="card"><div class="card-head"><h2 class="card-title">${t("Seçili Ülkeler Yan Yana 2026 Özeti", "Selected Economies 2026 Scorecard")}</h2></div><div class="table-wrap" id="cmpScoreTable"></div></section>
    `;

    const selected = state.compareCodes.filter(Boolean).map((code, i) => ({ c: getCountry(code), color: palette[i] }));
    const yrs = DATA.meta.years;
    const firstTrans = transformSeries(selected[0].c, state.compareMetric);
    const lineSeries = selected.map(({ c, color }) => ({ name: `${c.flag} ${c.name[state.lang]}`, color, values: transformSeries(c, state.compareMetric).values }));
    const cmpSvg = C.renderLineChart(document.getElementById("cmpChartHost"), { labels: yrs, series: lineSeries, unit: firstTrans.unit, dec: firstTrans.dec, lang: state.lang, height: 330, refLine: state.compareMetric === "cli" ? 100 : (state.compareMetric === "fiscal_bal" || state.compareMetric === "ca_gdp" ? 0 : null) });
    attachChartTools(document.getElementById("cmpCard"), () => cmpSvg, () => ({ headers: [t("Yıl", "Year"), ...lineSeries.map((s) => s.name)], rows: yrs.map((y, i) => [y, ...lineSeries.map((s) => s.values[i])]) }), `g20-kiyasla-${state.compareMetric}`);

    const scoreRows = [
      [t("Nominal GSYH (mr USD)", "Nominal GDP ($B)"), (c) => "$" + fmt(c.latest.gdp_usd_b, 0)],
      [t("Kişi Başı GSYH (USD)", "GDP per Capita (USD)"), (c) => "$" + fmt(gdpPerCapita(c), 0)],
      [t("Reel GSYH Büyümesi", "Real GDP Growth"), (c) => fmt(c.latest.gdp_growth, 1) + "%"],
      [t("TÜFE Enflasyon", "CPI Inflation"), (c) => fmt(c.latest.cpi, 1) + "%"],
      [t("Politika Faizi", "Policy Rate"), (c) => fmt(c.latest.policy_rate, 2) + "%"],
      [t("Reel Politika Faizi", "Real Policy Rate"), (c) => signedFmt(realRate(c), 1) + "%"],
      [t("10Y Tahvil / 10Y–2Y Spread", "10Y Yield / 10Y–2Y Spread"), (c) => `${fmt(c.latest.y10, 2)}% (${spreadBps(c) >= 0 ? "+" : ""}${spreadBps(c)} bp)`],
      [t("Bütçe Dengesi (% GSYH)", "Fiscal Balance (% GDP)"), (c) => signedFmt(c.latest.fiscal_bal, 1) + "%"],
      [t("Faiz Dışı Denge (% GSYH)", "Primary Balance (% GDP)"), (c) => signedFmt(c.latest.primary_bal, 1) + "%"],
      [t("Kamu Borcu (% GSYH)", "Public Debt (% GDP)"), (c) => fmt(c.latest.debt_gdp, 1) + "%"],
      [t("Faiz / Kamu Geliri", "Interest / Revenue"), (c) => fmt(c.latest.interest_rev, 1) + "%"],
      [t("OECD CLI / İmalat PMI", "OECD CLI / Mfg PMI"), (c) => `${fmt(c.latest.cli, 1)} / ${fmt(c.latest.pmi, 1)}`]
    ];
    document.getElementById("cmpScoreTable").innerHTML = `<table class="g20-table"><thead><tr><th>${t("Gösterge (2026)", "Indicator (2026)")}</th>${selected.map(({ c, color }) => `<th class="num" style="border-top:3px solid ${color}">${c.flag} ${c.name[state.lang]}</th>`).join("")}</tr></thead><tbody>${scoreRows.map(([lbl, fn]) => `<tr><td><strong>${lbl}</strong></td>${selected.map(({ c }) => `<td class="num">${fn(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

    document.getElementById("cmpMetricSel").addEventListener("change", (e) => { state.compareMetric = e.target.value; renderCompareView(root); });
    document.querySelectorAll(".cmp-country-sel").forEach((sel) => sel.addEventListener("change", () => { state.compareCodes[Number(sel.dataset.slot)] = sel.value; renderCompareView(root); }));
  }

  function initSimForCountry(code) {
    const c = getCountry(code);
    const rEst = +((c.latest.y10 * 0.65 + c.latest.policy_rate * 0.35)).toFixed(1);
    return { r: Math.min(45, Math.max(0.5, rEst)), g: c.latest.gdp_growth, pi: Math.min(35, c.latest.cpi), pb: c.latest.primary_bal };
  }

  function runDebtProjection(b0, r, g, pi, pb) {
    const gNom = ((1 + g / 100) * (1 + pi / 100) - 1) * 100;
    const path = [b0];
    let b = b0;
    for (let yr = 1; yr <= 5; yr++) {
      b = ((1 + r / 100) / (1 + gNom / 100)) * b - pb;
      path.push(+Math.max(0, b).toFixed(1));
    }
    const pbStar = +(((r / 100 - gNom / 100) / (1 + gNom / 100)) * b0).toFixed(2);
    return { path, gNom: +gNom.toFixed(1), rMinusG: +(r - gNom).toFixed(1), pbStar };
  }

  function renderSimulatorView(root) {
    const c = getCountry(state.simCountry);
    if (!state.sim) state.sim = initSimForCountry(c.code);
    const baseParams = initSimForCountry(c.code);
    const simYears = [2026, 2027, 2028, 2029, 2030, 2031];

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">${t("ETKİLEŞİMLİ BORÇ DİNAMİĞİ MOTORU", "INTERACTIVE DEBT DYNAMICS ENGINE")} ${infoBadge("r_minus_g", true)}</div>
        <h1 class="editorial-h1">${t(`${c.flag} ${c.name.tr} için 2026–2031 Borç/GSYH Simülatörü`, `${c.flag} 2026–2031 Debt/GDP Simulator for ${c.name.en}`)}</h1>
        <p class="hero-lead">${t("Efektif borçlanma faizi (r), reel büyüme (g), deflatör enflasyonu (π) ve faiz dışı dengeyi (pb) değiştirerek 5 yıllık kamu borç patikasını ve borcu sabitleyen faiz dışı dengeyi (pb*) anında hesaplayın.", "Adjust effective interest rate (r), real growth (g), inflation (π), and primary balance (pb) to project the 5-year debt trajectory and debt-stabilizing primary balance (pb*).")}</p>
      </section>
      <div class="grid-2">
        <section class="card">
          <div class="card-head">
            <div><h2 class="card-title">${t("Senaryo Parametreleri", "Scenario Parameters")}</h2><p class="card-sub">${t("Ülke seçin veya hazır makro stres senaryolarını uygulayın", "Pick any G20 country or apply a preset macro stress shock")}</p></div>
            <select id="simCountrySel" class="ui-select">${DATA.countries.map((x) => `<option value="${x.code}" ${x.code === c.code ? "selected" : ""}>${x.flag} ${x.name[state.lang]} (%${fmt(x.latest.debt_gdp, 1)})</option>`).join("")}</select>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">
            <button class="pill-btn teal" id="simPresetBase">${t("Baz Senaryo", "Baseline")}</button>
            <button class="pill-btn" id="simPresetShock">${t("Faiz Şoku (+200 bp)", "Rate Shock (+200 bp)")}</button>
            <button class="pill-btn" id="simPresetConsolidate">${t("Mali Disiplin (+2p pb)", "Fiscal Consolidation (+2pp)")}</button>
            <button class="pill-btn" id="simPresetStag">${t("Stagflasyon (−1,5p g, +2p π)", "Stagflation")}</button>
          </div>
          <div class="slider-row"><div class="slider-head"><span>${t("Efektif Nominal Borçlanma Faizi (r)", "Effective Nominal Interest Rate (r)")}</span><span class="slider-val" id="valR"></span></div><input type="range" id="slR" min="0.5" max="45" step="0.1" value="${state.sim.r}" /></div>
          <div class="slider-row"><div class="slider-head"><span>${t("Reel GSYH Büyümesi (g)", "Real GDP Growth (g)")}</span><span class="slider-val" id="valG"></span></div><input type="range" id="slG" min="-3" max="9" step="0.1" value="${state.sim.g}" /></div>
          <div class="slider-row"><div class="slider-head"><span>${t("GSYH Deflatörü / Enflasyon (π)", "GDP Deflator / Inflation (π)")}</span><span class="slider-val" id="valPi"></span></div><input type="range" id="slPi" min="0" max="35" step="0.2" value="${state.sim.pi}" /></div>
          <div class="slider-row"><div class="slider-head"><span>${t("Faiz Dışı Bütçe Dengesi (pb, % GSYH)", "Primary Fiscal Balance (pb, % GDP)")}</span><span class="slider-val" id="valPb"></span></div><input type="range" id="slPb" min="-10" max="6" step="0.1" value="${state.sim.pb}" /></div>
          <div class="editorial-note" style="margin-top:14px"><strong>${t("Metodoloji Sınırı:", "Methodological Note:")}</strong> ${t("Simülatör standart muhasebe kimliğiyle 1. tur dinamiklerini hesaplar; faiz artışının büyümeyi yavaşlatması veya kur şokunun döviz cinsi borcu yeniden değerlemesi gibi 2. tur etkiler sabit tutulmuştur.", "Computes first-round debt-dynamics accounting; second-round feedback loops (e.g., fiscal multipliers or FX revaluation) are held constant.")}</div>
        </section>
        <section class="card" id="simChartCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("2026–2031 Borç / GSYH Patikası", "2026–2031 Debt / GDP Path")} ${infoBadge("r_minus_g", true)}</h2><p class="card-sub">${t("Kırmızı: Simülasyon · Kesikli Petrol: Baz Senaryo", "Crimson: Simulated · Dashed Teal: Baseline")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="grid-3" style="margin-bottom:14px">
            <div class="lead-tile"><div class="lead-tile-top"><span>2031 ${t("Borç / GSYH", "Debt / GDP")}</span></div><div class="lead-tile-val" id="simOutEnd"></div><div class="lead-tile-foot" id="simOutDiff"></div></div>
            <div class="lead-tile"><div class="lead-tile-top"><span>r − g_nom</span></div><div class="lead-tile-val" id="simOutRG"></div><div class="lead-tile-foot" id="simOutGnom"></div></div>
            <div class="lead-tile"><div class="lead-tile-top"><span>${t("Sabitleyici pb*", "Stabilizing pb*")}</span></div><div class="lead-tile-val" id="simOutPbStar"></div><div class="lead-tile-foot" id="simOutPbCur"></div></div>
          </div>
          <div class="svg-host" id="simChartHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>
      </div>
    `;

    let latestSimSvg = null, latestSimRes = null;
    const baseRes = runDebtProjection(c.latest.debt_gdp, baseParams.r, baseParams.g, baseParams.pi, baseParams.pb);

    function updateSimOutputs() {
      const simRes = runDebtProjection(c.latest.debt_gdp, state.sim.r, state.sim.g, state.sim.pi, state.sim.pb);
      latestSimRes = simRes;
      const diff5y = +(simRes.path[5] - c.latest.debt_gdp).toFixed(1);
      document.getElementById("valR").textContent = `%${fmt(state.sim.r, 1)}`;
      document.getElementById("valG").textContent = `%${fmt(state.sim.g, 1)}`;
      document.getElementById("valPi").textContent = `%${fmt(state.sim.pi, 1)}`;
      document.getElementById("valPb").textContent = `${signedFmt(state.sim.pb, 1)}%`;
      const endEl = document.getElementById("simOutEnd");
      endEl.textContent = `%${fmt(simRes.path[5], 1)}`;
      endEl.style.color = diff5y > 0 ? "var(--red)" : "var(--green)";
      document.getElementById("simOutDiff").innerHTML = `${t("5 yıllık fark:", "5y delta:")} <strong>${signedFmt(diff5y, 1)} ${t("puan", "pp")}</strong>`;
      const rgEl = document.getElementById("simOutRG");
      rgEl.textContent = signedFmt(simRes.rMinusG, 1);
      rgEl.style.color = simRes.rMinusG > 0 ? "var(--red)" : "var(--green)";
      document.getElementById("simOutGnom").textContent = `${t("Nom. büyüme:", "Nom. growth:")} %${fmt(simRes.gNom, 1)}`;
      document.getElementById("simOutPbStar").textContent = `${signedFmt(simRes.pbStar, 2)}%`;
      document.getElementById("simOutPbCur").textContent = `${t("Mevcut pb:", "Current pb:")} ${signedFmt(state.sim.pb, 1)}%`;
      latestSimSvg = C.renderLineChart(document.getElementById("simChartHost"), {
        labels: simYears, series: [{ name: t("Simüle Patika", "Simulated Path"), color: "#c8102e", values: simRes.path }, { name: t("Baz Senaryo", "Baseline"), color: "#0b5d63", values: baseRes.path, dashed: true }],
        unit: t("% GSYH", "% GDP"), dec: 1, lang: state.lang, height: 270
      });
    }
    updateSimOutputs();

    attachChartTools(document.getElementById("simChartCard"), () => latestSimSvg, () => ({ headers: [t("Yıl", "Year"), t("Simüle Borç (%)", "Simulated (%)"), t("Baz Borç (%)", "Baseline (%)")], rows: simYears.map((y, i) => [y, latestSimRes.path[i], baseRes.path[i]]) }), `g20-borc-sim-${c.code.toLowerCase()}`);
    document.getElementById("simCountrySel").addEventListener("change", (e) => { state.simCountry = e.target.value; state.sim = initSimForCountry(state.simCountry); renderSimulatorView(root); });
    const bindSlider = (id, key) => document.getElementById(id).addEventListener("input", (e) => { state.sim[key] = parseFloat(e.target.value); updateSimOutputs(); });
    bindSlider("slR", "r"); bindSlider("slG", "g"); bindSlider("slPi", "pi"); bindSlider("slPb", "pb");
    const applyPreset = (obj) => { state.sim = { ...obj }; document.getElementById("slR").value = state.sim.r; document.getElementById("slG").value = state.sim.g; document.getElementById("slPi").value = state.sim.pi; document.getElementById("slPb").value = state.sim.pb; updateSimOutputs(); };
    document.getElementById("simPresetBase").addEventListener("click", () => applyPreset(baseParams));
    document.getElementById("simPresetShock").addEventListener("click", () => applyPreset({ ...baseParams, r: +(baseParams.r + 2.0).toFixed(1) }));
    document.getElementById("simPresetConsolidate").addEventListener("click", () => applyPreset({ ...baseParams, pb: +(baseParams.pb + 2.0).toFixed(1) }));
    document.getElementById("simPresetStag").addEventListener("click", () => applyPreset({ ...baseParams, g: +(baseParams.g - 1.5).toFixed(1), pi: +(baseParams.pi + 2.0).toFixed(1) }));
  }

  function renderMethodView(root) {
    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">${t("EPİSTEMİK ŞEFFAFLIK & AÇIK VERİ", "EPISTEMIC TRANSPARENCY & OPEN DATA")}</div>
        <h1 class="editorial-h1">${t("Veri Kaynakları, Hesaplama Yöntemi ve Güncelleme Mimarisi", "Data Sources, Methodology & Automated Refresh Pipeline")}</h1>
        <p class="hero-lead">${t("Bu platform sıfır sunucu gerektiren saf statik bir mimariyle çalışır; türetilen her gösterge (hesap) etiketiyle, her kavram (i) sözlüğüyle belgelenir.", "Built as a zero-server static web application where every derived metric carries a (calc) formula badge and every concept links to an (i) definition.")}</p>
      </section>
      <div class="grid-2">
        <section class="card">
          <h2 class="card-title" style="margin-bottom:12px">${t("Birincil Resmî Veri Kaynakları", "Primary Official Data Sources")}</h2>
          <ul style="padding-left:18px;margin:0;line-height:1.8;font-size:.9rem">${DATA.meta.sources.map((s) => `<li><strong>${s.id}:</strong> <a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></li>`).join("")}</ul>
          <div class="editorial-note" style="margin-top:14px"><strong>${t("Lisans ve Kapsam Şeffaflığı:", "Licensing & Perimeter Notes:")}</strong> ${t("S&P Global PMI ham serileri ücretli lisanslıdır; bu nedenle açık erişimli ulusal anketler (ABD ISM, Çin NBS, Suudi Arabistan petrol-dışı PMI) ve OECD CLI/BCI serileri birleştirilmiştir. AB satırında GSYH AB-27 toplamını, faiz/borç/CLI ise Euro Bölgesi referansını izler. Rusya için IMF/OECD raporlama kısıtları ulusal verilerle tamamlanmıştır.", "Raw S&P Global PMI feeds are proprietary; we combine open national surveys (US ISM, China NBS, Saudi non-oil PMI) with OECD CLI/BCI. EU nominal GDP reflects EU-27 while policy rate/debt/CLI follow the Euro Area convention.")}</div>
        </section>
        <section class="card">
          <h2 class="card-title" style="margin-bottom:12px">${t("Otomatik Veri Güncelleme (Python + GitHub Actions)", "Automated Data Refresh (Python + GitHub Actions)")}</h2>
          <p style="font-size:.88rem;color:var(--ink-2);margin-top:0">${t("Proje klasöründe bulunan sıfır bağımlılıklı scripts/fetch_g20_data.py betiği IMF DataMapper, Dünya Bankası ve BIS/DBnomics açık API'lerinden verileri çekip hem g20_data.json hem de g20_data.js dosyalarını otomatik yeniden üretir.", "The zero-dependency scripts/fetch_g20_data.py script fetches live series from IMF DataMapper, World Bank, and BIS/DBnomics APIs and regenerates both g20_data.json and g20_data.js.")}</p>
          <pre style="background:var(--surface-2);padding:12px;border-radius:8px;overflow:auto;font-size:.8rem;font-family:var(--mono)">python scripts/fetch_g20_data.py</pre>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="pill-btn teal" id="btnMethodLive">↻ ${t("Tarayıcıdan Canlı IMF/WB Çekmeyi Dene", "Try Live Browser IMF/WB Sync")}</button><button class="pill-btn" id="btnMethodJson">↓ ${t("g20_data.json İndir", "Download g20_data.json")}</button></div>
        </section>
      </div>
      <section class="card"><h2 class="card-title" style="margin-bottom:14px">${t("Gösterge ve Formül Sözlüğü", "Indicators & Formulas Glossary")}</h2><div class="grid-2">${Object.entries(DATA.glossary).map(([k, g]) => `<div style="padding:12px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"><div style="font-weight:700;margin-bottom:4px;color:var(--ink)">${state.lang === "tr" ? g.title_tr : g.title_en}</div><div style="font-size:.84rem;color:var(--ink-2)">${state.lang === "tr" ? g.body_tr : g.body_en}</div></div>`).join("")}</div></section>
    `;
    document.getElementById("btnMethodLive").addEventListener("click", tryLiveBrowserSync);
    document.getElementById("btnMethodJson").addEventListener("click", downloadFullJson);
  }

  async function tryLiveBrowserSync() {
    showToast(t("IMF DataMapper canlı API bağlantısı deneniyor...", "Connecting to IMF DataMapper live API..."));
    const imfMap = { USA: "USA", CHN: "CHN", EUN: "EURO", DEU: "DEU", JPN: "JPN", IND: "IND", GBR: "GBR", FRA: "FRA", ITA: "ITA", CAN: "CAN", BRA: "BRA", KOR: "KOR", MEX: "MEX", AUS: "AUS", RUS: "RUS", TUR: "TUR", IDN: "IDN", SAU: "SAU", ARG: "ARG", ZAF: "ZAF" };
    const codes = Object.values(imfMap).join("/");
    const indicators = [["GGXWDG_NGDP", "debt_gdp"], ["GGXCNL_NGDP", "fiscal_bal"], ["NGDP_RPCH", "gdp_growth"], ["PCPIPCH", "cpi"]];
    let updated = 0;
    try {
      for (const [imfId, localKey] of indicators) {
        const res = await fetch(`https://www.imf.org/external/datamapper/api/v1/${imfId}/${codes}`);
        if (!res.ok) continue;
        const json = await res.json();
        const vals = json?.values?.[imfId] || {};
        DATA.countries.forEach((c) => {
          const sMap = vals[imfMap[c.code]];
          if (!sMap) return;
          DATA.meta.years.forEach((yr, idx) => { if (typeof sMap[String(yr)] === "number") { c.series[localKey][idx] = +sMap[String(yr)].toFixed(2); updated++; } });
          if (typeof sMap["2026"] === "number") c.latest[localKey] = +sMap["2026"].toFixed(2);
        });
      }
      if (updated > 0) { showToast(t(`Canlı IMF senkronizasyonu tamam: ${updated} veri noktası güncellendi!`, `Live IMF sync done: ${updated} points updated!`)); renderApp(); }
      else showToast(t("API yanıt vermedi; gömülü güncel resmî veri kullanılıyor.", "API unreachable; using embedded latest official data."));
    } catch (_err) {
      showToast(t("Tarayıcı CORS/ağ kısıtı nedeniyle canlı çekim engellendi. GitHub Actions veya fetch_g20_data.py kullanın.", "Blocked by browser CORS/network. Use GitHub Actions or fetch_g20_data.py."));
    }
  }

  function downloadFullJson() {
    const blob = new Blob([JSON.stringify(DATA, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `g20_data_${DATA.meta.updated_at}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
    showToast(t("g20_data.json indirildi", "g20_data.json downloaded"));
  }
  function downloadMatrixCsv() {
    const headers = ["ISO3", "Country", "GDP_USD_B", "Growth_Pct", "CPI_Pct", "PolicyRate_Pct", "RealRate_Pct", "Yield10Y_Pct", "Spread10Y2Y_bps", "FiscalBal_PctGDP", "PrimaryBal_PctGDP", "PublicDebt_PctGDP", "CurrentAccount_PctGDP", "OECD_CLI", "CLI_Mom", "PMI"];
    const rows = DATA.countries.map((c) => [c.code, c.name[state.lang], c.latest.gdp_usd_b, c.latest.gdp_growth, c.latest.cpi, c.latest.policy_rate, realRate(c), c.latest.y10, spreadBps(c), c.latest.fiscal_bal, c.latest.primary_bal, c.latest.debt_gdp, c.latest.ca_gdp, c.latest.cli, c.latest.cli_mom, c.latest.pmi]);
    C.downloadCsv(headers, rows, `g20-matris-${DATA.meta.updated_at}`);
    showToast(t("G20 matrisi CSV olarak indirildi", "G20 matrix CSV downloaded"));
  }
  function copyCurrentLink() {
    if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).then(() => showToast(t("Bağlantı kopyalandı", "Link copied")));
    else showToast(window.location.href);
  }

  function openSearchModal() { const modal = document.getElementById("searchModal"); modal.classList.add("open"); const inp = document.getElementById("modalSearchInput"); inp.value = ""; renderModalResults(""); setTimeout(() => inp.focus(), 20); }
  function closeSearchModal() { document.getElementById("searchModal").classList.remove("open"); }
  function renderModalResults(q) {
    const box = document.getElementById("modalResults"), term = q.trim().toLowerCase(), items = [];
    DATA.countries.forEach((c) => {
      const hay = `${c.code} ${c.name.tr} ${c.name.en} ${c.centralBank.tr} ${c.centralBank.en} ${c.currency}`.toLowerCase();
      if (!term || hay.includes(term)) items.push({ title: `${c.flag} ${c.name[state.lang]} (${c.code})`, sub: `${c.centralBank[state.lang]} · ${t("Borç", "Debt")}: %${fmt(c.latest.debt_gdp, 1)} · CLI: ${fmt(c.latest.cli, 1)}`, go: () => navigate(`ulke/${c.code}`) });
    });
    [{ id: "genel", tr: "G20 Genel Bakış & Harita", en: "G20 Overview & Map" }, { id: "dongu", tr: "4 Kadranlı G20 Döngü Saati", en: "4-Quadrant G20 Cycle Clock" }, { id: "kiyasla", tr: "Çoklu Ülke Kıyaslama Aracı", en: "Multi-Country Comparator" }, { id: "simulator", tr: "r − g Borç Sürdürülebilirliği Simülatörü", en: "r − g Debt Simulator" }, { id: "yontem", tr: "Yöntem, Sözlük ve Açık Veri", en: "Methodology & Open Data" }].forEach((tl) => {
      if (!term || tl.tr.toLowerCase().includes(term) || tl.en.toLowerCase().includes(term)) items.push({ title: `↗ ${tl[state.lang]}`, sub: t("Araç / Sayfa", "Tool / View"), go: () => navigate(tl.id) });
    });
    box.innerHTML = items.slice(0, 12).map((it, i) => `<button type="button" class="modal-item" data-midx="${i}"><div><div style="font-weight:600">${it.title}</div><div class="modal-item-sub">${it.sub}</div></div><span style="color:var(--muted);font-size:.8rem">↵</span></button>`).join("") || `<div style="padding:14px;color:var(--muted);font-size:.86rem">${t("Sonuç bulunamadı", "No results")}</div>`;
    box.querySelectorAll("[data-midx]").forEach((b) => b.addEventListener("click", () => { closeSearchModal(); items[Number(b.dataset.midx)].go(); }));
  }

  function parseHash() {
    const raw = (window.location.hash || "#genel").replace(/^#\/?/, "");
    const [v, arg] = raw.split("/");
    if (v === "ulke") { state.view = "ulke"; if (arg && DATA.countries.some((c) => c.code === arg.toUpperCase())) state.country = arg.toUpperCase(); }
    else if (["genel", "dongu", "kiyasla", "simulator", "yontem"].includes(v)) state.view = v;
    else state.view = "genel";
  }
  function navigate(hash) { window.location.hash = "#" + hash; }

  function renderChrome() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.lang = state.lang;
    const navMap = { genel: t("Genel Bakış", "Overview"), ulke: t("Ülke Karnesi", "Country Card"), dongu: t("Döngü Saati", "Cycle Clock"), kiyasla: t("Ülke Kıyasla", "Compare"), simulator: t("Borç Simülatörü", "Debt Simulator"), yontem: t("Yöntem & Veri", "Method & Data") };
    document.querySelectorAll(".nav-btn[data-view]").forEach((b) => { b.textContent = navMap[b.dataset.view]; b.classList.toggle("active", state.view === b.dataset.view); });
    document.getElementById("brandTitle").textContent = t("G20 Kamu Hesabı", "G20 Fiscal & Macro");
    document.getElementById("brandSub").textContent = t("MAKRO & ÖNCÜ GÖSTERGELER", "MACRO & LEADING INDICATORS");
    document.getElementById("btnLang").textContent = state.lang === "tr" ? "EN" : "TR";
    document.getElementById("btnTheme").textContent = state.theme === "dark" ? "☀" : "☾";
    document.getElementById("btnLiveSync").textContent = "↻ " + t("Canlı Veri", "Live Sync");

    const ribbon = document.getElementById("countryRibbon");
    ribbon.innerHTML = `<span class="ribbon-label">${t("G20 ÜLKELERİ:", "G20 MEMBERS:")}</span>` + DATA.countries.map((c) => `<button class="country-chip ${state.view === "ulke" && state.country === c.code ? "active" : ""}" data-cc="${c.code}">${c.flag} ${c.name[state.lang]}</button>`).join("");
    ribbon.querySelectorAll("[data-cc]").forEach((b) => b.addEventListener("click", () => navigate(`ulke/${b.dataset.cc}`)));

    const unitLabels = { pct_gdp: t("% GSYH", "% GDP"), usd_b: t("Milyar USD", "USD Billions"), per_capita: t("Kişi Başı USD", "USD / Capita"), index_100: t("Endeks (2020=100)", "Index (2020=100)") };
    const unitHints = { pct_gdp: t("Uluslararası kıyaslamalar için standart GSYH oranı", "Standard % of GDP for cross-country comparability"), usd_b: t("Nominal cari ABD doları tutarları (milyar USD)", "Nominal current US dollar amounts (billions)"), per_capita: t("Nüfus başına düşen yıllık USD tutarı", "Annual USD amount per inhabitant"), index_100: t("2020 = 100 tabanlı kümülatif değişim (dengelerde puan farkı)", "2020 = 100 cumulative change (pp delta for balances)") };
    document.getElementById("unitBarLabel").textContent = t("GRAFİK BİRİMİ", "CHART UNIT");
    document.getElementById("unitHint").textContent = unitHints[state.unit];
    document.querySelectorAll("#unitSeg button").forEach((b) => { b.textContent = unitLabels[b.dataset.unit]; b.classList.toggle("active", state.unit === b.dataset.unit); });

    const ann = document.getElementById("announceBar");
    ann.style.display = state.announceClosed ? "none" : "block";
    document.getElementById("announceText").innerHTML = t(`<strong>${DATA.meta.updated_label_tr}:</strong> IMF WEO Ekim 2026 + BIS/OECD Aralık 2026 Öncü Göstergeleri yüklendi.`, `<strong>${DATA.meta.updated_label_en}:</strong> IMF WEO Oct 2026 + BIS/OECD Dec 2026 Leading Indicators loaded.`);
    document.getElementById("announceCta").textContent = t("Döngü saatini aç →", "Open cycle clock →");
  }

  function renderApp() {
    closePopover();
    renderChrome();
    const root = document.getElementById("appRoot");
    if (state.view === "genel") renderOverview(root);
    else if (state.view === "ulke") renderCountryCard(root);
    else if (state.view === "dongu") renderCycleView(root);
    else if (state.view === "kiyasla") renderCompareView(root);
    else if (state.view === "simulator") renderSimulatorView(root);
    else if (state.view === "yontem") renderMethodView(root);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function init() {
    parseHash();
    document.querySelectorAll(".nav-btn[data-view]").forEach((b) => b.addEventListener("click", () => { const v = b.dataset.view; navigate(v === "ulke" ? `ulke/${state.country}` : v); }));
    document.querySelectorAll("#unitSeg button").forEach((b) => b.addEventListener("click", () => { state.unit = b.dataset.unit; localStorage.setItem("g20_unit", state.unit); renderApp(); }));
    document.getElementById("btnLang").addEventListener("click", () => { state.lang = state.lang === "tr" ? "en" : "tr"; localStorage.setItem("g20_lang", state.lang); renderApp(); });
    document.getElementById("btnTheme").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; localStorage.setItem("g20_theme", state.theme); renderApp(); });
    document.getElementById("btnLiveSync").addEventListener("click", tryLiveBrowserSync);
    document.getElementById("btnOpenSearch").addEventListener("click", openSearchModal);
    document.getElementById("announceClose").addEventListener("click", () => { state.announceClosed = true; renderChrome(); });
    document.getElementById("announceCta").addEventListener("click", (e) => { e.preventDefault(); navigate("dongu"); });
    document.addEventListener("click", (e) => { const btn = e.target.closest("[data-info]"); if (btn) { e.stopPropagation(); openPopover(btn); return; } if (!e.target.closest("#popover")) closePopover(); });
    document.getElementById("popoverClose").addEventListener("click", closePopover);
    document.getElementById("searchModal").addEventListener("click", (e) => { if (e.target.id === "searchModal") closeSearchModal(); });
    document.getElementById("modalSearchInput").addEventListener("input", (e) => renderModalResults(e.target.value));
    document.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearchModal(); } else if (e.key === "Escape") { closeSearchModal(); closePopover(); } });
    window.addEventListener("hashchange", () => { parseHash(); renderApp(); });
    renderApp();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
