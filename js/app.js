/* =========================================================================
   G20 Kamu Hesabı — Institutional G20 Fiscal, Actuals & Macro Observatory
   Views: Genel Bakış · Bütçe & Gerçekleşme · Ülke Karnesi · Döngü Saati ·
          Ülke Kıyasla · Yöntem & Veri (Zero external dependencies)
   ========================================================================= */
(function () {
  "use strict";

  const DATA = window.G20_DATA;
  const C = window.G20Charts;

  const state = {
    view: "genel",
    country: "TUR",
    lang: localStorage.getItem("g20_lang") || "tr",
    theme: localStorage.getItem("g20_theme") || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
    unit: localStorage.getItem("g20_unit") || "pct_gdp",
    mapMetric: "debt_gdp",
    tableGroup: "ALL",
    tableQuery: "",
    sortKey: "gdp_usd_b",
    sortDir: "desc",
    actualFilter: "ALL",
    actualSortKey: "dev26",
    actualSortDir: "asc",
    devYear: "2026",
    compareCodes: ["TUR", "BRA", "ITA", "USA"],
    compareMetric: "fiscal_bal"
  };

  /* ---------- Utilities ---------- */
  const t = (tr, en) => (state.lang === "tr" ? tr : en);
  const fmt = (n, d = 1) => C.fmt(n, d, state.lang);
  const signedFmt = (n, d = 1) => C.signedFmt(n, d, state.lang);
  const flag = (code, size = 18) => (window.flagSvg ? window.flagSvg(code, size) : code);
  const getCountry = (code) => DATA.countries.find((c) => c.code === code) || DATA.countries[0];

  const realRate = (c) => +(c.latest.policy_rate - c.latest.cpi).toFixed(2);
  const spreadBps = (c) => Math.round((c.latest.y10 - c.latest.y2) * 100);
  const gdpPerCapita = (c) => Math.round((c.latest.gdp_usd_b * 1000) / c.pop_m);
  const nominalGrowth = (c) => +((((1 + c.latest.gdp_growth / 100) * (1 + c.latest.cpi / 100) - 1) * 100)).toFixed(1);
  const rMinusG = (c) => +(c.latest.y10 - nominalGrowth(c)).toFixed(1);

  function cyclePhase(c) {
    const cli = c.latest.cli, mom = c.latest.cli_mom;
    if (cli >= 100 && mom >= 0) return { key: "exp", cls: "st-exp", tr: "Genişleme", en: "Expansion" };
    if (cli < 100 && mom >= 0) return { key: "rec", cls: "st-rec", tr: "Toparlanma", en: "Recovery" };
    if (cli >= 100 && mom < 0) return { key: "slo", cls: "st-slo", tr: "Yavaşlama", en: "Slowdown" };
    return { key: "con", cls: "st-con", tr: "Daralma / Soğuma", en: "Contraction" };
  }

  function leadingScore(c) {
    const cliNorm = Math.max(-1, Math.min(1, (c.latest.cli - 100) / 1.8));
    const pmiNorm = Math.max(-1, Math.min(1, (c.latest.pmi - 50) / 6));
    const spNorm = Math.max(-1, Math.min(1, spreadBps(c) / 150));
    return Math.round((cliNorm * 0.45 + pmiNorm * 0.35 + spNorm * 0.2) * 100);
  }

  function ratingClass(score) {
    if (!score) return "rt-nr";
    if (score >= 19) return "rt-aaa";
    if (score >= 12) return "rt-ig";
    if (score >= 8) return "rt-bb";
    return "rt-hy";
  }

  function infoBadge(key, isCalc = false) {
    const calcHtml = isCalc ? `<span class="calc-tag">${t("hesap", "calc")}</span>` : "";
    return `<button type="button" class="info-btn" data-info="${key}" aria-label="${t("Bilgi", "Info")}">i</button>${calcHtml}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._tm);
    showToast._tm = setTimeout(() => el.classList.remove("show"), 2700);
  }

  /* ---------- Popover ---------- */
  function openPopover(btn) {
    const key = btn.dataset.info;
    const item = DATA.glossary[key];
    if (!item) return;
    const pop = document.getElementById("popover");
    document.getElementById("popoverTitle").textContent = state.lang === "tr" ? item.title_tr : item.title_en;
    document.getElementById("popoverBody").textContent = state.lang === "tr" ? item.body_tr : item.body_en;
    pop.classList.add("open");
    const r = btn.getBoundingClientRect();
    const pr = pop.getBoundingClientRect();
    let left = r.left + r.width / 2 - pr.width / 2;
    let top = r.bottom + 8;
    if (left < 12) left = 12;
    if (left + pr.width > window.innerWidth - 12) left = window.innerWidth - pr.width - 12;
    if (top + pr.height > window.innerHeight - 12) top = Math.max(12, r.top - pr.height - 8);
    pop.style.left = left + "px";
    pop.style.top = top + "px";
  }
  function closePopover() {
    document.getElementById("popover").classList.remove("open");
  }

  /* ---------- Series Unit Transformer ---------- */
  const RATIO_KEYS = new Set(["debt_gdp", "fiscal_bal", "primary_bal", "rev_gdp", "exp_gdp", "interest_gdp", "ca_gdp"]);

  function transformSeries(c, key) {
    const raw = c.series[key];
    const gdp = c.series.gdp_usd_b;
    if (!raw) return { values: [], unit: "%", dec: 1 };

    if (key === "gdp_usd_b") {
      if (state.unit === "per_capita") return { values: raw.map((v) => Math.round((v * 1000) / c.pop_m)), unit: "USD", dec: 0 };
      if (state.unit === "index_100") return { values: raw.map((v) => +((v / raw[0]) * 100).toFixed(1)), unit: "2019=100", dec: 1 };
      return { values: raw, unit: t("mr USD", "$B"), dec: 0 };
    }
    if (RATIO_KEYS.has(key)) {
      if (state.unit === "usd_b") return { values: raw.map((v, i) => +((v / 100) * gdp[i]).toFixed(1)), unit: t("mr USD", "$B"), dec: 0 };
      if (state.unit === "per_capita") return { values: raw.map((v, i) => Math.round(((v / 100) * gdp[i] * 1000) / c.pop_m)), unit: "USD/kişi", dec: 0 };
      if (state.unit === "index_100") {
        if (key === "fiscal_bal" || key === "primary_bal" || key === "ca_gdp") {
          return { values: raw.map((v) => +(v - raw[0]).toFixed(1)), unit: t("puan (vs 2019)", "pp (vs 2019)"), dec: 1 };
        }
        return { values: raw.map((v) => +((v / Math.max(0.1, raw[0])) * 100).toFixed(1)), unit: "2019=100", dec: 1 };
      }
      return { values: raw, unit: t("% GSYH", "% GDP"), dec: 1 };
    }
    return { values: raw, unit: key === "cli" ? "CLI" : "%", dec: 1 };
  }

  function renderUnitBarHtml() {
    const units = [
      ["pct_gdp", t("% GSYH", "% GDP")],
      ["usd_b", t("Milyar USD", "USD Billions")],
      ["per_capita", t("Kişi Başı USD", "USD / Capita")],
      ["index_100", t("Endeks (2019=100)", "Index (2019=100)")]
    ];
    return `
      <div class="context-bar">
        <div class="context-bar-left">
          <span class="context-label">${t("GRAFİK BİRİMİ", "CHART UNIT")}</span>
          <div class="segmented" id="inlineUnitSeg">
            ${units.map(([k, lbl]) => `<button type="button" class="seg-btn ${state.unit === k ? "active" : ""}" data-unit="${k}">${lbl}</button>`).join("")}
          </div>
        </div>
        <div class="chart-legend-bar" style="margin:0">
          <span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ${t("2019–2025 Kesin Gerçekleşme", "2019–2025 Actual Outturn")}</span>
          <span class="lg-item"><span class="lg-hatch"></span> ${t("2026T (YTD/Tahmin) & 2027B (Bütçe)", "2026T (YTD/Est.) & 2027B (Budget)")}</span>
        </div>
      </div>
    `;
  }

  function bindInlineUnitBar(root) {
    root.querySelectorAll("#inlineUnitSeg button[data-unit]").forEach((b) => {
      b.addEventListener("click", () => {
        state.unit = b.dataset.unit;
        localStorage.setItem("g20_unit", state.unit);
        renderApp();
      });
    });
  }

  /* ---------- Chart Card Action Bar (Table / CSV / PNG) ---------- */
  function attachChartTools(cardEl, getSvg, getTableData, filePrefix, pngMeta = {}) {
    if (!cardEl) return;
    const tblBox = cardEl.querySelector(".chart-table-box");
    const btnTbl = cardEl.querySelector("[data-act='table']");
    const btnCsv = cardEl.querySelector("[data-act='csv']");
    const btnPng = cardEl.querySelector("[data-act='png']");

    if (btnTbl && tblBox) {
      btnTbl.addEventListener("click", () => {
        const open = tblBox.style.display === "block";
        if (open) { tblBox.style.display = "none"; return; }
        const { headers, rows } = getTableData();
        tblBox.innerHTML = `<table class="g20-table"><thead><tr>${headers.map((h, i) => `<th class="${i > 0 ? "num" : ""}">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((cell, i) => `<td class="${i > 0 ? "num" : ""}">${typeof cell === "number" ? fmt(cell, 1) : cell}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
        tblBox.style.display = "block";
      });
    }
    if (btnCsv) {
      btnCsv.addEventListener("click", () => {
        const { headers, rows } = getTableData();
        C.downloadCsv(headers, rows, filePrefix);
        showToast(t("CSV indirildi", "CSV downloaded"));
      });
    }
    if (btnPng) {
      btnPng.addEventListener("click", () => {
        C.exportSvgToPng(getSvg(), filePrefix, pngMeta);
        showToast(t("Yüksek çözünürlüklü PNG oluşturuldu", "High-res PNG generated"));
      });
    }
  }

  /* =========================================================================
     VIEW 1: GENEL BAKIŞ (EXECUTIVE OVERVIEW + REAL WORLD MAP + MATRIX)
     ========================================================================= */
  function renderOverview(root) {
    const nonEu = DATA.countries.filter((c) => c.code !== "EUN");
    const totalGdpT = nonEu.reduce((s, c) => s + c.latest.gdp_usd_b, 0) / 1000;
    const avgDebt = DATA.countries.reduce((s, c) => s + c.latest.debt_gdp, 0) / DATA.countries.length;
    const avgFisc25 = DATA.countries.reduce((s, c) => s + c.fiscal_actuals.y2025_act.bal, 0) / DATA.countries.length;
    const avgFisc26 = DATA.countries.reduce((s, c) => s + c.latest.fiscal_bal, 0) / DATA.countries.length;
    const slippedCount = DATA.countries.filter((c) => c.fiscal_actuals.y2026_dev_pp < -0.1).length;
    const beatCount = DATA.countries.filter((c) => c.fiscal_actuals.y2026_dev_pp > 0.05).length;
    const avgIntRev = DATA.countries.reduce((s, c) => s + c.latest.interest_rev, 0) / DATA.countries.length;
    const tur = getCountry("TUR");

    const PAL_BAD_HIGH = ["#0f766e", "#2d8c7f", "#d97706", "#dc4c3e", "#b80f2a"];
    const PAL_GOOD_HIGH = ["#b80f2a", "#dc4c3e", "#d97706", "#2d8c7f", "#0f766e"];

    const mapMetrics = {
      debt_gdp: {
        label: t("Kamu Borcu / GSYH (%)", "Public Debt / GDP (%)"),
        get: (c) => c.latest.debt_gdp, domain: [20, 150], stops: PAL_BAD_HIGH,
        fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`,
        lowLbl: t("Düşük (<%45)", "Low (<45%)"), highLbl: t("Yüksek (>%110)", "High (>110%)")
      },
      fiscal_bal: {
        label: t("Bütçe Dengesi 2026T (% GSYH)", "Fiscal Balance 2026E (% GDP)"),
        get: (c) => c.latest.fiscal_bal, domain: [-8.5, 0.5], stops: PAL_GOOD_HIGH,
        fmt: (v) => `${signedFmt(v, 1)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`,
        lowLbl: t("Geniş Açık (<−%6)", "Wide Deficit"), highLbl: t("Dengeli / Fazla", "Balanced / Surplus")
      },
      budget_dev: {
        label: t("2026 Bütçe Sapması (Gerç. − Hedef, puan)", "2026 Budget Deviation (Actual − Plan, pp)"),
        get: (c) => c.fiscal_actuals.y2026_dev_pp, domain: [-1.8, 0.9], stops: PAL_GOOD_HIGH,
        fmt: (v) => `${signedFmt(v, 2)} p`, shortFmt: (v) => `${signedFmt(v, 1)}p`,
        lowLbl: t("Hedef Aşımı (Sapma)", "Fiscal Slippage"), highLbl: t("Hedeften İyi", "Beat Budget")
      },
      interest_rev: {
        label: t("Faiz Gideri / Kamu Geliri (%)", "Debt Interest / Revenue (%)"),
        get: (c) => c.latest.interest_rev, domain: [2, 24], stops: PAL_BAD_HIGH,
        fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`,
        lowLbl: t("Düşük (<%6)", "Low (<6%)"), highLbl: t("Ağır Baskı (>%18)", "Heavy (>18%)")
      },
      real_rate: {
        label: t("Ex-Post Reel Politika Faizi (%)", "Ex-Post Real Policy Rate (%)"),
        get: (c) => realRate(c), domain: [-3, 10], stops: PAL_GOOD_HIGH,
        fmt: (v) => `${signedFmt(v, 1)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`,
        lowLbl: t("Gevşek (<%0)", "Loose"), highLbl: t("Çok Sıkı (>%6)", "Very Tight")
      },
      cpi: {
        label: t("Manşet TÜFE Enflasyonu (%)", "Headline CPI Inflation (%)"),
        get: (c) => c.latest.cpi, domain: [1.5, 10], stops: PAL_BAD_HIGH,
        fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${fmt(v, 1)}`,
        lowLbl: t("Hedefe Yakın", "Near Target"), highLbl: t("Yüksek (>%6)", "High (>6%)")
      },
      gdp_growth: {
        label: t("Reel GSYH Büyümesi (%)", "Real GDP Growth (%)"),
        get: (c) => c.latest.gdp_growth, domain: [0.5, 5.5], stops: PAL_GOOD_HIGH,
        fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${fmt(v, 1)}`,
        lowLbl: t("Durgun (<%1,2)", "Sluggish"), highLbl: t("Hızlı (>%4)", "Rapid")
      },
      cli: {
        label: t("OECD Öncü Gösterge (CLI)", "OECD Leading Indicator (CLI)"),
        get: (c) => c.latest.cli, domain: [98.8, 101.4], stops: PAL_GOOD_HIGH,
        fmt: (v) => fmt(v, 1), shortFmt: (v) => fmt(v, 1),
        lowLbl: t("Trend Altı (<99,5)", "Below Trend"), highLbl: t("Genişleme (>100,5)", "Expanding")
      }
    };

    const mCfg = mapMetrics[state.mapMetric] || mapMetrics.debt_gdp;

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">
          <span>${t("G20 KAMU MALİYESİ & MAKRO GÖZLEMEVİ", "G20 PUBLIC FINANCE & MACRO OBSERVATORY")}</span>
          <span>·</span>
          <span>${t("2019–2025 KESİN GERÇEKLEŞME + 2026 YTD HAZİNE VERİLERİ", "2019–2025 ACTUAL OUTTURNS + 2026 YTD TREASURY TRACKING")}</span>
        </div>
        <h1 class="editorial-h1">${t(`G20'de 2026 bütçe hedefini ${slippedCount} ekonomi aştı; ortalama kamu borcu %${fmt(avgDebt, 1)}, toplam GSYH $${fmt(totalGdpT, 1)} trilyon`, `${slippedCount} G20 economies overshot their 2026 budget targets; average debt hits ${fmt(avgDebt, 1)}% of GDP on $${fmt(totalGdpT, 1)}T output`)}</h1>
        <p class="hero-lead">${t("19 egemen G20 ülkesi ve Avrupa Birliği'nin yalnız bütçe planları değil, ulusal hazineler ve Eurostat/IMF tarafından yayımlanan kesinleşen bütçe gerçekleşmeleri, yıl içi (YTD) mali performansları, ülke kredi notları ve öncü döngü göstergeleri tek platformda.", "Comparing not only official budget plans but actual Treasury/Eurostat/IMF fiscal realizations, 2026 YTD execution pace, sovereign credit ratings, and leading business-cycle indicators across all 20 G20 members.")}</p>
        <div class="meta-actions">
          <span>${t("Son güncelleme", "Last updated")}: <strong>${t(DATA.meta.updated_label_tr, DATA.meta.updated_label_en)}</strong></span>
          <span>·</span>
          <button class="pill-btn red" id="btnGoActuals">${t("Bütçe vs Gerçekleşme Analizi →", "Budget vs Actual Analysis →")}</button>
          <button class="pill-btn teal" id="btnDlAllCsv">↓ ${t("Tam Matris (CSV)", "Full Matrix (CSV)")}</button>
          <button class="pill-btn" id="btnDlJson">↓ JSON</button>
          <button class="pill-btn" onclick="window.print()">↓ ${t("Yazdır (PDF)", "Print (PDF)")}</button>
          <button class="pill-btn" id="btnCopyLink">${t("Linki kopyala", "Copy link")}</button>
        </div>
      </section>

      <div class="grid-4">
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("19 Ülke Toplam GSYH", "19-Nation Nominal GDP")}</span></div>
          <div class="lead-tile-val">$${fmt(totalGdpT, 1)} ${t("tr", "T")}</div>
          <div class="lead-tile-foot">${t("AB-27 çift sayımı hariç (AB tek başına $22,8 tr)", "Excl. EU double-counting (EU-27 alone: $22.8T)")}</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("G20 Ort. Bütçe Dengesi", "G20 Avg. Fiscal Balance")} ${infoBadge("budget_dev")}</span></div>
          <div class="lead-tile-val" style="color:var(--red)">${signedFmt(avgFisc26, 1)}%</div>
          <div class="lead-tile-foot">${t("2025 Kesin:", "2025 Actual:")} <strong>${signedFmt(avgFisc25, 1)}%</strong> · ${t("Tek fazla: Arjantin (+%0,4)", "Sole surplus: Argentina (+0.4%)")}</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("2026 Bütçe Hedefi vs Gerç.", "2026 Budget Execution")} ${infoBadge("ytd_exec")}</span></div>
          <div class="lead-tile-val">${slippedCount} <span style="font-size:.9rem;font-weight:700;color:var(--red)">${t("Sapma", "Slipped")}</span> <span style="font-size:.9rem;color:var(--muted)">/ ${beatCount} ${t("İyi", "Beat")}</span></div>
          <div class="lead-tile-foot">${t("En büyük sapma: S. Arabistan (−2,5p), Rusya (−1,2p), ABD (−1,1p)", "Largest misses: Saudi (−2.5pp), Russia (−1.2pp), US (−1.1pp)")}</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("Ort. Borç & Faiz Yükü", "Avg. Debt & Interest")} ${infoBadge("interest_rev")}</span></div>
          <div class="lead-tile-val">%${fmt(avgDebt, 1)}</div>
          <div class="lead-tile-foot">${t("Ort. Faiz / Gelir:", "Avg. Interest / Rev:")} <strong>%${fmt(avgIntRev, 1)}</strong> · ${t("Zirve: Hindistan (%26,2)", "Peak: India (26.2%)")}</div>
        </div>
      </div>

      <!-- Natural Earth Choropleth World Map + Europe Zoom Inset -->
      <section class="card" id="mapCard">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("G20 Vektör Dünya Haritası & Avrupa Yakınlaştırması", "G20 Vector World Map & Europe Zoom Inset")} ${infoBadge("debt_gdp")}</h2>
            <p class="card-sub">${t("Doğrudan ülke sınırlarıyla renklendirilmiş koroplet harita. Detaylı bütçe gerçekleşmesi ve karne için herhangi bir ülkeye tıklayın.", "True Natural Earth choropleth borders with a dedicated collision-free Europe inset. Click any economy to open its fiscal dossier.")}</p>
          </div>
          <div class="card-tools"><button class="pill-btn" data-act="png">↓ PNG</button></div>
        </div>
        <div class="segmented" style="margin-bottom:12px" id="mapMetricBar">
          ${Object.entries(mapMetrics).map(([k, m]) => `<button type="button" class="seg-btn ${state.mapMetric === k ? "active" : ""}" data-mkey="${k}">${m.label.replace(/ \(.*\)$/, "")}</button>`).join("")}
        </div>
        <div class="map-layout">
          <div class="map-main-wrap"><div class="svg-host" id="g20MapHost"></div></div>
          <div class="map-inset-wrap">
            <div>
              <div class="map-inset-title">
                <span>${t("Avrupa & Türkiye Yakınlaştırma", "Europe & Türkiye Inset")}</span>
                <span style="color:var(--red)">6 ${t("Üye", "Members")}</span>
              </div>
              <div class="svg-host" id="g20EuropeHost"></div>
            </div>
            <div class="europe-quick-list">
              ${["DEU", "FRA", "ITA", "GBR", "TUR", "EUN"].map((code) => {
                const cc = getCountry(code);
                return `<button type="button" class="eu-mini-btn" data-jump="${code}"><span>${flag(code, 15)} ${code}</span><span class="num">${mCfg.shortFmt(mCfg.get(cc))}</span></button>`;
              }).join("")}
            </div>
          </div>
        </div>
        <div class="map-legend-bar">
          <div class="legend-scale">
            <span>${mCfg.lowLbl}</span>
            ${mCfg.stops.map((col) => `<span class="legend-swatch" style="background:${col}"></span>`).join("")}
            <span>${mCfg.highLbl}</span>
          </div>
          <span>${t("Kaynak: IMF WEO & Fiscal Monitor (Eki 2026), Ulusal Hazineler (Ara 2026), Eurostat, OECD, BIS.", "Source: IMF WEO & Fiscal Monitor (Oct 2026), National Treasuries (Dec 2026), Eurostat, OECD, BIS.")}</span>
        </div>
      </section>

      <!-- Sister-Site Türkiye <-> G20 Bridge Banner -->
      <section class="bridge-card">
        <div>
          <h3 class="bridge-title">${flag("TUR", 20)} ${t("Türkiye G20 Kıyaslama Özeti — Kamu Hesabı ile %100 Senkron", "Türkiye G20 Benchmark — 100% Synced with Kamu Hesabı")}</h3>
          <p class="bridge-desc">${t(`AB tanımlı kamu borcu %${fmt(tur.latest.debt_gdp, 1)} (G20'nin en düşük 2.'si) · Ocak–Ekim 2026 harcaması 15,73 tr TL (%82,9 kullanım), gelir 13,41 tr TL, bütçe açığı −2,32 tr TL · Faiz/Vergi %${fmt(tur.latest.interest_rev, 1)} · TCMB 10 Ara PPK %${fmt(tur.latest.policy_rate, 1)} · Brüt rezerv $${fmt(tur.latest.reserves_b, 1)} mr.`, `EU-defined debt ${fmt(tur.latest.debt_gdp, 1)}% of GDP (2nd lowest in G20) · Jan–Oct 2026 outlays TRY 15.73T (82.9% of budget), revenue TRY 13.41T · Interest/Tax ${fmt(tur.latest.interest_rev, 1)}% · CBRT Dec 10 rate ${fmt(tur.latest.policy_rate, 1)}% · Gross reserves $${fmt(tur.latest.reserves_b, 1)}B.`)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="pill-btn red" data-jump="TUR">${t("Türkiye G20 Karnesi →", "Türkiye G20 Dossier →")}</button>
          <a href="${DATA.meta.kamu_hesabi_url}" target="_blank" rel="noopener" class="pill-btn teal">${t("Kamu Hesabı (64 Sayfa) ↗", "Kamu Hesabı (64 Pages) ↗")}</a>
        </div>
      </section>

      <!-- Master G20 Matrix -->
      <section class="card" id="matrixCard">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("G20 Maliye, Gerçekleşme, Risk ve Makro Matrisi", "G20 Fiscal, Realization, Risk & Macro Matrix")}</h2>
            <p class="card-sub">${t("Sütun başlıklarına tıklayarak sıralayın; detaylı hazine gerçekleşmesi ve 9 yıllık seri için herhangi bir ülkeye tıklayın.", "Click any header to sort; click any row to inspect full Treasury actuals and 9-year fiscal charts.")}</p>
          </div>
          <div class="card-tools">
            <input type="text" id="heroSearchInput" class="search-input" style="max-width:240px;padding:6px 10px;font-size:.79rem" value="${state.tableQuery}" placeholder="${t("Ülke, banka, kredi notu ara...", "Filter country, bank, rating...")}" />
            <div class="segmented" id="groupFilterBar">
              ${[["ALL", t("Tümü", "All")], ["G7", "G7"], ["EM", "EM"], ["Europe", t("Avrupa", "Europe")], ["Asia-Pacific", t("Asya-Pas.", "Asia-Pac")], ["Americas", t("Amerika", "Americas")]].map(([k, lbl]) => `<button type="button" class="seg-btn ${state.tableGroup === k ? "active" : ""}" data-grp="${k}">${lbl}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="table-wrap" id="matrixTableWrap"></div>
      </section>

      <!-- 2-Column Analytical Rankings -->
      <div class="grid-2">
        <section class="card" id="rankDebtCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Kamu Borç Stoku Sıralaması (% GSYH)", "General Government Gross Debt (% GDP)")} ${infoBadge("debt_gdp")}</h2><p class="card-sub">${t("2026 genel devlet brüt borcu — IMF WEO & Ulusal Hazineler", "2026 general government gross debt — IMF WEO & National Treasuries")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="rankDebtHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="rankIntCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Faiz Gideri / Kamu Geliri Sıralaması (%)", "Debt Interest / Revenue Burden (%)")} ${infoBadge("interest_rev")}</h2><p class="card-sub">${t("Toplanan her 100 birim gelirin faize giden payı (Türkiye: vergi geliri payı)", "Share of public revenue absorbed by debt interest (Türkiye: tax share)")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="rankIntHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>
      </div>
    `;

    const mapSvg = C.renderG20Map(
      document.getElementById("g20MapHost"),
      document.getElementById("g20EuropeHost"),
      DATA.countries, mCfg, state.lang, (code) => navigate(`ulke/${code}`)
    );
    document.querySelector("#mapCard [data-act='png']").addEventListener("click", () =>
      C.exportSvgToPng(mapSvg, `g20-harita-${state.mapMetric}`, { title: `G20: ${mCfg.label}`, sub: t("Doğal Dünya Vektör Koroplet Haritası · 2026", "Natural Earth Vector Choropleth Map · 2026") })
    );
    document.querySelectorAll("#mapMetricBar button").forEach((b) => b.addEventListener("click", () => {
      state.mapMetric = b.dataset.mkey;
      renderOverview(root);
    }));

    renderMatrixTable();
    document.querySelectorAll("#groupFilterBar button").forEach((b) => b.addEventListener("click", () => {
      state.tableGroup = b.dataset.grp;
      document.querySelectorAll("#groupFilterBar button").forEach((x) => x.classList.toggle("active", x === b));
      renderMatrixTable();
    }));
    document.getElementById("heroSearchInput").addEventListener("input", (e) => {
      state.tableQuery = e.target.value;
      renderMatrixTable();
    });
    root.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => navigate(`ulke/${b.dataset.jump}`)));
    document.getElementById("btnGoActuals").addEventListener("click", () => navigate("gerceklesme"));
    document.getElementById("btnDlJson").addEventListener("click", downloadFullJson);
    document.getElementById("btnDlAllCsv").addEventListener("click", downloadMatrixCsv);
    document.getElementById("btnCopyLink").addEventListener("click", copyCurrentLink);

    const debtItems = [...DATA.countries].sort((a, b) => b.latest.debt_gdp - a.latest.debt_gdp).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.latest.debt_gdp,
      sub: `${t("2025 Kesin", "2025 Actual")}: %${fmt(c.fiscal_actuals.y2025_act.debt, 1)} · ${t("Kredi Notu", "Rating")}: ${c.sovereign.sp}`
    }));
    const debtSvg = C.renderHorizontalBars(document.getElementById("rankDebtHost"), debtItems, { unit: "%", dec: 1, lang: state.lang, color: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("rankDebtCard"), () => debtSvg, () => ({ headers: [t("Ülke", "Country"), t("Borç / GSYH (%)", "Debt / GDP (%)")], rows: debtItems.map((x) => [x.label, x.value]) }), "g20-kamu-borcu", { title: t("G20 Kamu Borç Stoku (% GSYH, 2026)", "G20 Public Debt (% GDP, 2026)") });

    const intItems = [...DATA.countries].sort((a, b) => b.latest.interest_rev - a.latest.interest_rev).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.latest.interest_rev,
      color: c.latest.interest_rev >= 15 ? "#c8102e" : c.latest.interest_rev >= 8 ? "#d97706" : "#0b5d63",
      sub: `10Y: %${fmt(c.latest.y10, 2)} · ${t("Faiz Dışı", "Primary")}: ${signedFmt(c.latest.primary_bal, 1)}%`
    }));
    const intSvg = C.renderHorizontalBars(document.getElementById("rankIntHost"), intItems, { unit: "%", dec: 1, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("rankIntCard"), () => intSvg, () => ({ headers: [t("Ülke", "Country"), t("Faiz / Gelir (%)", "Interest / Rev (%)")], rows: intItems.map((x) => [x.label, x.value]) }), "g20-faiz-yuku", { title: t("G20 Faiz Gideri / Kamu Geliri (%)", "G20 Debt Interest / Revenue (%)") });
  }

  function filteredCountries() {
    const q = state.tableQuery.trim().toLowerCase();
    return DATA.countries.filter((c) => {
      if (state.tableGroup === "G7" && c.group !== "G7") return false;
      if (state.tableGroup === "EM" && c.group !== "EM") return false;
      if (["Europe", "Asia-Pacific", "Americas"].includes(state.tableGroup) && c.region !== state.tableGroup) return false;
      if (!q) return true;
      return c.code.toLowerCase().includes(q) || c.name.tr.toLowerCase().includes(q) || c.name.en.toLowerCase().includes(q) || c.centralBank.tr.toLowerCase().includes(q) || c.sovereign.sp.toLowerCase().includes(q);
    });
  }

  function renderMatrixTable() {
    const wrap = document.getElementById("matrixTableWrap");
    if (!wrap) return;
    const cols = [
      { key: "name", label: t("Ülke", "Country"), num: false, get: (c) => c.name[state.lang] },
      { key: "rating", label: t("S&P Notu", "S&P"), num: false, get: (c) => c.sovereign.rating_score },
      { key: "gdp_usd_b", label: t("GSYH ($ mr)", "GDP ($B)"), num: true, get: (c) => c.latest.gdp_usd_b },
      { key: "act25", label: t("2025 Kesin", "2025 Act."), num: true, get: (c) => c.fiscal_actuals.y2025_act.bal },
      { key: "bud26", label: t("2026 Hedef", "2026 Plan"), num: true, get: (c) => c.fiscal_actuals.y2026_budget },
      { key: "fiscal_bal", label: t("2026T / YTD", "2026E / YTD"), num: true, get: (c) => c.latest.fiscal_bal },
      { key: "dev26", label: t("Sapma (p)", "Dev. (pp)"), num: true, get: (c) => c.fiscal_actuals.y2026_dev_pp },
      { key: "debt_gdp", label: t("Borç %", "Debt %"), num: true, get: (c) => c.latest.debt_gdp },
      { key: "interest_rev", label: t("Faiz/Gelir", "Int/Rev"), num: true, get: (c) => c.latest.interest_rev },
      { key: "policy_rate", label: t("Faiz %", "Policy %"), num: true, get: (c) => c.latest.policy_rate },
      { key: "real_rate", label: t("Reel Faiz", "Real Rate"), num: true, get: (c) => realRate(c) },
      { key: "cpi", label: t("TÜFE %", "CPI %"), num: true, get: (c) => c.latest.cpi },
      { key: "gdp_growth", label: t("Büyüme %", "Growth %"), num: true, get: (c) => c.latest.gdp_growth },
      { key: "phase", label: t("Döngü", "Cycle"), num: false, get: (c) => leadingScore(c) }
    ];
    const sortCol = cols.find((x) => x.key === state.sortKey) || cols[2];
    const rows = filteredCountries().sort((a, b) => {
      const av = sortCol.get(a), bv = sortCol.get(b);
      const cmp = typeof av === "string" ? av.localeCompare(bv, state.lang) : av - bv;
      return state.sortDir === "asc" ? cmp : -cmp;
    });

    wrap.innerHTML = `<table class="g20-table"><thead><tr>${cols.map((col, idx) => {
      const arrow = state.sortKey === col.key ? (state.sortDir === "asc" ? " ▲" : " ▼") : "";
      return `<th class="sortable ${col.num ? "num" : ""} ${idx === 0 ? "sticky-col" : ""}" data-skey="${col.key}">${col.label}${arrow}</th>`;
    }).join("")}</tr></thead><tbody>${rows.map((c) => {
      const rr = realRate(c), ph = cyclePhase(c), fa = c.fiscal_actuals;
      return `<tr class="clickable ${c.code === "TUR" ? "row-tur" : ""}" data-code="${c.code}">
        <td class="sticky-col"><strong>${flag(c.code, 17)} ${c.name[state.lang]}</strong> <span style="color:var(--muted);font-size:.73rem">${c.code}</span></td>
        <td><span class="rating-badge ${ratingClass(c.sovereign.rating_score)}">${c.sovereign.sp}</span></td>
        <td class="num">${fmt(c.latest.gdp_usd_b, 0)}</td>
        <td class="num ${fa.y2025_act.bal < -5 ? "cell-neg" : fa.y2025_act.bal >= 0 ? "cell-pos" : ""}">${signedFmt(fa.y2025_act.bal, 1)}%</td>
        <td class="num">${signedFmt(fa.y2026_budget, 1)}%</td>
        <td class="num ${c.latest.fiscal_bal < -5 ? "cell-neg" : c.latest.fiscal_bal >= 0 ? "cell-pos" : ""}">${signedFmt(c.latest.fiscal_bal, 1)}%</td>
        <td class="num ${fa.y2026_dev_pp < -0.25 ? "cell-neg" : fa.y2026_dev_pp > 0.05 ? "cell-pos" : ""}">${signedFmt(fa.y2026_dev_pp, 1)}</td>
        <td class="num ${c.latest.debt_gdp >= 100 ? "cell-neg" : c.latest.debt_gdp <= 45 ? "cell-pos" : ""}">${fmt(c.latest.debt_gdp, 1)}%</td>
        <td class="num ${c.latest.interest_rev >= 15 ? "cell-neg" : ""}">${fmt(c.latest.interest_rev, 1)}%</td>
        <td class="num">${fmt(c.latest.policy_rate, 2)}%</td>
        <td class="num ${rr > 0 ? "cell-pos" : "cell-neg"}">${signedFmt(rr, 1)}%</td>
        <td class="num ${c.latest.cpi >= 6 ? "cell-neg" : ""}">${fmt(c.latest.cpi, 1)}%</td>
        <td class="num ${c.latest.gdp_growth >= 3 ? "cell-pos" : c.latest.gdp_growth < 1 ? "cell-warn" : ""}">${fmt(c.latest.gdp_growth, 1)}%</td>
        <td><span class="status-pill ${ph.cls}">${ph[state.lang]}</span></td>
      </tr>`;
    }).join("")}</tbody></table>`;

    wrap.querySelectorAll("th[data-skey]").forEach((th) => th.addEventListener("click", () => {
      const k = th.dataset.skey;
      if (state.sortKey === k) state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      else { state.sortKey = k; state.sortDir = k === "name" ? "asc" : "desc"; }
      renderMatrixTable();
    }));
    wrap.querySelectorAll("tbody tr[data-code]").forEach((tr) => tr.addEventListener("click", () => navigate(`ulke/${tr.dataset.code}`)));
  }

  /* =========================================================================
     VIEW 2: BÜTÇE & GERÇEKLEŞME + ÜLKE RİSKİ (FLAGSHIP DEEP VIEW!)
     ========================================================================= */
  function renderActualsView(root) {
    const avg25Bud = DATA.countries.reduce((s, c) => s + c.fiscal_actuals.y2025_budget, 0) / DATA.countries.length;
    const avg25Act = DATA.countries.reduce((s, c) => s + c.fiscal_actuals.y2025_act.bal, 0) / DATA.countries.length;
    const avg26Bud = DATA.countries.reduce((s, c) => s + c.fiscal_actuals.y2026_budget, 0) / DATA.countries.length;
    const avg26Est = DATA.countries.reduce((s, c) => s + c.fiscal_actuals.y2026_est, 0) / DATA.countries.length;
    const avgDev26 = +(avg26Est - avg26Bud).toFixed(2);
    const igCount = DATA.countries.filter((c) => c.sovereign.rating_score >= 12).length;
    const snowballCount = DATA.countries.filter((c) => rMinusG(c) > 0 && c.latest.primary_bal < 0).length;

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">
          <span>${t("BÜTÇE HEDEFLERİ VS FİİLÎ GERÇEKLEŞMELER", "BUDGET TARGETS VS ACTUAL REALIZATIONS")}</span>
          <span>·</span>
          <span>${t("2024–2025 KESİN + 2026 YTD HAZİNE TAKİBİ + 2027 BÜTÇE", "2024–2025 FINAL ACTUALS + 2026 YTD TREASURY EXECUTION + 2027 PLANS")}</span>
        </div>
        <h1 class="editorial-h1">${t(`Planlanan bütçe ile fiilî gerçekleşme arasındaki makas: G20'de 2026 ortalama sapması ${signedFmt(avgDev26, 2)} puan`, `Budget plans vs actual execution: G20 average 2026 fiscal slippage stands at ${signedFmt(avgDev26, 2)} pp of GDP`)}</h1>
        <p class="hero-lead">${t("Resmî bütçe kanunları çoğu zaman yıl sonunda tutturulamıyor. Bu ekranda 20 G20 ekonomisinin tamamı için başlangıç bütçe hedeflerini, kesinleşen 2024–2025 sonuçlarını, 2026 yıl içi (YTD) fiilî hazine tahsilat/harcamalarını ve r − g borç kırılganlığını bir arada inceliyoruz.", "Budget laws rarely survive contact with reality. Compare initial budget targets against finalized 2024–2025 outturns, latest 2026 YTD national Treasury execution figures, sovereign credit ratings, and r − g debt dynamics across all 20 G20 members.")}</p>
        <div class="meta-actions">
          <button class="pill-btn teal" id="btnDlActCsv">↓ ${t("Gerçekleşme & Risk Tablosu (CSV)", "Actuals & Risk Table (CSV)")}</button>
          <button class="pill-btn" onclick="window.print()">↓ ${t("Raporu Yazdır (PDF)", "Print Report (PDF)")}</button>
        </div>
      </section>

      <div class="grid-4">
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("2025 Kesinleşen vs Hedef", "2025 Final vs Target")} ${infoBadge("budget_dev")}</span></div>
          <div class="lead-tile-val" style="color:var(--red)">${signedFmt(avg25Act, 2)}%</div>
          <div class="lead-tile-foot">${t("İlk bütçe ort:", "Initial plan avg:")} <strong>${signedFmt(avg25Bud, 2)}%</strong> (${signedFmt(avg25Act - avg25Bud, 2)} p)</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("2026 Bütçe vs YTD Patika", "2026 Plan vs YTD Track")}</span></div>
          <div class="lead-tile-val" style="color:${avgDev26 < 0 ? "var(--red)" : "var(--green)"}">${signedFmt(avgDev26, 2)} <span style="font-size:.95rem">${t("puan", "pp")}</span></div>
          <div class="lead-tile-foot">${t("Hedef:", "Target:")} ${signedFmt(avg26Bud, 1)}% → ${t("Gerç./Patika:", "Track:")} <strong>${signedFmt(avg26Est, 1)}%</strong></div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("Borç Kartopu Riski (r > g)", "Debt Snowball Risk")} ${infoBadge("r_minus_g_matrix", true)}</span></div>
          <div class="lead-tile-val" style="color:var(--red)">${snowballCount} <span style="font-size:.95rem;color:var(--muted)">/ 20</span></div>
          <div class="lead-tile-foot">${t("Hem r > g_nom hem faiz dışı açık veren ekonomiler", "Economies with both r > g_nom & primary deficit")}</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("Kredi Notu Profili", "Sovereign Credit Profile")} ${infoBadge("sovereign_rating")}</span></div>
          <div class="lead-tile-val">${igCount} <span style="font-size:.92rem;color:var(--teal)">${t("Yatırım Yap.", "Inv. Grade")}</span></div>
          <div class="lead-tile-foot">${t("3 AAA (DEU, AUS, CAN*) · 4 Sub-IG (TUR, BRA, ZAF, ARG) · 1 NR", "3 AAA (DEU, AUS, CAN*) · 4 Sub-IG · 1 NR (RUS)")}</div>
        </div>
      </div>

      <!-- 2-Column Fiscal Deviation & Revenue vs Expenditure -->
      <div class="grid-2">
        <section class="card" id="devChartCard">
          <div class="card-head">
            <div>
              <h2 class="card-title">${t("Bütçe Hedefi vs Gerçekleşme Sapması (puan)", "Budget Target vs Realization Deviation (pp)")} ${infoBadge("budget_dev", true)}</h2>
              <p class="card-sub">${t("Pozitif (+) = Bütçe hedefinden iyi performans · Negatif (−) = Mali sapma / hedef aşımı", "Positive (+) = Beat budget target · Negative (−) = Fiscal slippage / overshoot")}</p>
            </div>
            <div class="card-tools">
              <div class="segmented" id="devYearSeg">
                <button type="button" class="seg-btn ${state.devYear === "2026" ? "active" : ""}" data-dy="2026">2026 YTD/T</button>
                <button type="button" class="seg-btn ${state.devYear === "2025" ? "active" : ""}" data-dy="2025">${t("2025 Kesin", "2025 Final")}</button>
              </div>
              <button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button>
              <button class="pill-btn" data-act="png">PNG</button>
            </div>
          </div>
          <div class="svg-host" id="devChartHost"></div><div class="chart-table-box" style="display:none"></div>
          <div class="chart-footnote"><span>${t("Sapma = Gerçekleşen Denge (% GSYH) − Başlangıç Bütçe Hedefi (% GSYH). Ülkeye tıklayarak detay hazine karnesini açın.", "Deviation = Actual/Track Balance (% GDP) − Initial Budget Target (% GDP). Click any bar for country Treasury details.")}</span></div>
        </section>

        <section class="card" id="revExpCard">
          <div class="card-head">
            <div>
              <h2 class="card-title">${t("Kamu Geliri vs Kamu Harcaması (% GSYH, 2026)", "Government Revenue vs Expenditure (% GDP, 2026)")}</h2>
              <p class="card-sub">${t("Harcamaya göre en büyük 12 G20 ekonomisi: Petrol = Gelir · Kırmızı = Harcama", "Top 12 G20 economies by spending share: Teal = Revenue · Crimson = Expenditure")}</p>
            </div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="chart-legend-bar">
            <span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ${t("Kamu Geliri (% GSYH)", "Revenue (% GDP)")}</span>
            <span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> ${t("Kamu Harcaması (% GSYH)", "Expenditure (% GDP)")}</span>
          </div>
          <div class="svg-host" id="revExpHost"></div><div class="chart-table-box" style="display:none"></div>
          <div class="chart-footnote"><span>${t("Fransa (%57,1), Almanya (%50,5) ve İtalya (%50,3) en yüksek devlet ölçeğine sahip; Endonezya (%17,7) ve Kore (%26,7) en düşük.", "France (57.1%), Germany (50.5%) & Italy (50.3%) have the largest public sectors; Indonesia (17.7%) & Korea (26.7%) the smallest.")}</span></div>
        </section>
      </div>

      <!-- Master Table A: Budgets, 2025 Finals & 2026 YTD Treasury Actuals -->
      <section class="card" id="actualsTableCard">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("20 G20 Ekonomisi: Bütçe Hedefleri, Kesinleşenler ve 2026 Yıl İçi (YTD) Hazine Gerçekleşmeleri", "All 20 G20 Economies: Budget Plans, Final Outturns & 2026 YTD National Treasury Actuals")} ${infoBadge("ytd_exec")}</h2>
            <p class="card-sub">${t("Her ülkenin ulusal mali takvimine göre son kesinleşen hazine tahsilat, harcama ve açık verileri. Gerçekleşme çubuğundaki dikey çizgi düz takvim hızını gösterir.", "Latest official revenue, outlay and balance realizations per national fiscal calendar. The vertical tick on each execution bar marks linear calendar pace.")}</p>
          </div>
          <div class="card-tools">
            <div class="segmented" id="actualFilterBar">
              ${[["ALL", t("Tümü (20)", "All (20)")], ["SLIP", t("Hedefi Aşanlar", "Slipped")], ["BEAT", t("Hedeften İyi", "On/Beat Target")], ["FINAL", t("Mali Yılı Bitenler", "FY Finalized")]].map(([k, lbl]) => `<button type="button" class="seg-btn ${state.actualFilter === k ? "active" : ""}" data-af="${k}">${lbl}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="table-wrap" id="actualsTableWrap"></div>
      </section>

      <!-- Sovereign Risk & r-g Debt Sustainability Matrix -->
      <section class="card" id="debtMatrixCard">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Borç Sürdürülebilirliği Matrisi: (r − g) vs Faiz Dışı Denge", "Debt Sustainability Matrix: (r − g) vs Primary Balance")} ${infoBadge("r_minus_g_matrix", true)}</h2>
            <p class="card-sub">${t("Yatay eksen: 10Y tahvil faizi − nominal büyüme · Dikey eksen: Faiz dışı bütçe dengesi (% GSYH) · Daire boyutu: Kamu borcu/GSYH", "X-axis: 10Y sovereign yield minus nominal GDP growth · Y-axis: Primary balance (% GDP) · Bubble size: Gross debt/GDP")}</p>
          </div>
          <div class="card-tools"><button class="pill-btn" data-act="png">↓ PNG</button></div>
        </div>
        <div class="svg-host" id="debtMatrixHost"></div>
        <div class="chart-footnote"><span>${t("Sağ alt kırmızı bölge (r > g ve faiz dışı açık) borç/GSYH oranının kendi ivmesiyle büyüdüğü kırılgan alandır (ABD, Fransa, İngiltere, Brezilya, Almanya).", "Bottom-right crimson quadrant (r > g with primary deficit) represents self-reinforcing debt-ratio pressure (USA, France, UK, Brazil, Germany).")}</span></div>
      </section>

      <!-- Sovereign Credit Ratings & Debt Structure Table -->
      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Ülke Kredi Notları, Borç Vadesi, Döviz Borç Payı ve Mali Kurallar", "Sovereign Credit Ratings, Debt Maturity, FX Share & Fiscal Rules")} ${infoBadge("sovereign_rating")}</h2>
            <p class="card-sub">${t("Aralık 2026 itibarıyla S&P, Moody's ve Fitch ülke notları ile borç stokunun yapısal kırılganlık göstergeleri", "S&P, Moody's and Fitch sovereign ratings as of Dec 2026 alongside debt structure and active fiscal rules")}</p>
          </div>
        </div>
        <div class="table-wrap" id="sovereignTableWrap"></div>
      </section>
    `;

    // Deviation Chart
    const renderDev = () => {
      const is26 = state.devYear === "2026";
      const items = [...DATA.countries]
        .map((c) => {
          const fa = c.fiscal_actuals;
          const dev = is26 ? fa.y2026_dev_pp : fa.y2025_dev_pp;
          const bud = is26 ? fa.y2026_budget : fa.y2025_budget;
          const act = is26 ? fa.y2026_est : fa.y2025_act.bal;
          return {
            code: c.code,
            label: `${c.code} · ${c.name[state.lang]}`,
            value: dev,
            sub: `${t("Hedef", "Plan")}: ${signedFmt(bud, 1)}% → ${is26 ? t("2026T", "2026E") : t("2025 Kesin", "2025 Act")}: ${signedFmt(act, 1)}%`
          };
        })
        .sort((a, b) => a.value - b.value);
      const svg = C.renderHorizontalBars(document.getElementById("devChartHost"), items, {
        unit: t("p", "pp"), dec: 1, lang: state.lang, diverging: true, signed: true,
        posColor: "#0f766e", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`)
      });
      attachChartTools(document.getElementById("devChartCard"), () => svg, () => ({
        headers: [t("Ülke", "Country"), t("Sapma (puan)", "Deviation (pp)"), t("Detay", "Detail")],
        rows: items.map((x) => [x.label, x.value, x.sub])
      }), `g20-butce-sapmasi-${state.devYear}`, { title: t(`G20 ${state.devYear} Bütçe Hedefi vs Gerçekleşme Sapması (puan)`, `G20 ${state.devYear} Budget Target vs Actual Deviation (pp)`) });
    };
    renderDev();
    document.querySelectorAll("#devYearSeg button").forEach((b) => b.addEventListener("click", () => {
      state.devYear = b.dataset.dy;
      renderActualsView(root);
    }));

    // Revenue vs Expenditure Top 12 Chart
    const top12 = [...DATA.countries].sort((a, b) => b.latest.exp_gdp - a.latest.exp_gdp).slice(0, 12);
    const revExpSvg = C.renderGroupedBarChart(document.getElementById("revExpHost"), {
      labels: top12.map((c) => c.code),
      series: [
        { name: t("Kamu Geliri", "Revenue"), color: "#0b5d63", values: top12.map((c) => c.latest.rev_gdp) },
        { name: t("Kamu Harcaması", "Expenditure"), color: "#c8102e", values: top12.map((c) => c.latest.exp_gdp) }
      ],
      unit: "%", dec: 1, lang: state.lang, height: 310
    });
    attachChartTools(document.getElementById("revExpCard"), () => revExpSvg, () => ({
      headers: [t("Ülke", "Country"), t("Gelir (% GSYH)", "Revenue (% GDP)"), t("Harcama (% GSYH)", "Expenditure (% GDP)"), t("Denge (% GSYH)", "Balance (% GDP)")],
      rows: top12.map((c) => [c.name[state.lang], c.latest.rev_gdp, c.latest.exp_gdp, c.latest.fiscal_bal])
    }), "g20-gelir-harcama", { title: t("G20 Kamu Geliri vs Harcaması (% GSYH, 2026)", "G20 Revenue vs Expenditure (% GDP, 2026)") });

    // Actuals Master Table
    const renderActualsTbl = () => {
      let list = [...DATA.countries];
      if (state.actualFilter === "SLIP") list = list.filter((c) => c.fiscal_actuals.y2026_dev_pp < -0.1);
      else if (state.actualFilter === "BEAT") list = list.filter((c) => c.fiscal_actuals.y2026_dev_pp >= 0);
      else if (state.actualFilter === "FINAL") list = list.filter((c) => c.fiscal_actuals.ytd.status === "final");
      list.sort((a, b) => a.fiscal_actuals.y2026_dev_pp - b.fiscal_actuals.y2026_dev_pp);

      document.getElementById("actualsTableWrap").innerHTML = `<table class="g20-table">
        <thead><tr>
          <th class="sticky-col">${t("Ülke & Mali Takvim", "Country & Fiscal Year")}</th>
          <th class="num">2024<br>${t("Kesin", "Act.")}</th>
          <th class="num">2025<br>${t("Hedef", "Plan")}</th>
          <th class="num">2025<br>${t("Kesin", "Act.")}</th>
          <th class="num">2026<br>${t("Bütçe", "Plan")}</th>
          <th class="num">2026T<br>${t("Patika", "Track")}</th>
          <th class="num">${t("Sapma", "Dev.")}<br>(p)</th>
          <th class="num">2027<br>${t("Bütçe", "Plan")}</th>
          <th>${t("Son Fiilî Hazine Gerçekleşmesi (YTD / Kesin)", "Latest National Treasury Realization (YTD / Final)")}</th>
          <th>${t("Gerçekleşme Hızı & Resmi Özet", "Execution Pace & Official Summary")}</th>
        </tr></thead>
        <tbody>${list.map((c) => {
          const fa = c.fiscal_actuals, ytd = fa.ytd;
          const execClamped = Math.min(100, Math.max(4, ytd.exec_pct));
          const paceClamped = Math.min(100, Math.max(0, ytd.pace_ref_pct));
          const overPace = ytd.exec_pct > ytd.pace_ref_pct + 4 && c.code !== "ARG";
          const fillCol = c.code === "ARG" ? "#0f766e" : overPace ? "#c8102e" : "#0b5d63";
          return `<tr class="clickable ${c.code === "TUR" ? "row-tur" : ""}" data-code="${c.code}">
            <td class="sticky-col"><strong>${flag(c.code, 17)} ${c.name[state.lang]}</strong><br><span style="font-size:.71rem;color:var(--muted)">${t(fa.fiscal_year_tr, fa.fiscal_year_en)}</span></td>
            <td class="num">${signedFmt(fa.y2024_act.bal, 1)}%</td>
            <td class="num" style="color:var(--muted)">${signedFmt(fa.y2025_budget, 1)}%</td>
            <td class="num ${fa.y2025_act.bal < -5 ? "cell-neg" : fa.y2025_act.bal >= 0 ? "cell-pos" : ""}">${signedFmt(fa.y2025_act.bal, 1)}%</td>
            <td class="num" style="color:var(--muted)">${signedFmt(fa.y2026_budget, 1)}%</td>
            <td class="num ${fa.y2026_est < -5 ? "cell-neg" : fa.y2026_est >= 0 ? "cell-pos" : ""}">${signedFmt(fa.y2026_est, 1)}%</td>
            <td class="num ${fa.y2026_dev_pp < -0.25 ? "cell-neg" : fa.y2026_dev_pp >= 0 ? "cell-pos" : ""}">${signedFmt(fa.y2026_dev_pp, 1)}</td>
            <td class="num">${signedFmt(fa.y2027_budget, 1)}%</td>
            <td>
              <span class="status-pill ${ytd.status === "final" ? "st-exp" : "st-rec"}" style="margin-bottom:4px">${t(ytd.period_tr, ytd.period_en)}</span><br>
              <span style="font-size:.76rem"><strong>${ytd.bal_local}</strong></span>
              <span style="font-size:.72rem;color:var(--muted)"> (${t("Gelir", "Rev")}: ${ytd.rev_local} · ${t("Gider", "Exp")}: ${ytd.exp_local})</span>
            </td>
            <td class="wrap-cell">
              <div class="exec-meter-head"><span>${t("Gerç.", "Exec.")}: <strong>%${fmt(ytd.exec_pct, 1)}</strong></span><span>${t("Takvim", "Pace")}: %${fmt(ytd.pace_ref_pct, 0)}</span></div>
              <div class="exec-meter" style="margin-bottom:5px"><div class="exec-fill" style="width:${execClamped}%;background:${fillCol}"></div><div class="exec-pace-mark" style="left:${paceClamped}%"></div></div>
              <span>${t(ytd.note_tr, ytd.note_en)}</span>
            </td>
          </tr>`;
        }).join("")}</tbody></table>`;
      document.querySelectorAll("#actualsTableWrap tbody tr[data-code]").forEach((tr) => tr.addEventListener("click", () => navigate(`ulke/${tr.dataset.code}`)));
    };
    renderActualsTbl();
    document.querySelectorAll("#actualFilterBar button").forEach((b) => b.addEventListener("click", () => {
      state.actualFilter = b.dataset.af;
      document.querySelectorAll("#actualFilterBar button").forEach((x) => x.classList.toggle("active", x === b));
      renderActualsTbl();
    }));

    // Debt Sustainability Scatter Matrix
    const dmSvg = C.renderDebtMatrix(document.getElementById("debtMatrixHost"), DATA.countries, state.lang, (code) => navigate(`ulke/${code}`));
    document.querySelector("#debtMatrixCard [data-act='png']").addEventListener("click", () =>
      C.exportSvgToPng(dmSvg, "g20-borc-surdurulebilirligi-rg", { title: t("G20 Borç Sürdürülebilirliği Matrisi (r − g vs Faiz Dışı Denge)", "G20 Debt Sustainability Matrix (r − g vs Primary Balance)") })
    );

    // Sovereign Credit Ratings & Debt Structure Table
    const sovSorted = [...DATA.countries].sort((a, b) => b.sovereign.rating_score - a.sovereign.rating_score || a.latest.debt_gdp - b.latest.debt_gdp);
    document.getElementById("sovereignTableWrap").innerHTML = `<table class="g20-table">
      <thead><tr>
        <th class="sticky-col">${t("Ülke", "Country")}</th>
        <th>S&amp;P</th><th>Moody's</th><th>Fitch</th><th>${t("Görünüm", "Outlook")}</th>
        <th class="num">${t("Borç %", "Debt %")}</th>
        <th class="num">10Y %</th>
        <th class="num">r − g_nom</th>
        <th class="num">${t("Ort. Vade", "Avg Mat.")}</th>
        <th class="num">${t("Yabancı %", "Foreign %")}</th>
        <th class="num">${t("Döviz Borç %", "FX Debt %")}</th>
        <th>${t("Aktif Mali Kural / Çerçeve", "Active Fiscal Rule / Framework")}</th>
      </tr></thead>
      <tbody>${sovSorted.map((c) => {
        const s = c.sovereign, rg = rMinusG(c);
        const outCls = s.outlook === "Negative" ? "st-con" : s.outlook === "Positive" ? "st-exp" : "st-rec";
        return `<tr class="clickable ${c.code === "TUR" ? "row-tur" : ""}" data-code="${c.code}">
          <td class="sticky-col"><strong>${flag(c.code, 17)} ${c.name[state.lang]}</strong></td>
          <td><span class="rating-badge ${ratingClass(s.rating_score)}">${s.sp}</span></td>
          <td><span class="rating-badge ${ratingClass(s.rating_score)}">${s.moodys}</span></td>
          <td><span class="rating-badge ${ratingClass(s.rating_score)}">${s.fitch}</span></td>
          <td><span class="status-pill ${outCls}">${s.outlook}</span></td>
          <td class="num ${c.latest.debt_gdp >= 100 ? "cell-neg" : ""}">${fmt(c.latest.debt_gdp, 1)}%</td>
          <td class="num">${fmt(c.latest.y10, 2)}%</td>
          <td class="num ${rg > 1 ? "cell-neg" : rg < -1 ? "cell-pos" : ""}">${signedFmt(rg, 1)} p</td>
          <td class="num">${fmt(s.avg_maturity_yr, 1)} ${t("yıl", "yr")}</td>
          <td class="num">${fmt(s.foreign_held_pct, 1)}%</td>
          <td class="num ${s.fx_debt_pct >= 30 ? "cell-neg" : s.fx_debt_pct === 0 ? "cell-pos" : ""}">${fmt(s.fx_debt_pct, 1)}%</td>
          <td class="wrap-cell">${t(s.fiscal_rule_tr, s.fiscal_rule_en)}</td>
        </tr>`;
      }).join("")}</tbody></table>`;
    document.querySelectorAll("#sovereignTableWrap tbody tr[data-code]").forEach((tr) => tr.addEventListener("click", () => navigate(`ulke/${tr.dataset.code}`)));

    document.getElementById("btnDlActCsv").addEventListener("click", downloadActualsCsv);
  }

  /* =========================================================================
     VIEW 3: ÜLKE KARNESİ (DEEP 20-COUNTRY FISCAL & MACRO DOSSIER)
     ========================================================================= */
  function renderCountryCard(root) {
    const c = getCountry(state.country), L = c.latest, fa = c.fiscal_actuals, ytd = fa.ytd, sov = c.sovereign;
    const rr = realRate(c), sp = spreadBps(c), ph = cyclePhase(c), lScore = leadingScore(c), pc = gdpPerCapita(c), rg = rMinusG(c);
    const expUsdB = (L.gdp_usd_b * L.exp_gdp) / 100;
    const execClamped = Math.min(100, Math.max(4, ytd.exec_pct));
    const paceClamped = Math.min(100, Math.max(0, ytd.pace_ref_pct));
    const overPace = ytd.exec_pct > ytd.pace_ref_pct + 4 && c.code !== "ARG";

    const headlineTr = L.fiscal_bal >= 0
      ? `${c.name.tr} 2026'da +%${fmt(L.fiscal_bal, 1)} bütçe fazlası veriyor; kamu borcu %${fmt(L.debt_gdp, 1)}, S&P notu ${sov.sp}`
      : `${c.name.tr} 2026'da GSYH'sinin %${fmt(L.exp_gdp, 1)}'ini harcıyor; bütçe dengesi ${signedFmt(L.fiscal_bal, 1)}%, kamu borcu %${fmt(L.debt_gdp, 1)}`;
    const headlineEn = L.fiscal_bal >= 0
      ? `${c.name.en} posts a +${fmt(L.fiscal_bal, 1)}% fiscal surplus in 2026; public debt is ${fmt(L.debt_gdp, 1)}%, S&P ${sov.sp}`
      : `${c.name.en} spends ${fmt(L.exp_gdp, 1)}% of GDP in 2026; fiscal balance ${signedFmt(L.fiscal_bal, 1)}%, public debt ${fmt(L.debt_gdp, 1)}%`;

    const turBridgeHtml = c.code === "TUR" ? `
      <div class="bridge-card">
        <div>
          <h3 class="bridge-title">${flag("TUR", 19)} ${t("Türkiye İçin 64 Sayfalık Derin Analiz: Kamu Hesabı", "64-Page Deep Dive for Türkiye: Kamu Hesabı")}</h3>
          <p class="bridge-desc">${t("266 kurumun 10 aylık ödenek gerçekleşmeleri, Kasım–Ocak 2027 aylık bütçe tahmin algoritması, 81 il haritası, KÖİ/TVF bilançoları ve 715 seri karşılaştırması için kardeş platforma geçin.", "Explore 266 ministries' YTD realizations, the Nov–Jan 2027 monthly budget forecast engine, 81-province fiscal maps, PPP/SWF balance sheets and 715 series on our dedicated Türkiye portal.")}</p>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap">
          <a href="${DATA.meta.kamu_hesabi_url}karne.html" target="_blank" rel="noopener" class="pill-btn red">${t("Aylık Bütçe Karnesi ↗", "Monthly Scorecard ↗")}</a>
          <a href="${DATA.meta.kamu_hesabi_url}butce-tahmini.html" target="_blank" rel="noopener" class="pill-btn teal">${t("Bütçe Tahmin Motoru ↗", "Budget Forecast Engine ↗")}</a>
          <a href="${DATA.meta.kamu_hesabi_url}borclanma.html" target="_blank" rel="noopener" class="pill-btn">${t("Borçlanma & İtfalar ↗", "Debt & Redemptions ↗")}</a>
        </div>
      </div>` : "";

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">
          <span>${flag(c.code, 18)} ${c.name[state.lang].toUpperCase()} (${c.code})</span>
          <span>·</span><span>${c.centralBank[state.lang]}</span>
          <span>·</span><span class="rating-badge ${ratingClass(sov.rating_score)}">S&amp;P ${sov.sp} / ${sov.moodys}</span>
          <span>·</span><span class="status-pill ${ph.cls}">${ph[state.lang]}</span>
        </div>
        <h1 class="editorial-h1">${t(headlineTr, headlineEn)}</h1>
        <div class="meta-actions">
          <select id="countryPicker" class="ui-select">${DATA.countries.map((x) => `<option value="${x.code}" ${x.code === c.code ? "selected" : ""}>${x.code} — ${x.name[state.lang]}</option>`).join("")}</select>
          <button class="pill-btn teal" id="btnCompareThis">⇄ ${t("Diğer G20 ile Kıyasla", "Compare with G20")}</button>
          <button class="pill-btn" id="btnGoAct">${t("Tüm G20 Gerçekleşmeleri →", "All G20 Actuals →")}</button>
          <button class="pill-btn" onclick="window.print()">↓ ${t("Karneyi Yazdır (PDF)", "Print Dossier (PDF)")}</button>
          <button class="pill-btn" id="btnCopyCountryLink">${t("Linki kopyala", "Copy link")}</button>
        </div>
      </section>

      ${turBridgeHtml}

      <!-- 2026 YTD / Final National Treasury Realization Box -->
      <section class="actual-hero-box">
        <div class="actual-top-row">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
              <span class="status-pill ${ytd.status === "final" ? "st-exp" : "st-rec"}">${t(ytd.period_tr, ytd.period_en)}</span>
              <span style="font-size:.76rem;color:var(--muted);font-weight:600">${t(fa.fiscal_year_tr, fa.fiscal_year_en)} · ${t(ytd.source_tr, ytd.source_en)}</span>
            </div>
            <h2 class="card-title">${t("Fiilî Hazine Gerçekleşmesi & Bütçe Hedefi Takibi", "Actual Treasury Execution & Budget Target Tracking")} ${infoBadge("ytd_exec")}</h2>
          </div>
          <div style="text-align:right;font-size:.79rem;color:var(--ink-2)">
            <div>2025 ${t("Kesin", "Actual")}: <strong>${signedFmt(fa.y2025_act.bal, 1)}%</strong> <span style="color:var(--muted)">(${t("Hedef", "Plan")}: ${signedFmt(fa.y2025_budget, 1)}%)</span></div>
            <div>2026 ${t("Hedef", "Plan")}: <strong>${signedFmt(fa.y2026_budget, 1)}%</strong> → 2026T: <strong style="color:${fa.y2026_dev_pp < 0 ? "var(--red)" : "var(--green)"}">${signedFmt(fa.y2026_est, 1)}% (${signedFmt(fa.y2026_dev_pp, 1)} p)</strong> · 2027B: <strong>${signedFmt(fa.y2027_budget, 1)}%</strong></div>
          </div>
        </div>
        <div class="actual-kpis">
          <div class="actual-stat"><div class="actual-stat-lbl">${t("Fiilî Gelir", "Actual Revenue")}</div><div class="actual-stat-val" style="color:var(--teal)">${ytd.rev_local}</div><div class="actual-stat-sub">${t("Genel devlet geliri:", "Gen. govt rev:")} %${fmt(L.rev_gdp, 1)} GSYH</div></div>
          <div class="actual-stat"><div class="actual-stat-lbl">${t("Fiilî Harcama", "Actual Outlays")}</div><div class="actual-stat-val">${ytd.exp_local}</div><div class="actual-stat-sub">${t("Genel devlet gideri:", "Gen. govt exp:")} %${fmt(L.exp_gdp, 1)} GSYH</div></div>
          <div class="actual-stat"><div class="actual-stat-lbl">${t("Fiilî Bütçe Dengesi", "Actual Fiscal Balance")}</div><div class="actual-stat-val" style="color:${L.fiscal_bal >= 0 ? "var(--green)" : "var(--red)"}">${ytd.bal_local}</div><div class="actual-stat-sub">${t("Faiz dışı denge:", "Primary:")} ${signedFmt(L.primary_bal, 1)}% · ${t("Faiz/Gelir:", "Int/Rev:")} %${fmt(L.interest_rev, 1)}</div></div>
          <div class="actual-stat">
            <div class="actual-stat-lbl">${t("Bütçe Gerçekleşme Hızı", "Budget Execution Pace")}</div>
            <div class="actual-stat-val" style="color:${overPace ? "var(--red)" : "var(--teal)"}">%${fmt(ytd.exec_pct, 1)}</div>
            <div class="exec-meter-wrap">
              <div class="exec-meter"><div class="exec-fill" style="width:${execClamped}%;background:${overPace ? "#c8102e" : "#0b5d63"}"></div><div class="exec-pace-mark" style="left:${paceClamped}%"></div></div>
              <div class="actual-stat-sub" style="margin-top:4px">${t("Takvim referansı:", "Calendar pace:")} %${fmt(ytd.pace_ref_pct, 1)}</div>
            </div>
          </div>
        </div>
        <p style="margin:0;font-size:.84rem;color:var(--ink-2)"><strong>${t("Resmî Gerçekleşme Özeti:", "Official Execution Summary:")}</strong> ${t(ytd.note_tr, ytd.note_en)} <span style="color:var(--muted)">(${t(fa.y2025_act.local_tr, fa.y2025_act.local_en)}.)</span></p>
      </section>

      <!-- Sovereign Credit, Debt Structure & Monetary Strip -->
      <div class="grid-6">
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("Kredi Notları", "Ratings")} ${infoBadge("sovereign_rating")}</span></div><div class="lead-tile-val" style="font-size:1.2rem">${sov.sp} <span style="font-size:.85rem;color:var(--muted)">/ ${sov.moodys}</span></div><div class="lead-tile-foot">Fitch: <strong>${sov.fitch}</strong> · ${sov.outlook}</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("Borç Vadesi & FX", "Maturity & FX")}</span></div><div class="lead-tile-val" style="font-size:1.25rem">${fmt(sov.avg_maturity_yr, 1)} <span style="font-size:.82rem">${t("yıl", "yr")}</span></div><div class="lead-tile-foot">${t("Döviz payı:", "FX debt:")} <strong>%${fmt(sov.fx_debt_pct, 1)}</strong> · ${t("Yabancı:", "Foreign:")} %${fmt(sov.foreign_held_pct, 0)}</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>r − g_nom ${infoBadge("r_minus_g_matrix", true)}</span></div><div class="lead-tile-val" style="font-size:1.25rem;color:${rg > 0 ? "var(--red)" : "var(--green)"}">${signedFmt(rg, 1)} <span style="font-size:.82rem">p</span></div><div class="lead-tile-foot">10Y %${fmt(L.y10, 2)} vs g_nom %${fmt(nominalGrowth(c), 1)}</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("Para Politikası", "Monetary")}</span></div><div class="lead-tile-val" style="font-size:1.25rem">%${fmt(L.policy_rate, 2)}</div><div class="lead-tile-foot">${t("Hedef TÜFE:", "CPI Target:")} %${fmt(c.monetary.cpi_target, 1)} · ${t("Reel:", "Real:")} <strong>${signedFmt(rr, 1)}%</strong></div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>10Y–2Y ${infoBadge("spread", true)}</span></div><div class="lead-tile-val" style="font-size:1.25rem;color:${sp < 0 ? "var(--red)" : "var(--teal)"}">${sp >= 0 ? "+" : ""}${sp} <span style="font-size:.82rem">bp</span></div><div class="lead-tile-foot">10Y %${fmt(L.y10, 2)} · 2Y %${fmt(L.y2, 2)}</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>OECD CLI / PMI ${infoBadge("cli")}</span></div><div class="lead-tile-val" style="font-size:1.25rem">${fmt(L.cli, 1)} <span style="font-size:.9rem;color:var(--muted)">/ ${fmt(L.pmi, 1)}</span></div><div class="lead-tile-foot">${t("Öncü skor:", "Pulse:")} <strong>${lScore >= 0 ? "+" : ""}${lScore}</strong> · ${t("Sanayi:", "Ind:")} ${signedFmt(L.ind_prod, 1)}%</div></div>
      </div>

      <!-- COFOG Spending Composition + Core KPIs -->
      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Kamu Harcaması Fonksiyonel Dağılımı (COFOG · 100 Kare = %100)", "Functional Public Spending Composition (COFOG · 100 Squares = 100%)")} ${infoBadge("cofog")}</h2>
            <p class="card-sub">${t(`2026 tahmini toplam genel devlet harcaması: ~$${fmt(expUsdB, 0)} mr USD (GSYH'nin %${fmt(L.exp_gdp, 1)}'i) · Mali Kural: ${sov.fiscal_rule_tr}`, `2026 est. general government expenditure: ~$${fmt(expUsdB, 0)}B (${fmt(L.exp_gdp, 1)}% of GDP) · Fiscal Rule: ${sov.fiscal_rule_en}`)}</p>
          </div>
        </div>
        <div class="hero-split">
          <div><div class="waffle-grid" id="waffleGrid"></div><p style="font-size:.73rem;color:var(--muted);margin:10px 0 0">${t("Her kare toplam kamu harcamasının %1'ini gösterir. Vurgulamak için satırların üzerine gelin.", "Each square equals 1% of total public outlays. Hover legend items to highlight.")}</p></div>
          <div class="waffle-legend" id="waffleLegend"></div>
          <div class="kpi-stack">
            <div class="kpi-block"><div class="kpi-lbl">${t("Nominal GSYH & Kişi Başı", "Nominal GDP & Per Capita")}</div><div class="kpi-val">$${fmt(L.gdp_usd_b, 0)} ${t("mr", "B")}</div><div class="kpi-note">${t("Kişi başı:", "Per capita:")} <strong>$${fmt(pc, 0)}</strong> · ${t("Nüfus:", "Pop:")} ${fmt(c.pop_m, 1)} mn</div></div>
            <div class="kpi-block"><div class="kpi-lbl">${t("Genel Devlet Brüt Borcu", "General Govt Gross Debt")} ${infoBadge("debt_gdp")}</div><div class="kpi-val" style="color:${L.debt_gdp >= 100 ? "var(--red)" : "var(--ink)"}">%${fmt(L.debt_gdp, 1)}</div><div class="kpi-note">2025 ${t("Kesin:", "Act:")} %${fmt(fa.y2025_act.debt, 1)} · 2027B: %${fmt(c.series.debt_gdp[8], 1)}</div></div>
            <div class="kpi-block"><div class="kpi-lbl">${t("Dış Tamponlar & Cari Denge", "External Buffers & CA")}</div><div class="kpi-val">${signedFmt(L.ca_gdp, 1)}%</div><div class="kpi-note">${t("Brüt Rezerv:", "FX Reserves:")} <strong>$${fmt(L.reserves_b, 1)} mr</strong> · ${t("İşsizlik:", "Unemp:")} %${fmt(L.unemp, 1)}</div></div>
            <div class="kpi-block"><div class="kpi-lbl">${t("Son Merkez Bankası Kararı", "Latest Central Bank Stance")}</div><div class="kpi-val" style="font-size:1.05rem">${t(c.monetary.last_move_tr, c.monetary.last_move_en)}</div><div class="kpi-note">REER: ${fmt(L.reer, 1)} · ${t("Kredi açığı:", "Credit gap:")} ${signedFmt(L.credit_gap, 1)}</div></div>
          </div>
        </div>
      </section>

      <div class="editorial-note" style="margin-bottom:18px"><strong>${t("Analist Değerlendirmesi:", "Analyst Assessment:")}</strong> ${c.notes[state.lang]}</div>

      ${renderUnitBarHtml()}

      <!-- 2x3 Deep Multi-Year Charts (2019-2027) -->
      <div class="grid-2">
        <section class="card" id="ccFiscalCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Bütçe Dengesi: Kesin Gerçekleşme vs Hedef (2019–2027B)", "Fiscal Balance: Actual Outturn vs Target (2019–2027B)")}</h2><p class="card-sub" id="ccFiscalSub"></p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="ccFiscalHost"></div><div class="chart-table-box" style="display:none"></div>
          <div class="chart-footnote"><span>${t("Sarı eşkenar işaretler 2025 & 2026 başlangıç bütçe hedeflerini, çubuklar kesin gerçekleşme ve 2026T/2027B patikasını gösterir.", "Amber diamonds mark 2025 & 2026 initial budget targets; bars show actuals and 2026E/2027B path.")}</span></div>
        </section>

        <section class="card" id="ccRevExpCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Kamu Geliri vs Kamu Harcaması (2019–2027B)", "Government Revenue vs Expenditure (2019–2027B)")}</h2><p class="card-sub" id="ccRevExpSub"></p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="chart-legend-bar"><span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ${t("Gelir", "Revenue")}</span><span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> ${t("Harcama", "Expenditure")}</span></div>
          <div class="svg-host" id="ccRevExpHost"></div><div class="chart-table-box" style="display:none"></div>
          <div class="chart-footnote"><span>${t("2019–2025 kesinleşen genel devlet verisi; 2026T–2027B taralı projeksiyon/bütçe.", "2019–2025 actual general government figures; 2026E–2027B hatched forecast/budget.")}</span></div>
        </section>

        <section class="card" id="ccDebtCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Kamu Borç Stoku Patikası (2019–2027B)", "Public Debt Trajectory (2019–2027B)")} ${infoBadge("debt_gdp")}</h2><p class="card-sub" id="ccDebtSub"></p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="ccDebtHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="ccPrimCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Faiz Dışı Denge & Net Faiz Yükü (2019–2027B)", "Primary Balance & Interest Burden (2019–2027B)")} ${infoBadge("primary_bal")}</h2><p class="card-sub">${t("GSYH'ye oran (%) — Faiz dışı disiplin vs borç faizi faturası", "% of GDP — Primary discipline vs sovereign interest bill")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="ccPrimHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="ccMacroCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Büyüme, Enflasyon ve Politika Faizi (2019–2027B)", "Growth, Inflation & Policy Rate (2019–2027B)")}</h2><p class="card-sub">${t("Makro-parasal politika dengesi (%)", "Macro-monetary policy mix (%)")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="ccMacroHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="ccCaCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Cari İşlemler Dengesi (2019–2027B)", "Current Account Balance (2019–2027B)")}</h2><p class="card-sub" id="ccCaSub"></p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="ccCaHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>
      </div>

      <!-- Full 9-Year Country Annual Data Table -->
      <section class="card">
        <div class="card-head">
          <div><h2 class="card-title">${t(`${c.name.tr}: 2019–2027 Yıllık Kesin Gerçekleşme & Tahmin Tablosu`, `${c.name.en}: 2019–2027 Annual Actuals & Forecast Table`)}</h2><p class="card-sub">${t("2019–2025: Kesinleşen gerçekleşme · 2026T: Yıl içi YTD & son tahmin · 2027B: Resmî bütçe / orta vadeli program", "2019–2025: Finalized actuals · 2026E: YTD & latest track · 2027B: Official budget / medium-term plan")}</p></div>
          <div class="card-tools"><button class="pill-btn teal" id="btnDlCountryCsv">↓ CSV</button></div>
        </div>
        <div class="table-wrap" id="ccAnnualTable"></div>
      </section>
    `;

    bindInlineUnitBar(root);
    C.renderWaffle(document.getElementById("waffleGrid"), document.getElementById("waffleLegend"), c.waffle, DATA.waffleCategories, L.exp_gdp, L.gdp_usd_b, state.lang);

    const yrs = DATA.meta.years;
    const fcIdx = yrs.indexOf(DATA.meta.forecast_from);

    // 1. Fiscal Balance + Budget Target diamonds (2025 idx=6, 2026 idx=7)
    const fiscS = transformSeries(c, "fiscal_bal");
    document.getElementById("ccFiscalSub").textContent = `${t("Birim:", "Unit:")} ${fiscS.unit}`;
    const tDots = state.unit === "pct_gdp" ? yrs.map((y) => (y === 2025 ? fa.y2025_budget : y === 2026 ? fa.y2026_budget : null)) : null;
    const fiscSvg = C.renderBarChart(document.getElementById("ccFiscalHost"), { labels: yrs, values: fiscS.values, targetDots: tDots, unit: fiscS.unit, diverging: true, posColor: "#0b5d63", negColor: "#c8102e", forecastFromIdx: fcIdx, dec: fiscS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccFiscalCard"), () => fiscSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Bütçe Dengesi", "Fiscal Balance")} (${fiscS.unit})`], rows: yrs.map((y, i) => [y, fiscS.values[i]]) }), `${c.code.toLowerCase()}-butce-dengesi`, { title: `${c.name[state.lang]}: ${t("Bütçe Dengesi (2019–2027B)", "Fiscal Balance (2019–2027B)")}`, sub: fiscS.unit });

    // 2. Revenue vs Expenditure Grouped Bars
    const revS = transformSeries(c, "rev_gdp"), expS = transformSeries(c, "exp_gdp");
    document.getElementById("ccRevExpSub").textContent = `${t("Birim:", "Unit:")} ${revS.unit}`;
    const revExpSvg = C.renderGroupedBarChart(document.getElementById("ccRevExpHost"), {
      labels: yrs, series: [{ name: t("Kamu Geliri", "Revenue"), color: "#0b5d63", values: revS.values }, { name: t("Kamu Harcaması", "Expenditure"), color: "#c8102e", values: expS.values }],
      unit: revS.unit, dec: revS.dec, lang: state.lang, forecastFromIdx: fcIdx
    });
    attachChartTools(document.getElementById("ccRevExpCard"), () => revExpSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Gelir", "Rev")} (${revS.unit})`, `${t("Harcama", "Exp")} (${expS.unit})`], rows: yrs.map((y, i) => [y, revS.values[i], expS.values[i]]) }), `${c.code.toLowerCase()}-gelir-harcama`, { title: `${c.name[state.lang]}: ${t("Kamu Geliri vs Harcaması", "Revenue vs Expenditure")}`, sub: revS.unit });

    // 3. Debt Trajectory
    const debtS = transformSeries(c, "debt_gdp");
    document.getElementById("ccDebtSub").textContent = `${t("Birim:", "Unit:")} ${debtS.unit}`;
    const debtSvg = C.renderBarChart(document.getElementById("ccDebtHost"), { labels: yrs, values: debtS.values, unit: debtS.unit, color: "#c8102e", forecastFromIdx: fcIdx, dec: debtS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccDebtCard"), () => debtSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Kamu Borcu", "Public Debt")} (${debtS.unit})`], rows: yrs.map((y, i) => [y, debtS.values[i]]) }), `${c.code.toLowerCase()}-kamu-borcu`, { title: `${c.name[state.lang]}: ${t("Kamu Borç Stoku", "Public Debt")}`, sub: debtS.unit });

    // 4. Primary Balance & Interest Cost
    const primSeries = [
      { name: t("Faiz Dışı Denge", "Primary Balance"), shortName: t("F.Dışı", "Primary"), color: "#0b5d63", values: c.series.primary_bal },
      { name: t("Net Faiz Yükü", "Interest Cost"), shortName: t("Faiz", "Interest"), color: "#d97706", values: c.series.interest_gdp }
    ];
    const primSvg = C.renderLineChart(document.getElementById("ccPrimHost"), { labels: yrs, series: primSeries, unit: "% GSYH", dec: 1, lang: state.lang, refLine: 0, forecastFromIdx: fcIdx, height: 275 });
    attachChartTools(document.getElementById("ccPrimCard"), () => primSvg, () => ({ headers: [t("Yıl", "Year"), t("Faiz Dışı (%)", "Primary (%)"), t("Faiz Gideri (%)", "Interest (%)")], rows: yrs.map((y, i) => [y, c.series.primary_bal[i], c.series.interest_gdp[i]]) }), `${c.code.toLowerCase()}-faiz-disi`, { title: `${c.name[state.lang]}: ${t("Faiz Dışı Denge & Faiz Yükü", "Primary Balance & Interest")}` });

    // 5. Macro-Monetary
    const macroSeries = [
      { name: t("Reel Büyüme", "Real Growth"), shortName: t("Büyüme", "Growth"), color: "#0b5d63", values: c.series.gdp_growth },
      { name: t("TÜFE Enflasyon", "CPI Inflation"), shortName: t("TÜFE", "CPI"), color: "#c8102e", values: c.series.cpi },
      { name: t("Politika Faizi", "Policy Rate"), shortName: t("Faiz", "Policy"), color: "#1d4ed8", values: c.series.policy_rate }
    ];
    const macroSvg = C.renderLineChart(document.getElementById("ccMacroHost"), { labels: yrs, series: macroSeries, unit: "%", dec: 1, lang: state.lang, refLine: 0, forecastFromIdx: fcIdx, height: 275 });
    attachChartTools(document.getElementById("ccMacroCard"), () => macroSvg, () => ({ headers: [t("Yıl", "Year"), t("Büyüme %", "Growth %"), t("TÜFE %", "CPI %"), t("Faiz %", "Policy %")], rows: yrs.map((y, i) => [y, c.series.gdp_growth[i], c.series.cpi[i], c.series.policy_rate[i]]) }), `${c.code.toLowerCase()}-makro`, { title: `${c.name[state.lang]}: ${t("Büyüme, Enflasyon ve Politika Faizi", "Growth, CPI & Policy Rate")}` });

    // 6. Current Account
    const caS = transformSeries(c, "ca_gdp");
    document.getElementById("ccCaSub").textContent = `${t("Birim:", "Unit:")} ${caS.unit}`;
    const caSvg = C.renderBarChart(document.getElementById("ccCaHost"), { labels: yrs, values: caS.values, unit: caS.unit, diverging: true, posColor: "#0b5d63", negColor: "#d97706", forecastFromIdx: fcIdx, dec: caS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccCaCard"), () => caSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Cari Denge", "Current Account")} (${caS.unit})`], rows: yrs.map((y, i) => [y, caS.values[i]]) }), `${c.code.toLowerCase()}-cari-denge`, { title: `${c.name[state.lang]}: ${t("Cari Denge", "Current Account")}`, sub: caS.unit });

    // Full 9-year annual table
    const annualRows = [
      [t("Nominal GSYH ($ mr)", "Nominal GDP ($B)"), c.series.gdp_usd_b, 0],
      [t("Reel GSYH Büyümesi (%)", "Real GDP Growth (%)"), c.series.gdp_growth, 1],
      [t("TÜFE Enflasyon (%)", "CPI Inflation (%)"), c.series.cpi, 1],
      [t("Politika Faizi (%)", "Policy Rate (%)"), c.series.policy_rate, 2],
      [t("Kamu Geliri (% GSYH)", "Govt Revenue (% GDP)"), c.series.rev_gdp, 1],
      [t("Kamu Harcaması (% GSYH)", "Govt Expenditure (% GDP)"), c.series.exp_gdp, 1],
      [t("Bütçe Dengesi (% GSYH)", "Fiscal Balance (% GDP)"), c.series.fiscal_bal, 1],
      [t("Faiz Dışı Denge (% GSYH)", "Primary Balance (% GDP)"), c.series.primary_bal, 1],
      [t("Faiz Gideri (% GSYH)", "Interest Cost (% GDP)"), c.series.interest_gdp, 1],
      [t("Kamu Borcu (% GSYH)", "Public Debt (% GDP)"), c.series.debt_gdp, 1],
      [t("Cari Denge (% GSYH)", "Current Account (% GDP)"), c.series.ca_gdp, 1]
    ];
    document.getElementById("ccAnnualTable").innerHTML = `<table class="g20-table"><thead><tr><th class="sticky-col">${t("Gösterge", "Indicator")}</th>${yrs.map((y, i) => `<th class="num">${y}${i === 7 ? "T" : i === 8 ? "B" : ""}</th>`).join("")}</tr></thead><tbody>${annualRows.map(([lbl, arr, dec]) => `<tr><td class="sticky-col"><strong>${lbl}</strong></td>${arr.map((v) => `<td class="num">${fmt(v, dec)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

    document.getElementById("btnDlCountryCsv").addEventListener("click", () => {
      C.downloadCsv([t("Gösterge", "Indicator"), ...yrs.map((y, i) => `${y}${i === 7 ? "T" : i === 8 ? "B" : ""}`)], annualRows.map(([lbl, arr]) => [lbl, ...arr]), `${c.code.toLowerCase()}-2019-2027`);
      showToast(t("Ülke verisi CSV indirildi", "Country CSV downloaded"));
    });
    document.getElementById("countryPicker").addEventListener("change", (e) => navigate(`ulke/${e.target.value}`));
    document.getElementById("btnCompareThis").addEventListener("click", () => {
      if (!state.compareCodes.includes(c.code)) state.compareCodes = [c.code, ...state.compareCodes.slice(0, 3)];
      navigate("kiyasla");
    });
    document.getElementById("btnGoAct").addEventListener("click", () => navigate("gerceklesme"));
    document.getElementById("btnCopyCountryLink").addEventListener("click", copyCurrentLink);
  }

  /* =========================================================================
     VIEW 4: DÖNGÜ SAATİ & ÖNCÜ GÖSTERGELER (COLLISION-FREE CYCLE RADAR)
     ========================================================================= */
  function renderCycleView(root) {
    const groups = { exp: [], rec: [], slo: [], con: [] };
    DATA.countries.forEach((c) => groups[cyclePhase(c).key].push(c));

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">${t("ÖNCÜ GÖSTERGE & PARA POLİTİKASI RADARI", "LEADING CYCLE & MONETARY RADAR")}</div>
        <h1 class="editorial-h1">${t("G20 İş Döngüsü Saati: Büyüme ivmesi, getiri eğrisi ve reel faiz ayrışması", "G20 Business Cycle Clock: Leading momentum, yield curves & real rate divergence")}</h1>
        <p class="hero-lead">${t("OECD Bileşik Öncü Göstergesi (CLI), 3 aylık ivme, imalat PMI, 10Y–2Y tahvil eğrisi ve reel politika faizleriyle 20 G20 ekonomisinin döngüsel konumu.", "Real-time cyclical positioning of all 20 G20 economies via OECD CLI level & momentum, PMI, 10Y–2Y curve spreads, and ex-post real policy rates.")}</p>
      </section>

      <section class="card" id="clockCard">
        <div class="card-head">
          <div><h2 class="card-title">${t("4 Kadranlı G20 Döngü Saati (Aralık 2026)", "4-Quadrant G20 Cycle Clock (Dec 2026)")} ${infoBadge("cli")}</h2><p class="card-sub">${t("Daire boyutu nominal GSYH ile orantılıdır. Detaylı karne için herhangi bir ülkeye tıklayın.", "Bubble size scales with nominal GDP. Click any country bubble or label to inspect its dossier.")}</p></div>
          <div class="card-tools"><button class="pill-btn" data-act="png">↓ PNG</button></div>
        </div>
        <div class="svg-host" id="clockHost"></div>
      </section>

      <div class="grid-4">
        ${[
          { k: "exp", title: t("Genişleme", "Expansion"), cls: "st-exp", desc: t("CLI ≥ 100 ve İvme ≥ 0", "CLI ≥ 100 & Mom ≥ 0") },
          { k: "rec", title: t("Toparlanma", "Recovery"), cls: "st-rec", desc: t("CLI < 100 ve İvme ≥ 0", "CLI < 100 & Mom ≥ 0") },
          { k: "slo", title: t("Yavaşlama", "Slowdown"), cls: "st-slo", desc: t("CLI ≥ 100 ve İvme < 0", "CLI ≥ 100 & Mom < 0") },
          { k: "con", title: t("Daralma / Soğuma", "Contraction"), cls: "st-con", desc: t("CLI < 100 ve İvme < 0", "CLI < 100 & Mom < 0") }
        ].map((q) => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><span class="status-pill ${q.cls}">${q.title}</span><strong class="num">${groups[q.k].length}</strong></div>
            <div style="font-size:.74rem;color:var(--muted);margin-bottom:10px">${q.desc}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px">${groups[q.k].length ? groups[q.k].map((c) => `<button type="button" class="quick-chip" data-jump="${c.code}">${flag(c.code, 15)} ${c.name[state.lang]}</button>`).join("") : `<span style="color:var(--muted)">—</span>`}</div>
          </div>
        `).join("")}
      </div>

      <div class="grid-2">
        <section class="card" id="pulseScoreCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Bileşik Öncü Nabız Skoru", "Composite Leading Pulse Score")} ${infoBadge("lead_score", true)}</h2><p class="card-sub">${t("CLI (%45) + PMI (%35) + Getiri Eğrisi (%20) ağırlıklı skor", "Weighted CLI (45%) + PMI (35%) + Yield Curve (20%)")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="pulseScoreHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="realRateCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Ex-Post Reel Politika Faizi Sıralaması", "Ex-Post Real Policy Rate Ranking")} ${infoBadge("real_rate", true)}</h2><p class="card-sub">${t("Merkez bankası politika faizi − Manşet TÜFE (Aralık 2026)", "Central bank policy rate minus Headline CPI (Dec 2026)")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="realRateHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>
      </div>
    `;

    const clockSvg = C.renderCycleClock(document.getElementById("clockHost"), DATA.countries, state.lang, (code) => navigate(`ulke/${code}`));
    document.querySelector("#clockCard [data-act='png']").addEventListener("click", () => C.exportSvgToPng(clockSvg, "g20-dongu-saati", { title: t("4 Kadranlı G20 İş Döngüsü Saati (Aralık 2026)", "4-Quadrant G20 Business Cycle Clock (Dec 2026)") }));

    const scoreItems = DATA.countries.map((c) => ({ code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: leadingScore(c), sub: `CLI: ${fmt(c.latest.cli, 1)} · PMI: ${fmt(c.latest.pmi, 1)} · 10Y-2Y: ${spreadBps(c)} bp` })).sort((a, b) => b.value - a.value);
    const scoreSvg = C.renderHorizontalBars(document.getElementById("pulseScoreHost"), scoreItems, { unit: "", dec: 0, lang: state.lang, diverging: true, signed: true, posColor: "#0b5d63", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("pulseScoreCard"), () => scoreSvg, () => ({ headers: [t("Ülke", "Country"), t("Öncü Skor", "Pulse Score")], rows: scoreItems.map((x) => [x.label, x.value]) }), "g20-oncu-skor", { title: t("G20 Bileşik Öncü Nabız Skoru", "G20 Composite Leading Pulse Score") });

    const realItems = DATA.countries.map((c) => ({ code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: realRate(c), sub: `${t("Faiz", "Rate")}: %${fmt(c.latest.policy_rate, 2)} · ${t("TÜFE", "CPI")}: %${fmt(c.latest.cpi, 1)}` })).sort((a, b) => b.value - a.value);
    const realSvg = C.renderHorizontalBars(document.getElementById("realRateHost"), realItems, { unit: "%", dec: 1, lang: state.lang, diverging: true, signed: true, posColor: "#0b5d63", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("realRateCard"), () => realSvg, () => ({ headers: [t("Ülke", "Country"), t("Reel Faiz (%)", "Real Rate (%)")], rows: realItems.map((x) => [x.label, x.value]) }), "g20-reel-faiz", { title: t("G20 Ex-Post Reel Politika Faizi (%)", "G20 Ex-Post Real Policy Rate (%)") });

    root.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => navigate(`ulke/${b.dataset.jump}`)));
  }

  /* =========================================================================
     VIEW 5: ÇOKLU ÜLKE KIYASLA (4-COUNTRY PEER COMPARATOR + PRESETS + URL)
     ========================================================================= */
  function renderCompareView(root) {
    const palette = ["#c8102e", "#0b5d63", "#1d4ed8", "#d97706"];
    const metrics = [
      { key: "fiscal_bal", label: t("Bütçe Dengesi", "Fiscal Balance") },
      { key: "debt_gdp", label: t("Kamu Borç Stoku", "Public Debt") },
      { key: "primary_bal", label: t("Faiz Dışı Denge", "Primary Balance") },
      { key: "rev_gdp", label: t("Kamu Geliri", "Government Revenue") },
      { key: "exp_gdp", label: t("Kamu Harcaması", "Government Expenditure") },
      { key: "interest_gdp", label: t("Faiz Gideri (% GSYH)", "Interest Cost (% GDP)") },
      { key: "gdp_growth", label: t("Reel GSYH Büyümesi", "Real GDP Growth") },
      { key: "cpi", label: t("TÜFE Enflasyon", "CPI Inflation") },
      { key: "policy_rate", label: t("Politika Faizi", "Policy Rate") },
      { key: "gdp_usd_b", label: t("Nominal GSYH", "Nominal GDP") },
      { key: "ca_gdp", label: t("Cari Denge", "Current Account") },
      { key: "cli", label: t("Öncü Gösterge (CLI)", "Leading Indicator (CLI)") }
    ];
    const presets = [
      { label: t("Yüksek Borçlu G7", "High-Debt G7"), codes: ["USA", "JPN", "ITA", "FRA"], m: "debt_gdp" },
      { label: t("Yüksek Faizli EM", "High-Rate EM"), codes: ["TUR", "BRA", "ARG", "RUS"], m: "fiscal_bal" },
      { label: t("Avrupa Mali Kuralı", "European Fiscal Rules"), codes: ["DEU", "FRA", "ITA", "GBR"], m: "fiscal_bal" },
      { label: t("Asya Devleri", "Asian Giants"), codes: ["CHN", "IND", "KOR", "IDN"], m: "gdp_growth" }
    ];

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">${t("ÇOKLU ÜLKE KIYASLAMA", "MULTI-COUNTRY PEER COMPARATOR")}</div>
        <h1 class="editorial-h1">${t("4 G20 ekonomisini 2019–2027 gerçekleşme ve bütçe serilerinde yan yana kıyaslayın", "Compare up to 4 G20 economies across 2019–2027 actuals & budget tracks")}</h1>
        <p class="hero-lead">${t("Hazır analitik grupları tek tıkla yükleyin veya kendi 4 ülkenizi seçip birim çubuğuyla (% GSYH, Milyar USD, Kişi Başı, Endeks) paylaşılabilir link üretin.", "Load a curated research peer group or select up to 4 countries across 12 fiscal and macro series with instant unit conversion and shareable URLs.")}</p>
        <div class="meta-actions">
          <span>${t("Hazır Kıyaslamalar:", "Research Presets:")}</span>
          ${presets.map((p, i) => `<button type="button" class="quick-chip" data-preset="${i}">${p.label}</button>`).join("")}
          <button type="button" class="pill-btn teal" id="btnShareCmp">${t("Kıyaslama Linkini Kopyala", "Copy Shareable Link")}</button>
        </div>
      </section>

      ${renderUnitBarHtml()}

      <section class="card" id="cmpCard">
        <div class="card-head">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <select id="cmpMetricSel" class="ui-select">${metrics.map((m) => `<option value="${m.key}" ${m.key === state.compareMetric ? "selected" : ""}>${m.label}</option>`).join("")}</select>
            ${[0, 1, 2, 3].map((idx) => `<select class="ui-select cmp-country-sel" data-slot="${idx}" style="border-left:4px solid ${palette[idx]}">${idx >= 2 ? `<option value="">— ${t("Yok", "None")} —</option>` : ""}${DATA.countries.map((x) => `<option value="${x.code}" ${state.compareCodes[idx] === x.code ? "selected" : ""}>${x.code} — ${x.name[state.lang]}</option>`).join("")}</select>`).join("")}
          </div>
          <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
        </div>
        <div class="svg-host" id="cmpChartHost"></div><div class="chart-table-box" style="display:none"></div>
      </section>

      <section class="card">
        <div class="card-head"><h2 class="card-title">${t("Seçili Ülkeler: Bütçe, Gerçekleşme ve Risk Karnesi", "Selected Economies: Budget, Actuals & Sovereign Risk Scorecard")}</h2></div>
        <div class="table-wrap" id="cmpScoreTable"></div>
      </section>
    `;

    bindInlineUnitBar(root);
    const selected = state.compareCodes.filter(Boolean).map((code, i) => ({ c: getCountry(code), color: palette[i] }));
    const yrs = DATA.meta.years;
    const fcIdx = yrs.indexOf(DATA.meta.forecast_from);
    const firstTrans = transformSeries(selected[0].c, state.compareMetric);
    const lineSeries = selected.map(({ c, color }) => ({
      name: `${c.code} · ${c.name[state.lang]}`, shortName: c.code, color,
      values: transformSeries(c, state.compareMetric).values
    }));
    const cmpSvg = C.renderLineChart(document.getElementById("cmpChartHost"), {
      labels: yrs, series: lineSeries, unit: firstTrans.unit, dec: firstTrans.dec, lang: state.lang,
      height: 335, forecastFromIdx: fcIdx,
      refLine: state.compareMetric === "cli" ? 100 : (["fiscal_bal", "primary_bal", "ca_gdp"].includes(state.compareMetric) ? 0 : null)
    });
    const mLabel = (metrics.find((m) => m.key === state.compareMetric) || metrics[0]).label;
    attachChartTools(document.getElementById("cmpCard"), () => cmpSvg, () => ({ headers: [t("Yıl", "Year"), ...lineSeries.map((s) => s.name)], rows: yrs.map((y, i) => [y, ...lineSeries.map((s) => s.values[i])]) }), `g20-kiyasla-${state.compareMetric}`, { title: `G20 ${t("Kıyaslama", "Comparison")}: ${mLabel}`, sub: firstTrans.unit });

    const scoreRows = [
      [t("Kredi Notu (S&P / Moody's)", "Credit Rating (S&P / Moody's)"), (c) => `${c.sovereign.sp} / ${c.sovereign.moodys} (${c.sovereign.outlook})`],
      [t("2025 Kesin Bütçe Dengesi", "2025 Final Fiscal Balance"), (c) => signedFmt(c.fiscal_actuals.y2025_act.bal, 1) + "%"],
      [t("2026 Bütçe Hedefi → 2026T", "2026 Plan → 2026E Track"), (c) => `${signedFmt(c.fiscal_actuals.y2026_budget, 1)}% → ${signedFmt(c.fiscal_actuals.y2026_est, 1)}% (${signedFmt(c.fiscal_actuals.y2026_dev_pp, 1)}p)`],
      [t("2026 Fiilî Hazine Dengesi (YTD)", "2026 Actual Treasury Balance"), (c) => `${c.fiscal_actuals.ytd.bal_local} (${t(c.fiscal_actuals.ytd.period_tr, c.fiscal_actuals.ytd.period_en)})`],
      [t("2027 Bütçe Hedefi", "2027 Budget Target"), (c) => signedFmt(c.fiscal_actuals.y2027_budget, 1) + "%"],
      [t("Faiz Dışı Denge (% GSYH)", "Primary Balance (% GDP)"), (c) => signedFmt(c.latest.primary_bal, 1) + "%"],
      [t("Kamu Borcu (% GSYH)", "Public Debt (% GDP)"), (c) => fmt(c.latest.debt_gdp, 1) + "%"],
      [t("Faiz Gideri / Kamu Geliri", "Debt Interest / Revenue"), (c) => fmt(c.latest.interest_rev, 1) + "%"],
      [t("r − g_nom Farkı", "r − g_nom Differential"), (c) => `${signedFmt(rMinusG(c), 1)} p`],
      [t("Ort. Borç Vadesi / Döviz Payı", "Avg Maturity / FX Debt"), (c) => `${fmt(c.sovereign.avg_maturity_yr, 1)} ${t("yıl", "yr")} / %${fmt(c.sovereign.fx_debt_pct, 1)}`],
      [t("Politika Faizi / Reel Faiz", "Policy / Real Rate"), (c) => `%${fmt(c.latest.policy_rate, 2)} (${signedFmt(realRate(c), 1)}%)`],
      [t("10Y Tahvil / 10Y–2Y Spread", "10Y Yield / 10Y–2Y"), (c) => `%${fmt(c.latest.y10, 2)} (${spreadBps(c) >= 0 ? "+" : ""}${spreadBps(c)} bp)`],
      [t("Reel Büyüme / TÜFE", "Real Growth / CPI"), (c) => `%${fmt(c.latest.gdp_growth, 1)} / %${fmt(c.latest.cpi, 1)}`]
    ];
    document.getElementById("cmpScoreTable").innerHTML = `<table class="g20-table"><thead><tr><th class="sticky-col">${t("Gösterge", "Indicator")}</th>${selected.map(({ c, color }) => `<th class="num" style="border-top:3px solid ${color}">${flag(c.code, 16)} ${c.name[state.lang]}</th>`).join("")}</tr></thead><tbody>${scoreRows.map(([lbl, fn]) => `<tr><td class="sticky-col"><strong>${lbl}</strong></td>${selected.map(({ c }) => `<td class="num">${fn(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

    const syncCompareUrl = () => {
      const qs = `c=${state.compareCodes.filter(Boolean).join(",")}&m=${state.compareMetric}&u=${state.unit}`;
      history.replaceState(null, "", `#kiyasla?${qs}`);
    };
    syncCompareUrl();

    document.getElementById("cmpMetricSel").addEventListener("change", (e) => { state.compareMetric = e.target.value; renderCompareView(root); });
    document.querySelectorAll(".cmp-country-sel").forEach((sel) => sel.addEventListener("change", () => { state.compareCodes[Number(sel.dataset.slot)] = sel.value; renderCompareView(root); }));
    document.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => {
      const p = presets[Number(b.dataset.preset)];
      state.compareCodes = [...p.codes];
      state.compareMetric = p.m;
      renderCompareView(root);
    }));
    document.getElementById("btnShareCmp").addEventListener("click", copyCurrentLink);
  }

  /* =========================================================================
     VIEW 6: YÖNTEM, SÖZLÜK & AÇIK VERİ
     ========================================================================= */
  function renderMethodView(root) {
    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">${t("EPİSTEMİK ŞEFFAFLIK & AÇIK VERİ", "METHODOLOGY & OPEN DATA")}</div>
        <h1 class="editorial-h1">${t("Veri Kaynakları, Gerçekleşme Metodolojisi ve Açık Veri İndirme", "Official Sources, Actuals Methodology & Open Data Exports")}</h1>
        <p class="hero-lead">${t("Platform sıfır dış çalışma bağımlılığıyla çalışır; tüm bütçe gerçekleşmeleri, IMF genel devlet serileri ve ulusal hazine bültenleri kapsam farklarıyla birlikte belgelenir.", "Built as a zero-dependency static observatory where IMF harmonized general government series and national Treasury YTD execution data are transparently reconciled.")}</p>
      </section>
      <div class="grid-2">
        <section class="card">
          <h2 class="card-title" style="margin-bottom:12px">${t("Birincil Resmî Veri Kaynakları", "Primary Official Data Sources")}</h2>
          <ul style="padding-left:18px;margin:0;line-height:1.85;font-size:.88rem">${DATA.meta.sources.map((s) => `<li><strong>${s.id}:</strong> <a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></li>`).join("")}</ul>
          <div class="editorial-note" style="margin-top:14px">
            <strong>${t("Kapsam ve Tanım Farkları (Kritik Metodoloji Notu):", "Scope & Perimeter Notes:")}</strong>
            ${t("Uluslararası kıyaslamalarda (GSYH oranları ve 2019–2027 serileri) IMF WEO/Fiscal Monitor 'Genel Devlet' (merkezi + eyalet/yerel + sosyal güvenlik) tanımı esastır. Yıl içi (YTD) yerel para birimi gerçekleşme kutuları ise doğrudan ulusal hazinelerin (ABD MTS federal bütçe, Hindistan CGA merkezi bütçe, Türkiye HMB Muhasebat merkezi yönetim, Çin MoF genel kamu bütçesi, İngiltere ONS PSNB, Destatis/ISTAT) yayımladığı en güncel fiilî raporları verir. Türkiye verileri Kamu Hesabı (14 Aralık 2026) ile %100 senkrondur.", "Cross-country % of GDP ratios follow the IMF WEO/Fiscal Monitor General Government definition (central + subnational + social security). YTD local-currency execution boxes report the latest official national Treasury releases (US MTS federal, India CGA Union, Türkiye HMB central govt, China MoF, UK ONS, Destatis/ISTAT). Türkiye data is 100% synced with Kamu Hesabı.")}
          </div>
        </section>
        <section class="card">
          <h2 class="card-title" style="margin-bottom:12px">${t("Açık Veri İndirme & Canlı IMF API Senkronizasyonu", "Open Data Exports & Live IMF API Refresh")}</h2>
          <p style="font-size:.87rem;color:var(--ink-2);margin-top:0">${t("Tüm 20 ekonomi için 2019–2027 serilerini, bütçe hedeflerini, 2025–2026 gerçekleşmelerini ve ülke kredi notlarını tek tıkla JSON veya CSV olarak indirebilir, veya Python betiğiyle IMF/Dünya Bankası/BIS API'lerinden otomatik güncelleyebilirsiniz.", "Download the full 20-country dataset (2019–2027 series, budget targets, 2025–2026 actuals, and credit ratings) as JSON/CSV or run the zero-dependency Python pipeline.")}</p>
          <pre style="background:var(--surface-2);padding:11px 13px;border-radius:8px;overflow:auto;font-size:.79rem;font-family:var(--mono);border:1px solid var(--border)">python scripts/fetch_g20_data.py</pre>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
            <button class="pill-btn teal" id="btnMethodLive">↻ ${t("Canlı IMF DataMapper Senkronize Et", "Sync Live IMF DataMapper")}</button>
            <button class="pill-btn" id="btnMethodJson">↓ g20_data.json</button>
            <button class="pill-btn" id="btnMethodCsv">↓ ${t("Gerçekleşme & Risk (CSV)", "Actuals & Risk (CSV)")}</button>
          </div>
        </section>
      </div>
      <section class="card">
        <h2 class="card-title" style="margin-bottom:14px">${t("Ekonomi ve Maliye Sözlüğü", "Public Finance & Macro Glossary")}</h2>
        <div class="grid-2">${Object.entries(DATA.glossary).map(([k, g]) => `<div style="padding:12px 14px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"><div style="font-weight:700;margin-bottom:4px;color:var(--ink)">${state.lang === "tr" ? g.title_tr : g.title_en}</div><div style="font-size:.83rem;color:var(--ink-2)">${state.lang === "tr" ? g.body_tr : g.body_en}</div></div>`).join("")}</div>
      </section>
    `;
    document.getElementById("btnMethodLive").addEventListener("click", tryLiveBrowserSync);
    document.getElementById("btnMethodJson").addEventListener("click", downloadFullJson);
    document.getElementById("btnMethodCsv").addEventListener("click", downloadActualsCsv);
  }

  /* ---------- Live IMF Sync & Downloads ---------- */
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
          DATA.meta.years.forEach((yr, idx) => {
            if (typeof sMap[String(yr)] === "number") { c.series[localKey][idx] = +sMap[String(yr)].toFixed(2); updated++; }
          });
          if (typeof sMap["2026"] === "number") c.latest[localKey] = +sMap["2026"].toFixed(2);
        });
      }
      if (updated > 0) { showToast(t(`Canlı IMF senkronizasyonu tamam: ${updated} nokta güncellendi.`, `Live IMF sync complete: ${updated} points updated.`)); renderApp(); }
      else showToast(t("API yanıt vermedi; gömülü güncel resmî veri kullanılıyor.", "API unreachable; using embedded latest data."));
    } catch (_err) {
      showToast(t("Tarayıcı CORS kısıtı nedeniyle canlı çekim engellendi. GitHub Actions güncel tutar.", "Blocked by browser CORS. GitHub Actions keeps data refreshed."));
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
    const headers = ["ISO3", "Country", "SP_Rating", "GDP_USD_B", "Act2025_PctGDP", "Plan2026_PctGDP", "Track2026_PctGDP", "Dev2026_pp", "Plan2027_PctGDP", "Debt_PctGDP", "Int_PctRev", "PolicyRate", "RealRate", "CPI", "Growth", "CLI", "PMI"];
    const rows = DATA.countries.map((c) => [c.code, c.name[state.lang], c.sovereign.sp, c.latest.gdp_usd_b, c.fiscal_actuals.y2025_act.bal, c.fiscal_actuals.y2026_budget, c.fiscal_actuals.y2026_est, c.fiscal_actuals.y2026_dev_pp, c.fiscal_actuals.y2027_budget, c.latest.debt_gdp, c.latest.interest_rev, c.latest.policy_rate, realRate(c), c.latest.cpi, c.latest.gdp_growth, c.latest.cli, c.latest.pmi]);
    C.downloadCsv(headers, rows, `g20-matris-${DATA.meta.updated_at}`);
    showToast(t("G20 matrisi CSV indirildi", "G20 matrix CSV downloaded"));
  }
  function downloadActualsCsv() {
    const headers = ["ISO3", "Country", "FiscalYear", "2024_Act", "2025_Plan", "2025_Act", "2026_Plan", "2026_Track", "2026_Dev_pp", "2027_Plan", "YTD_Period", "YTD_Rev", "YTD_Exp", "YTD_Bal", "Exec_Pct", "SP", "Moodys", "Fitch", "AvgMat_Yr", "FXDebt_Pct"];
    const rows = DATA.countries.map((c) => {
      const fa = c.fiscal_actuals, s = c.sovereign;
      return [c.code, c.name[state.lang], t(fa.fiscal_year_tr, fa.fiscal_year_en), fa.y2024_act.bal, fa.y2025_budget, fa.y2025_act.bal, fa.y2026_budget, fa.y2026_est, fa.y2026_dev_pp, fa.y2027_budget, t(fa.ytd.period_tr, fa.ytd.period_en), fa.ytd.rev_local, fa.ytd.exp_local, fa.ytd.bal_local, fa.ytd.exec_pct, s.sp, s.moodys, s.fitch, s.avg_maturity_yr, s.fx_debt_pct];
    });
    C.downloadCsv(headers, rows, `g20-butce-gerceklesme-${DATA.meta.updated_at}`);
    showToast(t("Bütçe & Gerçekleşme CSV indirildi", "Budget & Actuals CSV downloaded"));
  }
  function copyCurrentLink() {
    if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).then(() => showToast(t("Bağlantı kopyalandı", "Link copied")));
    else showToast(window.location.href);
  }

  /* ---------- Search Modal ---------- */
  function openSearchModal() {
    const modal = document.getElementById("searchModal");
    modal.classList.add("open");
    const inp = document.getElementById("modalSearchInput");
    inp.value = "";
    renderModalResults("");
    setTimeout(() => inp.focus(), 20);
  }
  function closeSearchModal() { document.getElementById("searchModal").classList.remove("open"); }
  function renderModalResults(q) {
    const box = document.getElementById("modalResults"), term = q.trim().toLowerCase(), items = [];
    DATA.countries.forEach((c) => {
      const hay = `${c.code} ${c.name.tr} ${c.name.en} ${c.centralBank.tr} ${c.sovereign.sp} ${c.currency}`.toLowerCase();
      if (!term || hay.includes(term)) {
        items.push({
          title: `${flag(c.code, 16)} ${c.name[state.lang]} (${c.code}) · ${c.sovereign.sp}`,
          sub: `${t("2026 YTD", "2026 YTD")}: ${c.fiscal_actuals.ytd.bal_local} · ${t("Borç", "Debt")}: %${fmt(c.latest.debt_gdp, 1)} · ${c.centralBank[state.lang]}`,
          go: () => navigate(`ulke/${c.code}`)
        });
      }
    });
    [
      { id: "genel", tr: "G20 Genel Bakış & Koroplet Harita", en: "G20 Overview & Choropleth Map" },
      { id: "gerceklesme", tr: "Bütçe Hedefleri, YTD Gerçekleşmeler & Ülke Riski", en: "Budget Targets, YTD Actuals & Sovereign Risk" },
      { id: "dongu", tr: "4 Kadranlı G20 Döngü Saati", en: "4-Quadrant G20 Cycle Clock" },
      { id: "kiyasla", tr: "Çoklu Ülke Kıyaslama", en: "Multi-Country Comparator" },
      { id: "yontem", tr: "Yöntem, Sözlük & Açık Veri", en: "Methodology & Open Data" }
    ].forEach((tl) => {
      if (!term || tl.tr.toLowerCase().includes(term) || tl.en.toLowerCase().includes(term)) {
        items.push({ title: `↗ ${tl[state.lang]}`, sub: t("Analiz Bölümü", "Analysis View"), go: () => navigate(tl.id) });
      }
    });
    box.innerHTML = items.slice(0, 14).map((it, i) => `<button type="button" class="modal-item" data-midx="${i}"><div><div style="font-weight:600;display:flex;align-items:center;gap:6px">${it.title}</div><div class="modal-item-sub">${it.sub}</div></div><span style="color:var(--muted);font-size:.8rem">↵</span></button>`).join("") || `<div style="padding:14px;color:var(--muted);font-size:.86rem">${t("Sonuç bulunamadı", "No results")}</div>`;
    box.querySelectorAll("[data-midx]").forEach((b) => b.addEventListener("click", () => { closeSearchModal(); items[Number(b.dataset.midx)].go(); }));
  }

  /* ---------- Routing & Chrome ---------- */
  function parseHash() {
    const full = (window.location.hash || "#genel").replace(/^#\/?/, "");
    const [pathPart, qsPart] = full.split("?");
    const [v, arg] = pathPart.split("/");
    if (v === "ulke") {
      state.view = "ulke";
      if (arg && DATA.countries.some((c) => c.code === arg.toUpperCase())) state.country = arg.toUpperCase();
    } else if (["genel", "gerceklesme", "dongu", "kiyasla", "yontem"].includes(v)) {
      state.view = v;
    } else {
      state.view = "genel";
    }
    if (qsPart && state.view === "kiyasla") {
      const sp = new URLSearchParams(qsPart);
      if (sp.get("c")) {
        const parsed = sp.get("c").split(",").map((x) => x.trim().toUpperCase()).filter((x) => DATA.countries.some((cc) => cc.code === x)).slice(0, 4);
        if (parsed.length >= 1) state.compareCodes = [parsed[0], parsed[1] || "USA", parsed[2] || "", parsed[3] || ""];
      }
      if (sp.get("m")) state.compareMetric = sp.get("m");
      if (sp.get("u") && ["pct_gdp", "usd_b", "per_capita", "index_100"].includes(sp.get("u"))) state.unit = sp.get("u");
    }
  }
  function navigate(hash) { window.location.hash = "#" + hash; }

  function renderChrome() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.lang = state.lang;
    const navMap = {
      genel: t("Genel Bakış", "Overview"),
      gerceklesme: t("Bütçe & Gerçekleşme", "Budgets & Actuals"),
      ulke: t("Ülke Karnesi", "Country Dossier"),
      dongu: t("Döngü Saati", "Cycle Clock"),
      kiyasla: t("Ülke Kıyasla", "Compare"),
      yontem: t("Yöntem & Veri", "Method & Data")
    };
    document.querySelectorAll(".nav-btn[data-view]").forEach((b) => {
      b.textContent = navMap[b.dataset.view];
      b.classList.toggle("active", state.view === b.dataset.view);
    });
    document.getElementById("brandTitle").textContent = t("G20 Kamu Hesabı", "G20 Public Finance");
    document.getElementById("brandSub").textContent = t("BÜTÇE, GERÇEKLEŞME & MAKRO", "BUDGETS, ACTUALS & MACRO");
    document.getElementById("lblSearch").textContent = t("Ara", "Search");
    document.getElementById("btnLang").textContent = state.lang === "tr" ? "EN" : "TR";
    document.getElementById("btnTheme").textContent = state.theme === "dark" ? "☀" : "☾";

    const ribbon = document.getElementById("countryRibbon");
    ribbon.innerHTML = `<span class="ribbon-label">${t("G20:", "G20:")}</span>` + DATA.countries.map((c) => `<button type="button" class="country-chip ${state.view === "ulke" && state.country === c.code ? "active" : ""}" data-cc="${c.code}">${flag(c.code, 15)} ${c.name[state.lang]}</button>`).join("");
    ribbon.querySelectorAll("[data-cc]").forEach((b) => b.addEventListener("click", () => navigate(`ulke/${b.dataset.cc}`)));
  }

  function renderApp() {
    closePopover();
    renderChrome();
    const root = document.getElementById("appRoot");
    if (state.view === "genel") renderOverview(root);
    else if (state.view === "gerceklesme") renderActualsView(root);
    else if (state.view === "ulke") renderCountryCard(root);
    else if (state.view === "dongu") renderCycleView(root);
    else if (state.view === "kiyasla") renderCompareView(root);
    else if (state.view === "yontem") renderMethodView(root);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function init() {
    parseHash();
    document.querySelectorAll(".nav-btn[data-view]").forEach((b) => b.addEventListener("click", () => {
      const v = b.dataset.view;
      navigate(v === "ulke" ? `ulke/${state.country}` : v);
    }));
    document.getElementById("btnLang").addEventListener("click", () => { state.lang = state.lang === "tr" ? "en" : "tr"; localStorage.setItem("g20_lang", state.lang); renderApp(); });
    document.getElementById("btnTheme").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; localStorage.setItem("g20_theme", state.theme); renderApp(); });
    document.getElementById("btnOpenSearch").addEventListener("click", openSearchModal);
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-info]");
      if (btn) { e.stopPropagation(); openPopover(btn); return; }
      if (!e.target.closest("#popover")) closePopover();
    });
    document.getElementById("popoverClose").addEventListener("click", closePopover);
    document.getElementById("searchModal").addEventListener("click", (e) => { if (e.target.id === "searchModal") closeSearchModal(); });
    document.getElementById("modalSearchInput").addEventListener("input", (e) => renderModalResults(e.target.value));
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearchModal(); }
      else if (e.key === "Escape") { closeSearchModal(); closePopover(); }
    });
    window.addEventListener("hashchange", () => { parseHash(); renderApp(); });
    renderApp();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
