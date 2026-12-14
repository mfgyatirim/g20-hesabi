/* =========================================================================
   G20 Kamu Hesabı — Institutional G20 Public Finance & Macro Observatory
   100% Primary-Source Audited: IMF Fiscal Monitor & WEO + OECD 2026 +
   World Bank + National Treasuries (MTS, Eurostat, ONS, HMB, MoF, CGA, BCB)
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
    actualLayout: "cards",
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

  function rankOf(code, getter, desc = true) {
    const valid = DATA.countries
      .map((c) => ({ code: c.code, v: getter(c) }))
      .filter((x) => typeof x.v === "number" && !Number.isNaN(x.v))
      .sort((a, b) => (desc ? b.v - a.v : a.v - b.v));
    const idx = valid.findIndex((x) => x.code === code);
    return idx === -1 ? "—" : `${idx + 1}/${valid.length}`;
  }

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
        if (["fiscal_bal", "primary_bal", "ca_gdp"].includes(key)) {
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
          <span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ${t("2019–2025 Kesin (IMF FM)", "2019–2025 Actual (IMF FM)")}</span>
          <span class="lg-item"><span class="lg-hatch"></span> ${t("2026T (YTD/Tahmin) & 2027B", "2026E (YTD/Est.) & 2027B")}</span>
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
     VIEW 1: GENEL BAKIŞ (EXECUTIVE BRIEF + 10-METRIC MAP + FULL MATRIX)
     ========================================================================= */
  function renderOverview(root) {
    const nonEu = DATA.countries.filter((c) => c.code !== "EUN");
    const totalGdpT = nonEu.reduce((s, c) => s + c.latest.gdp_usd_b, 0) / 1000;
    const avgDebt = DATA.countries.reduce((s, c) => s + c.latest.debt_gdp, 0) / DATA.countries.length;
    const avgFisc25 = DATA.countries.reduce((s, c) => s + c.fiscal_actuals.y2025_act.bal, 0) / DATA.countries.length;
    const avgFisc26 = DATA.countries.reduce((s, c) => s + c.latest.fiscal_bal, 0) / DATA.countries.length;
    const slippedCount = DATA.countries.filter((c) => c.fiscal_actuals.y2026_dev_pp < -0.1).length;
    const beatCount = DATA.countries.filter((c) => c.fiscal_actuals.y2026_dev_pp > 0.05).length;
    const avgGfn = DATA.countries.reduce((s, c) => s + c.latest.gfn_gdp, 0) / DATA.countries.length;
    const avgTax = DATA.countries.reduce((s, c) => s + c.latest.tax_gdp, 0) / DATA.countries.length;
    const tur = getCountry("TUR");

    const PAL_BAD_HIGH = ["#0f766e", "#2d8c7f", "#d97706", "#dc4c3e", "#b80f2a"];
    const PAL_GOOD_HIGH = ["#b80f2a", "#dc4c3e", "#d97706", "#2d8c7f", "#0f766e"];

    const mapMetrics = {
      debt_gdp: {
        label: t("Brüt Kamu Borcu (% GSYH)", "Gross Public Debt (% GDP)"),
        get: (c) => c.latest.debt_gdp, domain: [20, 150], stops: PAL_BAD_HIGH,
        fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`,
        lowLbl: t("Düşük (<%45)", "Low (<45%)"), highLbl: t("Yüksek (>%110)", "High (>110%)")
      },
      net_debt_gdp: {
        label: t("Net Kamu Borcu (% GSYH)", "Net Public Debt (% GDP)"),
        get: (c) => c.latest.net_debt_gdp, domain: [10, 125], stops: PAL_BAD_HIGH,
        fmt: (v) => v === null ? "—" : `%${fmt(v, 1)}`, shortFmt: (v) => v === null ? "—" : `%${Math.round(v)}`,
        lowLbl: t("Düşük Net Borç (<%30)", "Low Net (<30%)"), highLbl: t("Yüksek (>%100)", "High (>100%)")
      },
      fiscal_bal: {
        label: t("Bütçe Dengesi 2026T (% GSYH)", "Fiscal Balance 2026E (% GDP)"),
        get: (c) => c.latest.fiscal_bal, domain: [-8.5, 0.5], stops: PAL_GOOD_HIGH,
        fmt: (v) => `${signedFmt(v, 1)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`,
        lowLbl: t("Geniş Açık (<−%6)", "Wide Deficit"), highLbl: t("Dengeli / Fazla", "Balanced / Surplus")
      },
      capb_gdp: {
        label: t("Yapısal Denge — CAPB (% Pot. GSYH)", "Structural Balance — CAPB (% Pot. GDP)"),
        get: (c) => c.latest.capb_gdp, domain: [-5.5, 2.0], stops: PAL_GOOD_HIGH,
        fmt: (v) => v === null ? "—" : `${signedFmt(v, 1)}%`, shortFmt: (v) => v === null ? "—" : `${signedFmt(v, 1)}`,
        lowLbl: t("Yapısal Açık (<−%3)", "Structural Deficit"), highLbl: t("Yapısal Fazla (>0)", "Structural Surplus")
      },
      budget_dev: {
        label: t("2026 Bütçe Sapması (puan)", "2026 Budget Deviation (pp)"),
        get: (c) => c.fiscal_actuals.y2026_dev_pp, domain: [-2.0, 0.9], stops: PAL_GOOD_HIGH,
        fmt: (v) => `${signedFmt(v, 2)} p`, shortFmt: (v) => `${signedFmt(v, 1)}p`,
        lowLbl: t("Hedef Aşımı (Sapma)", "Slippage"), highLbl: t("Hedeften İyi", "Beat Plan")
      },
      gfn_gdp: {
        label: t("Brüt Finansman İhtiyacı — GFN (% GSYH)", "Gross Financing Needs — GFN (% GDP)"),
        get: (c) => c.latest.gfn_gdp, domain: [6, 30], stops: PAL_BAD_HIGH,
        fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`,
        lowLbl: t("Düşük Yenileme (<%10)", "Low (<10%)"), highLbl: t("Yüksek (>%22)", "High (>22%)")
      },
      tax_gdp: {
        label: t("Vergi Yükü / GSYH (OECD 2026)", "Tax-to-GDP Ratio (OECD 2026)"),
        get: (c) => c.latest.tax_gdp, domain: [12, 44], stops: ["#0f766e", "#2d8c7f", "#3b82f6", "#d97706", "#b80f2a"],
        fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`,
        lowLbl: t("Düşük (<%20)", "Low (<20%)"), highLbl: t("Yüksek (>%38)", "High (>38%)")
      },
      interest_rev: {
        label: t("Faiz Gideri / Kamu Geliri (%)", "Debt Interest / Revenue (%)"),
        get: (c) => c.latest.interest_rev, domain: [2, 24], stops: PAL_BAD_HIGH,
        fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`,
        lowLbl: t("Düşük (<%6)", "Low (<6%)"), highLbl: t("Ağır Baskı (>%18)", "Heavy (>18%)")
      },
      real_rate: {
        label: t("Reel Politika Faizi (%)", "Real Policy Rate (%)"),
        get: (c) => realRate(c), domain: [-3, 9], stops: PAL_GOOD_HIGH,
        fmt: (v) => `${signedFmt(v, 1)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`,
        lowLbl: t("Gevşek (<%0)", "Loose"), highLbl: t("Sıkı (>%5)", "Tight")
      },
      cli: {
        label: t("OECD Öncü Gösterge (CLI)", "OECD Leading Indicator (CLI)"),
        get: (c) => c.latest.cli, domain: [98.8, 101.4], stops: PAL_GOOD_HIGH,
        fmt: (v) => fmt(v, 1), shortFmt: (v) => fmt(v, 1),
        lowLbl: t("Trend Altı", "Below Trend"), highLbl: t("Genişleme", "Expanding")
      }
    };

    const mCfg = mapMetrics[state.mapMetric] || mapMetrics.debt_gdp;

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">
          <span>${t("BİRİNCİL KAYNAKLI G20 KAMU MALİYESİ GÖZLEMEVİ", "PRIMARY-SOURCE G20 PUBLIC FINANCE OBSERVATORY")}</span>
          <span>·</span>
          <span>${t("IMF FISCAL MONITOR (EKİ 2026) · OECD 2026 · ULUSAL HAZİNELER (ARA 2026)", "IMF FISCAL MONITOR (OCT 2026) · OECD 2026 · NATIONAL TREASURIES (DEC 2026)")}</span>
        </div>
        <h1 class="editorial-h1">${t(`G20'de 2026 bütçe hedefini ${slippedCount} ekonomi aştı; ortalama brüt borç %${fmt(avgDebt, 1)}, yıllık finansman ihtiyacı %${fmt(avgGfn, 1)}`, `${slippedCount} G20 economies overshot 2026 budget plans; average gross debt reaches ${fmt(avgDebt, 1)}% with ${fmt(avgGfn, 1)}% GFN`)}</h1>
        <p class="hero-lead">${t("Yalnızca bütçe hedeflerini değil; IMF Fiscal Monitor, OECD Revenue Statistics 2026 ve 20 ulusal hazinenin kesin gerçekleşmelerini, net borcu, yapısal dengeyi (CAPB), vergi yükünü ve brüt finansman ihtiyacını (GFN) herkesin kolayca okuyabileceği yalın bir arayüzde birleştirdik.", "Audited directly against IMF Fiscal Monitor, OECD Revenue Statistics 2026, and 20 national Treasuries — tracking actual fiscal realizations alongside Net Debt, Structural Balance (CAPB), Tax-to-GDP, and Gross Financing Needs (GFN).")}</p>
        <div class="meta-actions">
          <span>${t("Doğrulama tarihi", "Audited")}: <strong>${t(DATA.meta.updated_label_tr, DATA.meta.updated_label_en)}</strong></span>
          <span>·</span>
          <button class="pill-btn red" id="btnGoActuals">${t("Bütçe & Gerçekleşme Raporu →", "Budgets & Actuals Report →")}</button>
          <button class="pill-btn teal" id="btnDlAllCsv">↓ ${t("Tam Matris (CSV)", "Full Matrix (CSV)")}</button>
          <button class="pill-btn" id="btnDlJson">↓ JSON</button>
          <button class="pill-btn" onclick="window.print()">↓ ${t("Yazdır (PDF)", "Print (PDF)")}</button>
          <button class="pill-btn" id="btnCopyLink">${t("Linki kopyala", "Copy link")}</button>
        </div>
      </section>

      <!-- 60 Saniyede G20: 3 User-Friendly Executive Story Cards -->
      <div class="story-grid">
        <button type="button" class="story-card accent-red" id="story1">
          <div>
            <div class="story-kicker">${t("1 · FİNANSMAN & FAİZ BASKISI", "1 · FINANCING & INTEREST SQUEEZE")}</div>
            <h3 class="story-title">${t("ABD net faizi $1 trilyonu aştı; Brezilya ve ABD'de yıllık finansman duvarı %30'a dayandı", "US net interest tops $1T; annual financing needs approach 30% of GDP in Brazil & US")}</h3>
            <p class="story-body">${t("ABD FY2026 açığı -$1.992,5 mr kesinleşti (-%8,5 genel devlet). Brezilya (%31,8 GFN) ve ABD (%29,6 GFN) her yıl GSYH'lerinin yaklaşık üçte biri kadar tahvil yenilemek zorunda.", "US FY2026 federal deficit finalized at -$1,992.5B. Brazil (31.8% GFN) and USA (29.6% GFN) must roll over nearly a third of GDP annually.")}</p>
          </div>
          <span class="story-cta">${t("GFN ve bütçe sapmalarını incele →", "Explore GFN & budget slippages →")}</span>
        </button>

        <button type="button" class="story-card" id="story2">
          <div>
            <div class="story-kicker">${t("2 · BRÜT VS NET BORÇ GERÇEĞİ", "2 · GROSS VS NET DEBT REALITY")}</div>
            <h3 class="story-title">${t("Kanada'da brüt borç %115,6 ama net borç sadece %9,3; Güney Kore %47 → %7", "Canada's gross debt is 115.6% but net debt is just 9.3%; Korea drops 47% → 7%")}</h3>
            <p class="story-body">${t("Emeklilik ve kamu finansal varlıkları düşüldüğünde Japonya'nın borcu %199'dan %127'ye, Kanada'nın %9,3'e iner. Fransa (%111,3) ve İtalya (%128,5) ise yüksek net borç taşıyor.", "Subtracting public financial assets drops Japan from 199% to 127% and Canada to 9.3%, while France (111.3%) and Italy (128.5%) carry steep net burdens.")}</p>
          </div>
          <span class="story-cta">${t("Brüt vs Net borç kıyaslamasına git →", "Compare Gross vs Net debt →")}</span>
        </button>

        <button type="button" class="story-card accent-amber" id="story3">
          <div>
            <div class="story-kicker">${t("3 · TÜRKİYE'NİN G20'DEKİ İKİ YÜZÜ", "3 · TÜRKIYE'S TWO FISCAL FACES")}</div>
            <h3 class="story-title">${t(`Borç (%${fmt(tur.latest.debt_gdp, 1)}) G20'nin en düşük 2.'si; ancak verginin %${fmt(tur.latest.interest_rev, 1)}'i faize gidiyor`, `Debt (${fmt(tur.latest.debt_gdp, 1)}%) is 2nd lowest in G20, yet ${fmt(tur.latest.interest_rev, 1)}% of taxes go to interest`)}</h3>
            <p class="story-body">${t("Ocak–Ekim 2026 harcaması 15,73 tr TL (%82,9 kullanım), OECD vergi yükü %24,5 (+1,2p). Net borç %18,3 ve GFN %6,8 ile stok riski düşük; yüksek nominal faiz akım yükü yaratıyor.", "Jan–Oct 2026 outlays reached TRY 15.73T (82.9% of budget), OECD tax-to-GDP 24.5%. Low net debt (18.3%) & GFN (6.8%) buffer stock risk despite high interest.")}</p>
          </div>
          <span class="story-cta">${t("Türkiye G20 karnesini aç →", "Open Türkiye G20 dossier →")}</span>
        </button>
      </div>

      <!-- 4 Core KPI Tiles -->
      <div class="grid-4">
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("19 Ülke Toplam GSYH", "19-Nation Nominal GDP")}</span></div>
          <div class="lead-tile-val">$${fmt(totalGdpT, 1)} ${t("tr", "T")}</div>
          <div class="lead-tile-foot">${t("AB-27 çift sayımı hariç (IMF AB-27: $22,8 tr)", "Excl. EU double-counting (IMF EU-27: $22.8T)")}</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("G20 Ort. Bütçe Dengesi", "G20 Avg. Fiscal Balance")} ${infoBadge("budget_dev")}</span></div>
          <div class="lead-tile-val" style="color:var(--red)">${signedFmt(avgFisc26, 1)}%</div>
          <div class="lead-tile-foot">${t("2025 Kesin:", "2025 Actual:")} <strong>${signedFmt(avgFisc25, 1)}%</strong> · ${t("Sapma:", "Slipped:")} <strong>${slippedCount}</strong> / ${t("İyi:", "Beat:")} <strong>${beatCount}</strong></div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("Ort. Brüt Borç & GFN", "Avg. Gross Debt & GFN")} ${infoBadge("gfn", true)}</span></div>
          <div class="lead-tile-val">%${fmt(avgDebt, 1)}</div>
          <div class="lead-tile-foot">${t("Ort. Yıllık Finansman İhtiyacı (GFN):", "Avg. Annual GFN:")} <strong>%${fmt(avgGfn, 1)}</strong></div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("Ort. Vergi Yükü / GSYH", "Avg. Tax-to-GDP")} ${infoBadge("tax_gdp")}</span></div>
          <div class="lead-tile-val" style="color:var(--teal)">%${fmt(avgTax, 1)}</div>
          <div class="lead-tile-foot">${t("OECD 2026 ort. %34,2 · Zirve: Fransa (%44,2)", "OECD 2026 avg 34.2% · Peak: France (44.2%)")}</div>
        </div>
      </div>

      <!-- Natural Earth Choropleth World Map + Europe Zoom Inset -->
      <section class="card" id="mapCard">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("G20 Vektör Dünya Haritası & Avrupa Yakınlaştırması", "G20 Vector World Map & Europe Zoom Inset")} ${infoBadge("debt_gdp")}</h2>
            <p class="card-sub">${t("10 temel kamu maliyesi ve makro göstergeden birini seçin. Detaylı bütçe gerçekleşmesi ve 9 yıllık karne için herhangi bir ülkeye tıklayın.", "Switch across 10 core public-finance & macro indicators. Click any country to open its full fiscal dossier.")}</p>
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
          <span>${t("Birincil Kaynaklar: IMF Fiscal Monitor & WEO (Eki 2026), OECD Revenue Statistics 2026, Ulusal Hazineler.", "Primary Sources: IMF Fiscal Monitor & WEO (Oct 2026), OECD Revenue Statistics 2026, National Treasuries.")}</span>
        </div>
      </section>

      <!-- Sister-Site Türkiye <-> G20 Bridge Banner -->
      <section class="bridge-card">
        <div>
          <h3 class="bridge-title">${flag("TUR", 20)} ${t("Türkiye G20 Kıyaslama Özeti — Kamu Hesabı ile %100 Senkron", "Türkiye G20 Benchmark — 100% Synced with Kamu Hesabı")}</h3>
          <p class="bridge-desc">${t(`AB tanımlı brüt borç %${fmt(tur.latest.debt_gdp, 1)} (net %${fmt(tur.latest.net_debt_gdp, 1)}) · Oca–Eki 2026 harcaması 15,73 tr TL (%82,9), açık −2,32 tr TL · OECD vergi yükü %${fmt(tur.latest.tax_gdp, 1)} · Faiz/Vergi %${fmt(tur.latest.interest_rev, 1)} · TCMB 10 Ara PPK %${fmt(tur.latest.policy_rate, 1)} · Brüt rezerv $${fmt(tur.latest.reserves_b, 1)} mr.`, `EU-defined gross debt ${fmt(tur.latest.debt_gdp, 1)}% (net ${fmt(tur.latest.net_debt_gdp, 1)}%) · Jan–Oct outlays TRY 15.73T (82.9%) · OECD tax-to-GDP ${fmt(tur.latest.tax_gdp, 1)}% · Interest/Tax ${fmt(tur.latest.interest_rev, 1)}% · CBRT Dec 10 rate ${fmt(tur.latest.policy_rate, 1)}% · Gross reserves $${fmt(tur.latest.reserves_b, 1)}B.`)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="pill-btn red" data-jump="TUR">${t("Türkiye G20 Karnesi →", "Türkiye G20 Dossier →")}</button>
          <a href="${DATA.meta.kamu_hesabi_url}" target="_blank" rel="noopener" class="pill-btn teal">${t("Kamu Hesabı (64 Sayfa) ↗", "Kamu Hesabı (64 Pages) ↗")}</a>
        </div>
      </section>

      <!-- Master G20 Public Finance & Macro Matrix -->
      <section class="card" id="matrixCard">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("G20 Kamu Maliyesi, Gerçekleşme ve Makro Matrisi", "G20 Public Finance, Realization & Macro Matrix")}</h2>
            <p class="card-sub">${t("Sütun başlıklarına tıklayarak sıralayın; ülke satırına tıklayarak tam hazine gerçekleşmesini ve 9 yıllık karnesini açın.", "Click headers to sort; click any row to inspect national Treasury actuals and 9-year fiscal charts.")}</p>
          </div>
          <div class="card-tools">
            <input type="text" id="heroSearchInput" class="search-input" style="max-width:230px;padding:6px 10px;font-size:.79rem" value="${state.tableQuery}" placeholder="${t("Ülke, banka, kredi notu ara...", "Filter country, bank, rating...")}" />
            <div class="segmented" id="groupFilterBar">
              ${[["ALL", t("Tümü", "All")], ["G7", "G7"], ["EM", "EM"], ["Europe", t("Avrupa", "Europe")], ["Asia-Pacific", t("Asya-Pas.", "Asia-Pac")], ["Americas", t("Amerika", "Americas")]].map(([k, lbl]) => `<button type="button" class="seg-btn ${state.tableGroup === k ? "active" : ""}" data-grp="${k}">${lbl}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="howto-bar">
          <span class="howto-tag">${t("Nasıl Okunur?", "How to Read")}</span>
          <span>${t("Kırmızı rakamlar yüksek mali baskıyı (açık <−%5, borç ≥%100, GFN ≥%20), yeşil rakamlar güçlü mali alanı gösterir. Her terimin yanındaki (i) düğmesi sade açıklama açar.", "Crimson highlights fiscal strain (deficit <−5%, debt ≥100%, GFN ≥20%); green shows strong fiscal buffers. Click any (i) badge for plain-language explanations.")}</span>
        </div>
        <div class="table-wrap" id="matrixTableWrap"></div>
      </section>

      <!-- 2-Column Analytical Rankings -->
      <div class="grid-2">
        <section class="card" id="rankDebtCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Brüt Kamu Borç Stoku (% GSYH)", "Gross Public Debt (% GDP)")} ${infoBadge("debt_gdp")}</h2><p class="card-sub">${t("IMF Fiscal Monitor (Eki 2026) — Genel devlet brüt borcu", "IMF Fiscal Monitor (Oct 2026) — General government gross debt")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="rankDebtHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="rankIntCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Faiz Gideri / Kamu Geliri (%)", "Debt Interest / Revenue (%)")} ${infoBadge("interest_rev")}</h2><p class="card-sub">${t("Toplanan gelirin faize giden payı (Türkiye: merkezi vergi payı %22,1)", "Share of public revenue paid to interest (Türkiye: central tax share 22.1%)")}</p></div>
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
      C.exportSvgToPng(mapSvg, `g20-harita-${state.mapMetric}`, { title: `G20: ${mCfg.label}`, sub: t("Natural Earth Koroplet Haritası · IMF Fiscal Monitor 2026", "Natural Earth Choropleth Map · IMF Fiscal Monitor 2026") })
    );
    document.querySelectorAll("#mapMetricBar button").forEach((b) => b.addEventListener("click", () => {
      state.mapMetric = b.dataset.mkey;
      renderOverview(root);
    }));

    document.getElementById("story1").addEventListener("click", () => navigate("gerceklesme"));
    document.getElementById("story2").addEventListener("click", () => { navigate("gerceklesme"); setTimeout(() => { const el = document.getElementById("grossNetCard"); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 120); });
    document.getElementById("story3").addEventListener("click", () => navigate("ulke/TUR"));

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
      sub: `${t("Net Borç", "Net Debt")}: ${c.latest.net_debt_gdp !== null ? "%" + fmt(c.latest.net_debt_gdp, 1) : "—"} · S&P: ${c.sovereign.sp}`
    }));
    const debtSvg = C.renderHorizontalBars(document.getElementById("rankDebtHost"), debtItems, { unit: "%", dec: 1, lang: state.lang, color: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("rankDebtCard"), () => debtSvg, () => ({ headers: [t("Ülke", "Country"), t("Brüt Borç (%)", "Gross Debt (%)")], rows: debtItems.map((x) => [x.label, x.value]) }), "g20-kamu-borcu", { title: t("G20 Brüt Kamu Borç Stoku (% GSYH, 2026)", "G20 Gross Public Debt (% GDP, 2026)") });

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
      { key: "rating", label: "S&P", num: false, get: (c) => c.sovereign.rating_score },
      { key: "gdp_usd_b", label: t("GSYH ($mr)", "GDP ($B)"), num: true, get: (c) => c.latest.gdp_usd_b },
      { key: "act25", label: t("25 Kesin", "25 Act."), num: true, get: (c) => c.fiscal_actuals.y2025_act.bal },
      { key: "fiscal_bal", label: t("26 Denge", "26 Bal."), num: true, get: (c) => c.latest.fiscal_bal },
      { key: "capb", label: "CAPB", num: true, get: (c) => c.latest.capb_gdp ?? -99 },
      { key: "dev26", label: t("Sapma", "Dev."), num: true, get: (c) => c.fiscal_actuals.y2026_dev_pp },
      { key: "debt_gdp", label: t("Brüt Borç", "Gross Debt"), num: true, get: (c) => c.latest.debt_gdp },
      { key: "net_debt", label: t("Net Borç", "Net Debt"), num: true, get: (c) => c.latest.net_debt_gdp ?? -1 },
      { key: "gfn", label: "GFN %", num: true, get: (c) => c.latest.gfn_gdp },
      { key: "tax_gdp", label: t("Vergi %", "Tax %"), num: true, get: (c) => c.latest.tax_gdp },
      { key: "policy_rate", label: t("Faiz %", "Policy"), num: true, get: (c) => c.latest.policy_rate },
      { key: "cpi", label: t("TÜFE %", "CPI"), num: true, get: (c) => c.latest.cpi },
      { key: "gdp_growth", label: t("Büyüme", "Growth"), num: true, get: (c) => c.latest.gdp_growth }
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
      const fa = c.fiscal_actuals, L = c.latest;
      return `<tr class="clickable ${c.code === "TUR" ? "row-tur" : ""}" data-code="${c.code}">
        <td class="sticky-col"><strong>${flag(c.code, 17)} ${c.name[state.lang]}</strong> <span style="color:var(--muted);font-size:.73rem">${c.code}</span></td>
        <td><span class="rating-badge ${ratingClass(c.sovereign.rating_score)}">${c.sovereign.sp}</span></td>
        <td class="num">${fmt(L.gdp_usd_b, 0)}</td>
        <td class="num ${fa.y2025_act.bal < -5 ? "cell-neg" : fa.y2025_act.bal >= 0 ? "cell-pos" : ""}">${signedFmt(fa.y2025_act.bal, 1)}%</td>
        <td class="num ${L.fiscal_bal < -5 ? "cell-neg" : L.fiscal_bal >= 0 ? "cell-pos" : ""}">${signedFmt(L.fiscal_bal, 1)}%</td>
        <td class="num ${L.capb_gdp !== null && L.capb_gdp < -3 ? "cell-neg" : L.capb_gdp !== null && L.capb_gdp > 0 ? "cell-pos" : ""}">${L.capb_gdp !== null ? signedFmt(L.capb_gdp, 1) + "%" : "—"}</td>
        <td class="num ${fa.y2026_dev_pp < -0.25 ? "cell-neg" : fa.y2026_dev_pp >= 0 ? "cell-pos" : ""}">${signedFmt(fa.y2026_dev_pp, 1)}</td>
        <td class="num ${L.debt_gdp >= 100 ? "cell-neg" : L.debt_gdp <= 45 ? "cell-pos" : ""}">${fmt(L.debt_gdp, 1)}%</td>
        <td class="num ${L.net_debt_gdp !== null && L.net_debt_gdp >= 90 ? "cell-neg" : L.net_debt_gdp !== null && L.net_debt_gdp <= 35 ? "cell-pos" : ""}">${L.net_debt_gdp !== null ? fmt(L.net_debt_gdp, 1) + "%" : "—"}</td>
        <td class="num ${L.gfn_gdp >= 20 ? "cell-neg" : L.gfn_gdp <= 10 ? "cell-pos" : ""}">${fmt(L.gfn_gdp, 1)}%</td>
        <td class="num">${fmt(L.tax_gdp, 1)}%</td>
        <td class="num">${fmt(L.policy_rate, 2)}%</td>
        <td class="num ${L.cpi >= 6 ? "cell-neg" : ""}">${fmt(L.cpi, 1)}%</td>
        <td class="num ${L.gdp_growth >= 3 ? "cell-pos" : L.gdp_growth < 1 ? "cell-warn" : ""}">${fmt(L.gdp_growth, 1)}%</td>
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
     VIEW 2: BÜTÇE & GERÇEKLEŞME + KAMU MALİYESİ SAĞLIK RAPORU
     ========================================================================= */
  function renderActualsView(root) {
    const avg25Bud = DATA.countries.reduce((s, c) => s + c.fiscal_actuals.y2025_budget, 0) / DATA.countries.length;
    const avg25Act = DATA.countries.reduce((s, c) => s + c.fiscal_actuals.y2025_act.bal, 0) / DATA.countries.length;
    const avg26Bud = DATA.countries.reduce((s, c) => s + c.fiscal_actuals.y2026_budget, 0) / DATA.countries.length;
    const avg26Est = DATA.countries.reduce((s, c) => s + c.fiscal_actuals.y2026_est, 0) / DATA.countries.length;
    const avgDev26 = +(avg26Est - avg26Bud).toFixed(2);
    const tighteningNeeded = DATA.countries.filter((c) => c.latest.fiscal_gap_pp < -0.5).length;
    const highGfnCount = DATA.countries.filter((c) => c.latest.gfn_gdp >= 20).length;

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">
          <span>${t("BÜTÇE HEDEFLERİ, FİİLÎ GERÇEKLEŞMELER & KAMU MALİYESİ SAĞLIĞI", "BUDGET TARGETS, ACTUAL REALIZATIONS & FISCAL HEALTH")}</span>
          <span>·</span>
          <span>${t("IMF FISCAL MONITOR · OECD 2026 · 20 ULUSAL HAZİNE", "IMF FISCAL MONITOR · OECD 2026 · 20 NATIONAL TREASURIES")}</span>
        </div>
        <h1 class="editorial-h1">${t(`Bütçeden gerçekleşmeye G20 mali bilançosu: 2026 sapması ${signedFmt(avgDev26, 2)} puan, ${tighteningNeeded} ülkede mali uyum gerekiyor`, `G20 fiscal balance sheet: ${signedFmt(avgDev26, 2)} pp average 2026 slippage, ${tighteningNeeded} economies require fiscal tightening`)}</h1>
        <p class="hero-lead">${t("Her ülkenin başlangıç bütçe hedefi ile 2025 kesin / 2026 yıl içi (YTD) hazine gerçekleşmelerini, Brüt vs Net borç farkını, OECD vergi yükünü, Brüt Finansman İhtiyacını (GFN), yapısal dengeyi (CAPB) ve borcu sabitleyen mali uyum boşluğunu (pb − pb*) tek raporda inceleyin.", "Inspect initial budget plans vs 2025 finals and 2026 YTD national Treasury actuals alongside Gross vs Net Debt, OECD Tax-to-GDP, Gross Financing Needs (GFN), CAPB, and the debt-stabilizing fiscal adjustment gap (pb − pb*).")}</p>
        <div class="meta-actions">
          <button class="pill-btn teal" id="btnDlActCsv">↓ ${t("Tam Maliye & Gerçekleşme Raporu (CSV)", "Full Fiscal & Actuals Report (CSV)")}</button>
          <button class="pill-btn" onclick="window.print()">↓ ${t("Raporu Yazdır (PDF)", "Print Report (PDF)")}</button>
        </div>
      </section>

      <div class="grid-4">
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("2025 Kesinleşen (IMF FM)", "2025 Final Actual")} ${infoBadge("budget_dev")}</span></div>
          <div class="lead-tile-val" style="color:var(--red)">${signedFmt(avg25Act, 2)}%</div>
          <div class="lead-tile-foot">${t("İlk hedef:", "Initial plan:")} <strong>${signedFmt(avg25Bud, 2)}%</strong> (${signedFmt(avg25Act - avg25Bud, 2)} p)</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("2026 Hedef vs YTD Patika", "2026 Plan vs Track")}</span></div>
          <div class="lead-tile-val" style="color:${avgDev26 < 0 ? "var(--red)" : "var(--green)"}">${signedFmt(avgDev26, 2)} <span style="font-size:.92rem">${t("puan", "pp")}</span></div>
          <div class="lead-tile-foot">${signedFmt(avg26Bud, 1)}% → <strong>${signedFmt(avg26Est, 1)}%</strong></div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("Yüksek GFN Duvarı (≥%20)", "High GFN Wall (≥20%)")} ${infoBadge("gfn", true)}</span></div>
          <div class="lead-tile-val" style="color:var(--red)">${highGfnCount} <span style="font-size:.95rem;color:var(--muted)">/ 20</span></div>
          <div class="lead-tile-foot">${t("BRA (%31,8), USA (%29,6), CHN (%23,4), JPN (%23,1), ITA (%22,6)", "BRA (31.8%), USA (29.6%), CHN (23.4%), JPN (23.1%), ITA (22.6%)")}</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("Mali Uyum Gerekenler", "Tightening Needed")} ${infoBadge("fiscal_gap", true)}</span></div>
          <div class="lead-tile-val" style="color:var(--amber)">${tighteningNeeded} <span style="font-size:.95rem;color:var(--muted)">/ 20</span></div>
          <div class="lead-tile-foot">${t("Borcu sabitlemek için pb* altında kalan ekonomiler", "Economies running below debt-stabilizing pb*")}</div>
        </div>
      </div>

      <!-- User-Friendly 20-Country YTD Actuals Section (Cards Default + Table Toggle!) -->
      <section class="card" id="actualsTableCard">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("20 G20 Ekonomisi: Bütçe Hedefleri ve 2026 Fiilî Hazine Gerçekleşmeleri", "All 20 G20 Economies: Budget Plans & 2026 National Treasury Realizations")} ${infoBadge("ytd_exec")}</h2>
            <p class="card-sub">${t("Kart görünümünde yatay kaydırmadan tüm ülkelerin yıl içi hazine gerçekleşmelerini, takvim hızını ve birincil kaynak linklerini rahatça okuyun.", "Read all 20 national Treasury YTD realizations, calendar execution meters, and direct primary-source links effortlessly — or switch to Analyst Table.")}</p>
          </div>
          <div class="card-tools">
            <div class="segmented" id="actualLayoutSeg">
              <button type="button" class="seg-btn ${state.actualLayout === "cards" ? "active" : ""}" data-al="cards">${t("Kart Görünümü", "Cards View")}</button>
              <button type="button" class="seg-btn ${state.actualLayout === "table" ? "active" : ""}" data-al="table">${t("Analist Tablosu", "Analyst Table")}</button>
            </div>
            <div class="segmented" id="actualFilterBar">
              ${[["ALL", t("Tümü (20)", "All (20)")], ["SLIP", t("Hedefi Aşanlar", "Slipped")], ["BEAT", t("Hedeften İyi", "On/Beat")], ["FINAL", t("Kesinleşen FY", "FY Final")]].map(([k, lbl]) => `<button type="button" class="seg-btn ${state.actualFilter === k ? "active" : ""}" data-af="${k}">${lbl}</button>`).join("")}
            </div>
          </div>
        </div>
        <div id="actualsHost"></div>
      </section>

      <!-- Pair 1: Budget Deviation + Revenue vs Expenditure -->
      <div class="grid-2">
        <section class="card" id="devChartCard">
          <div class="card-head">
            <div>
              <h2 class="card-title">${t("Bütçe Hedefi vs Gerçekleşme Sapması (puan)", "Budget Target vs Realization Deviation (pp)")} ${infoBadge("budget_dev", true)}</h2>
              <p class="card-sub">${t("Pozitif (+) = Hedeften iyi · Negatif (−) = Mali sapma / hedef aşımı", "Positive (+) = Beat plan · Negative (−) = Fiscal slippage")}</p>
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
        </section>

        <section class="card" id="grossNetCard">
          <div class="card-head">
            <div>
              <h2 class="card-title">${t("Brüt Kamu Borcu vs Net Kamu Borcu (% GSYH)", "Gross Public Debt vs Net Public Debt (% GDP)")} ${infoBadge("net_debt")}</h2>
              <p class="card-sub">${t("IMF Fiscal Monitor (Eki 2026) — Net borç verisi raporlanan 16 G20 ekonomisi", "IMF Fiscal Monitor (Oct 2026) — 16 G20 economies reporting net debt")}</p>
            </div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="chart-legend-bar">
            <span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> ${t("Brüt Borç (% GSYH)", "Gross Debt (% GDP)")}</span>
            <span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ${t("Net Borç (% GSYH)", "Net Debt (% GDP)")}</span>
          </div>
          <div class="svg-host" id="grossNetHost"></div><div class="chart-table-box" style="display:none"></div>
          <div class="chart-footnote"><span>${t("Kanada (%115,6 → %9,3), Japonya (%199,4 → %127,0) ve Güney Kore (%47,3 → %7,0) yüksek kamu finansal varlıklarıyla ayrışır.", "Canada (115.6% → 9.3%), Japan (199.4% → 127.0%) & Korea (47.3% → 7.0%) stand out due to large public financial assets.")}</span></div>
        </section>
      </div>

      <!-- Pair 2: Gross Financing Needs (GFN) + Fiscal Adjustment Gap (pb - pb*) -->
      <div class="grid-2">
        <section class="card" id="gfnCard">
          <div class="card-head">
            <div>
              <h2 class="card-title">${t("Brüt Finansman İhtiyacı — GFN (% GSYH)", "Gross Financing Needs — GFN (% GDP)")} ${infoBadge("gfn", true)}</h2>
              <p class="card-sub">${t("Yıllık bütçe açığı + vadesi dolan borç yenileme duvarı (kısa vade = yüksek GFN)", "Annual deficit + maturing debt rollover wall (short maturity amplifies GFN)")}</p>
            </div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="gfnHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="gapCard">
          <div class="card-head">
            <div>
              <h2 class="card-title">${t("Mali Uyum Boşluğu: (pb − pb*, puan)", "Fiscal Adjustment Gap: (pb − pb*, pp)")} ${infoBadge("fiscal_gap", true)}</h2>
              <p class="card-sub">${t("Negatif = Borç/GSYH'yi durdurmak için gereken kalıcı sıkılaşma · Pozitif = Borç kendiliğinden geriliyor", "Negative = Permanent consolidation required to halt debt rise · Positive = Debt organically declining")}</p>
            </div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="gapHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>
      </div>

      <!-- Pair 3: OECD Tax-to-GDP + CAPB Structural Balance -->
      <div class="grid-2">
        <section class="card" id="taxCard">
          <div class="card-head">
            <div>
              <h2 class="card-title">${t("Vergi Yükü / GSYH (OECD Revenue Statistics 2026)", "Tax-to-GDP Ratio (OECD Revenue Statistics 2026)")} ${infoBadge("tax_gdp")}</h2>
              <p class="card-sub">${t("Sosyal güvenlik dahil toplam vergi gelirleri / GSYH (OECD 2026 ortalaması: %34,2)", "Total tax revenue incl. social security / GDP (OECD 2026 average: 34.2%)")}</p>
            </div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="taxHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="capbCard">
          <div class="card-head">
            <div>
              <h2 class="card-title">${t("Yapısal Faiz Dışı Denge — CAPB (% Pot. GSYH)", "Cyclically Adjusted Primary Balance — CAPB")} ${infoBadge("capb")}</h2>
              <p class="card-sub">${t("IMF Fiscal Monitor (Eki 2026) — Konjonktür ve faiz hariç kalıcı mali duruş", "IMF Fiscal Monitor (Oct 2026) — Underlying fiscal stance net of cycle & interest")}</p>
            </div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="capbHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>
      </div>

      <!-- Debt Sustainability Scatter Matrix -->
      <section class="card" id="debtMatrixCard">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Borç Sürdürülebilirliği Matrisi: (r − g) vs Faiz Dışı Denge", "Debt Sustainability Matrix: (r − g) vs Primary Balance")} ${infoBadge("r_minus_g_matrix", true)}</h2>
            <p class="card-sub">${t("Yatay eksen: 10Y tahvil faizi − nominal büyüme · Dikey eksen: Faiz dışı denge (% GSYH) · Daire boyutu: Kamu borcu", "X-axis: 10Y yield minus nominal growth · Y-axis: Primary balance (% GDP) · Bubble size: Gross debt")}</p>
          </div>
          <div class="card-tools"><button class="pill-btn" data-act="png">↓ PNG</button></div>
        </div>
        <div class="svg-host" id="debtMatrixHost"></div>
      </section>

      <!-- Sovereign Credit Ratings & Debt Structure Table -->
      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Ülke Kredi Notları, Borç Yapısı, Mali Kurallar ve Birincil Kaynaklar", "Sovereign Credit Ratings, Debt Structure, Fiscal Rules & Primary Sources")} ${infoBadge("sovereign_rating")}</h2>
            <p class="card-sub">${t("Aralık 2026 S&P, Moody's ve Fitch ülke notları + ortalama vade, yabancı payı, döviz borç oranı ve resmî hazine bağlantıları", "Dec 2026 S&P, Moody's & Fitch ratings alongside maturity, foreign share, FX debt, and official Treasury links")}</p>
          </div>
        </div>
        <div class="table-wrap" id="sovereignTableWrap"></div>
      </section>
    `;

    // Render 20-country YTD actuals (Cards OR Table!)
    const renderActualsContent = () => {
      let list = [...DATA.countries];
      if (state.actualFilter === "SLIP") list = list.filter((c) => c.fiscal_actuals.y2026_dev_pp < -0.1);
      else if (state.actualFilter === "BEAT") list = list.filter((c) => c.fiscal_actuals.y2026_dev_pp >= 0);
      else if (state.actualFilter === "FINAL") list = list.filter((c) => c.fiscal_actuals.ytd.status === "final");
      list.sort((a, b) => a.fiscal_actuals.y2026_dev_pp - b.fiscal_actuals.y2026_dev_pp);

      const host = document.getElementById("actualsHost");
      if (state.actualLayout === "cards") {
        host.innerHTML = `<div class="ytd-cards-grid">${list.map((c) => {
          const fa = c.fiscal_actuals, ytd = fa.ytd;
          const execClamped = Math.min(100, Math.max(4, ytd.exec_pct));
          const paceClamped = Math.min(100, Math.max(0, ytd.pace_ref_pct));
          const overPace = ytd.exec_pct > ytd.pace_ref_pct + 4 && c.code !== "ARG";
          const fillCol = c.code === "ARG" ? "#0f766e" : overPace ? "#c8102e" : "#0b5d63";
          const devCls = fa.y2026_dev_pp < -0.25 ? "cell-neg" : fa.y2026_dev_pp >= 0 ? "cell-pos" : "";
          return `<article class="ytd-card ${c.code === "TUR" ? "is-tur" : ""}">
            <div class="ytd-card-head">
              <div class="ytd-card-title" data-code="${c.code}">${flag(c.code, 20)} <span>${c.name[state.lang]}</span> <span style="font-size:.73rem;color:var(--muted);font-weight:600">${c.code}</span> <span class="rating-badge ${ratingClass(c.sovereign.rating_score)}">${c.sovereign.sp}</span></div>
              <span class="status-pill ${ytd.status === "final" ? "st-exp" : "st-rec"}">${t(ytd.period_tr, ytd.period_en)}</span>
            </div>
            <div class="ytd-card-nums">
              <div class="ytd-mini"><div class="ytd-mini-k">2025 ${t("Kesin", "Act.")}</div><div class="ytd-mini-v">${signedFmt(fa.y2025_act.bal, 1)}%</div></div>
              <div class="ytd-mini"><div class="ytd-mini-k">2026 ${t("Hedef", "Plan")}</div><div class="ytd-mini-v" style="color:var(--muted)">${signedFmt(fa.y2026_budget, 1)}%</div></div>
              <div class="ytd-mini"><div class="ytd-mini-k">2026T (${t("Sapma", "Dev")})</div><div class="ytd-mini-v ${devCls}">${signedFmt(fa.y2026_est, 1)}% <span style="font-size:.73rem">(${signedFmt(fa.y2026_dev_pp, 1)}p)</span></div></div>
              <div class="ytd-mini"><div class="ytd-mini-k">2027 ${t("Bütçe", "Plan")}</div><div class="ytd-mini-v">${signedFmt(fa.y2027_budget, 1)}%</div></div>
            </div>
            <div class="ytd-local-strip">
              <span><strong>${t("Fiilî Denge:", "Actual Bal:")}</strong> <strong style="color:${c.latest.fiscal_bal >= 0 ? "var(--green)" : "var(--red)"}">${ytd.bal_local}</strong></span>
              <span style="color:var(--muted)">${t("Gelir:", "Rev:")} <b>${ytd.rev_local}</b> · ${t("Gider:", "Exp:")} <b>${ytd.exp_local}</b></span>
            </div>
            <div>
              <div class="exec-meter-head"><span>${t("Gerçekleşme Hızı:", "Execution:")} <strong>%${fmt(ytd.exec_pct, 1)}</strong></span><span>${t("Takvim Referansı:", "Calendar Pace:")} %${fmt(ytd.pace_ref_pct, 0)}</span></div>
              <div class="exec-meter"><div class="exec-fill" style="width:${execClamped}%;background:${fillCol}"></div><div class="exec-pace-mark" style="left:${paceClamped}%"></div></div>
            </div>
            <p style="margin:0;font-size:.79rem;color:var(--ink-2);line-height:1.48">${t(ytd.note_tr, ytd.note_en)}</p>
            <div class="ytd-card-foot">
              <a href="${ytd.primary_url}" target="_blank" rel="noopener" class="source-badge">${t(ytd.source_tr, ytd.source_en)} ↗</a>
              <button type="button" class="pill-btn" data-code="${c.code}" style="padding:3px 9px;font-size:.72rem">${t("Tam Karne →", "Full Dossier →")}</button>
            </div>
          </article>`;
        }).join("")}</div>`;
      } else {
        host.innerHTML = `<div class="table-wrap"><table class="g20-table">
          <thead><tr>
            <th class="sticky-col">${t("Ülke & Mali Takvim", "Country & FY")}</th>
            <th class="num">2024<br>${t("Kesin", "Act")}</th>
            <th class="num">2025<br>${t("Hedef", "Plan")}</th>
            <th class="num">2025<br>${t("Kesin", "Act")}</th>
            <th class="num">2026<br>${t("Hedef", "Plan")}</th>
            <th class="num">2026T</th>
            <th class="num">${t("Sapma", "Dev")}</th>
            <th class="num">2027B</th>
            <th>${t("Son Fiilî Hazine Gerçekleşmesi", "Latest National Treasury Actual")}</th>
            <th>${t("Birincil Kaynak", "Primary Source")}</th>
          </tr></thead>
          <tbody>${list.map((c) => {
            const fa = c.fiscal_actuals, ytd = fa.ytd;
            return `<tr class="clickable ${c.code === "TUR" ? "row-tur" : ""}" data-code="${c.code}">
              <td class="sticky-col"><strong>${flag(c.code, 17)} ${c.name[state.lang]}</strong><br><span style="font-size:.7rem;color:var(--muted)">${t(fa.fiscal_year_tr, fa.fiscal_year_en)}</span></td>
              <td class="num">${signedFmt(fa.y2024_act.bal, 1)}%</td>
              <td class="num" style="color:var(--muted)">${signedFmt(fa.y2025_budget, 1)}%</td>
              <td class="num ${fa.y2025_act.bal < -5 ? "cell-neg" : fa.y2025_act.bal >= 0 ? "cell-pos" : ""}">${signedFmt(fa.y2025_act.bal, 1)}%</td>
              <td class="num" style="color:var(--muted)">${signedFmt(fa.y2026_budget, 1)}%</td>
              <td class="num ${fa.y2026_est < -5 ? "cell-neg" : fa.y2026_est >= 0 ? "cell-pos" : ""}">${signedFmt(fa.y2026_est, 1)}%</td>
              <td class="num ${fa.y2026_dev_pp < -0.25 ? "cell-neg" : fa.y2026_dev_pp >= 0 ? "cell-pos" : ""}">${signedFmt(fa.y2026_dev_pp, 1)}</td>
              <td class="num">${signedFmt(fa.y2027_budget, 1)}%</td>
              <td><span class="status-pill ${ytd.status === "final" ? "st-exp" : "st-rec"}">${t(ytd.period_tr, ytd.period_en)}</span> <strong>${ytd.bal_local}</strong> <span style="font-size:.72rem;color:var(--muted)">(%${fmt(ytd.exec_pct, 1)})</span></td>
              <td><a href="${ytd.primary_url}" target="_blank" rel="noopener" class="source-badge" onclick="event.stopPropagation()">${t("Kaynak", "Source")} ↗</a></td>
            </tr>`;
          }).join("")}</tbody></table></div>`;
      }
      host.querySelectorAll("[data-code]").forEach((el) => el.addEventListener("click", () => navigate(`ulke/${el.dataset.code}`)));
    };
    renderActualsContent();

    document.querySelectorAll("#actualLayoutSeg button").forEach((b) => b.addEventListener("click", () => {
      state.actualLayout = b.dataset.al;
      document.querySelectorAll("#actualLayoutSeg button").forEach((x) => x.classList.toggle("active", x === b));
      renderActualsContent();
    }));
    document.querySelectorAll("#actualFilterBar button").forEach((b) => b.addEventListener("click", () => {
      state.actualFilter = b.dataset.af;
      document.querySelectorAll("#actualFilterBar button").forEach((x) => x.classList.toggle("active", x === b));
      renderActualsContent();
    }));

    // Deviation Chart
    const is26 = state.devYear === "2026";
    const devItems = [...DATA.countries].map((c) => {
      const fa = c.fiscal_actuals;
      const dev = is26 ? fa.y2026_dev_pp : fa.y2025_dev_pp;
      const bud = is26 ? fa.y2026_budget : fa.y2025_budget;
      const act = is26 ? fa.y2026_est : fa.y2025_act.bal;
      return { code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: dev, sub: `${t("Hedef", "Plan")}: ${signedFmt(bud, 1)}% → ${is26 ? "2026T" : "2025"}: ${signedFmt(act, 1)}%` };
    }).sort((a, b) => a.value - b.value);
    const devSvg = C.renderHorizontalBars(document.getElementById("devChartHost"), devItems, { unit: t("p", "pp"), dec: 1, lang: state.lang, diverging: true, signed: true, posColor: "#0f766e", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("devChartCard"), () => devSvg, () => ({ headers: [t("Ülke", "Country"), t("Sapma (p)", "Dev (pp)")], rows: devItems.map((x) => [x.label, x.value]) }), `g20-butce-sapmasi-${state.devYear}`, { title: t(`G20 ${state.devYear} Bütçe Hedefi vs Gerçekleşme Sapması`, `G20 ${state.devYear} Budget Deviation`) });
    document.querySelectorAll("#devYearSeg button").forEach((b) => b.addEventListener("click", () => { state.devYear = b.dataset.dy; renderActualsView(root); }));

    // Gross vs Net Debt Grouped Chart (16 countries with live IMF Net Debt)
    const netList = DATA.countries.filter((c) => c.latest.net_debt_gdp !== null).sort((a, b) => b.latest.debt_gdp - a.latest.debt_gdp).slice(0, 12);
    const gnSvg = C.renderGroupedBarChart(document.getElementById("grossNetHost"), {
      labels: netList.map((c) => c.code),
      series: [
        { name: t("Brüt Borç", "Gross Debt"), color: "#c8102e", values: netList.map((c) => c.latest.debt_gdp) },
        { name: t("Net Borç", "Net Debt"), color: "#0b5d63", values: netList.map((c) => c.latest.net_debt_gdp) }
      ],
      unit: "%", dec: 1, lang: state.lang, height: 320
    });
    attachChartTools(document.getElementById("grossNetCard"), () => gnSvg, () => ({ headers: [t("Ülke", "Country"), t("Brüt Borç %", "Gross %"), t("Net Borç %", "Net %"), t("Varlık Tamponu (p)", "Asset Buffer (pp)")], rows: netList.map((c) => [c.name[state.lang], c.latest.debt_gdp, c.latest.net_debt_gdp, +(c.latest.debt_gdp - c.latest.net_debt_gdp).toFixed(1)]) }), "g20-brut-net-borc", { title: t("G20 Brüt Kamu Borcu vs Net Kamu Borcu (% GSYH)", "G20 Gross vs Net Public Debt (% GDP)") });

    // GFN Ranking Chart
    const gfnItems = [...DATA.countries].sort((a, b) => b.latest.gfn_gdp - a.latest.gfn_gdp).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.latest.gfn_gdp,
      color: c.latest.gfn_gdp >= 20 ? "#c8102e" : c.latest.gfn_gdp >= 12 ? "#d97706" : "#0b5d63",
      sub: `${t("Açık", "Deficit")}: ${signedFmt(c.latest.fiscal_bal, 1)}% · ${t("Ort. Vade", "Avg Mat")}: ${fmt(c.sovereign.avg_maturity_yr, 1)} ${t("yıl", "yr")}`
    }));
    const gfnSvg = C.renderHorizontalBars(document.getElementById("gfnHost"), gfnItems, { unit: "%", dec: 1, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("gfnCard"), () => gfnSvg, () => ({ headers: [t("Ülke", "Country"), "GFN (% GSYH)"], rows: gfnItems.map((x) => [x.label, x.value]) }), "g20-gfn", { title: t("G20 Brüt Finansman İhtiyacı — GFN (% GSYH)", "G20 Gross Financing Needs — GFN (% GDP)") });

    // Fiscal Adjustment Gap (pb - pb*) Diverging Chart (clamped visual for ARG extreme inflation outlier noted in tooltip)
    const gapItems = [...DATA.countries].map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`,
      value: Math.max(-8, Math.min(5, c.latest.fiscal_gap_pp)),
      valLabel: `${signedFmt(c.latest.fiscal_gap_pp, 1)} ${t("p", "pp")}`,
      rawGap: c.latest.fiscal_gap_pp,
      sub: `pb: ${signedFmt(c.latest.primary_bal, 1)}% · pb*: ${signedFmt(c.latest.pb_star, 1)}% · ${t("Gerçek Fark", "Exact Gap")}: ${signedFmt(c.latest.fiscal_gap_pp, 1)} p`
    })).sort((a, b) => a.rawGap - b.rawGap);
    const gapSvg = C.renderHorizontalBars(document.getElementById("gapHost"), gapItems, { unit: t("p", "pp"), dec: 1, lang: state.lang, diverging: true, signed: true, posColor: "#0f766e", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("gapCard"), () => gapSvg, () => ({ headers: [t("Ülke", "Country"), t("pb − pb* (puan)", "pb − pb* (pp)")], rows: gapItems.map((x) => [x.label, x.rawGap]) }), "g20-mali-uyum-boslugu", { title: t("G20 Borç Sabitleme Uyum Boşluğu (pb − pb*, puan)", "G20 Debt-Stabilizing Fiscal Gap (pb − pb*, pp)") });

    // Tax-to-GDP Ranking
    const taxItems = [...DATA.countries].sort((a, b) => b.latest.tax_gdp - a.latest.tax_gdp).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.latest.tax_gdp,
      color: c.latest.tax_gdp >= 34.2 ? "#1d4ed8" : "#0b5d63",
      sub: `${c.latest.tax_src} · ${t("Toplam Gelir", "Total Rev")}: %${fmt(c.latest.rev_gdp, 1)}`
    }));
    const taxSvg = C.renderHorizontalBars(document.getElementById("taxHost"), taxItems, { unit: "%", dec: 1, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("taxCard"), () => taxSvg, () => ({ headers: [t("Ülke", "Country"), t("Vergi / GSYH (%)", "Tax / GDP (%)")], rows: taxItems.map((x) => [x.label, x.value]) }), "g20-vergi-yuku", { title: t("G20 Vergi Yükü / GSYH (OECD Revenue Statistics 2026)", "G20 Tax-to-GDP Ratio (OECD Revenue Statistics 2026)") });

    // CAPB Ranking (19 economies with live IMF CAPB)
    const capbItems = DATA.countries.filter((c) => c.latest.capb_gdp !== null).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.latest.capb_gdp,
      sub: `${t("2025 CAPB", "2025 CAPB")}: ${c.latest.capb_2025 !== null ? signedFmt(c.latest.capb_2025, 1) + "%" : "—"} · ${t("Manşet Denge", "Headline")}: ${signedFmt(c.latest.fiscal_bal, 1)}%`
    })).sort((a, b) => a.value - b.value);
    const capbSvg = C.renderHorizontalBars(document.getElementById("capbHost"), capbItems, { unit: "%", dec: 1, lang: state.lang, diverging: true, signed: true, posColor: "#0f766e", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("capbCard"), () => capbSvg, () => ({ headers: [t("Ülke", "Country"), "CAPB (% Pot. GSYH)"], rows: capbItems.map((x) => [x.label, x.value]) }), "g20-capb", { title: t("G20 Yapısal Faiz Dışı Denge — CAPB (IMF Fiscal Monitor)", "G20 Cyclically Adjusted Primary Balance — CAPB") });

    // Debt Sustainability Scatter Matrix
    const dmSvg = C.renderDebtMatrix(document.getElementById("debtMatrixHost"), DATA.countries, state.lang, (code) => navigate(`ulke/${code}`));
    document.querySelector("#debtMatrixCard [data-act='png']").addEventListener("click", () => C.exportSvgToPng(dmSvg, "g20-borc-surdurulebilirligi-rg", { title: t("G20 Borç Sürdürülebilirliği Matrisi (r − g vs Faiz Dışı Denge)", "G20 Debt Sustainability Matrix (r − g vs Primary Balance)") }));

    // Sovereign Table
    const sovSorted = [...DATA.countries].sort((a, b) => b.sovereign.rating_score - a.sovereign.rating_score || a.latest.debt_gdp - b.latest.debt_gdp);
    document.getElementById("sovereignTableWrap").innerHTML = `<table class="g20-table">
      <thead><tr>
        <th class="sticky-col">${t("Ülke", "Country")}</th>
        <th>S&amp;P / Moody's / Fitch</th><th>${t("Görünüm", "Outlook")}</th>
        <th class="num">${t("Brüt/Net Borç", "Gross/Net")}</th>
        <th class="num">GFN %</th>
        <th class="num">CAPB</th>
        <th class="num">${t("Vergi %", "Tax %")}</th>
        <th class="num">${t("Ort. Vade", "Mat.")}</th>
        <th class="num">${t("Döviz %", "FX %")}</th>
        <th>${t("Aktif Mali Kural", "Fiscal Rule")}</th>
        <th>${t("Birincil Kaynak", "Source")}</th>
      </tr></thead>
      <tbody>${sovSorted.map((c) => {
        const s = c.sovereign, L = c.latest;
        const outCls = s.outlook === "Negative" ? "st-con" : s.outlook === "Positive" ? "st-exp" : "st-rec";
        return `<tr class="clickable ${c.code === "TUR" ? "row-tur" : ""}" data-code="${c.code}">
          <td class="sticky-col"><strong>${flag(c.code, 17)} ${c.name[state.lang]}</strong></td>
          <td><span class="rating-badge ${ratingClass(s.rating_score)}">${s.sp}</span> <span style="font-size:.73rem;color:var(--muted)">${s.moodys} · ${s.fitch}</span></td>
          <td><span class="status-pill ${outCls}">${s.outlook}</span></td>
          <td class="num"><strong>%${fmt(L.debt_gdp, 1)}</strong> / ${L.net_debt_gdp !== null ? "%" + fmt(L.net_debt_gdp, 1) : "—"}</td>
          <td class="num ${L.gfn_gdp >= 20 ? "cell-neg" : ""}">${fmt(L.gfn_gdp, 1)}%</td>
          <td class="num ${L.capb_gdp !== null && L.capb_gdp < -3 ? "cell-neg" : L.capb_gdp !== null && L.capb_gdp > 0 ? "cell-pos" : ""}">${L.capb_gdp !== null ? signedFmt(L.capb_gdp, 1) + "%" : "—"}</td>
          <td class="num">${fmt(L.tax_gdp, 1)}%</td>
          <td class="num">${fmt(s.avg_maturity_yr, 1)} ${t("yıl", "yr")}</td>
          <td class="num ${s.fx_debt_pct >= 30 ? "cell-neg" : s.fx_debt_pct === 0 ? "cell-pos" : ""}">${fmt(s.fx_debt_pct, 1)}%</td>
          <td class="wrap-cell">${t(s.fiscal_rule_tr, s.fiscal_rule_en)}</td>
          <td><a href="${c.fiscal_actuals.ytd.primary_url}" target="_blank" rel="noopener" class="source-badge" onclick="event.stopPropagation()">${t("Resmî", "Official")} ↗</a></td>
        </tr>`;
      }).join("")}</tbody></table>`;
    document.querySelectorAll("#sovereignTableWrap tbody tr[data-code]").forEach((tr) => tr.addEventListener("click", () => navigate(`ulke/${tr.dataset.code}`)));
    document.getElementById("btnDlActCsv").addEventListener("click", downloadActualsCsv);
  }

  /* =========================================================================
     VIEW 3: ÜLKE KARNESİ (DEEP DOSSIER WITH PEER RANKS & JUMP NAV)
     ========================================================================= */
  function renderCountryCard(root) {
    const c = getCountry(state.country), L = c.latest, fa = c.fiscal_actuals, ytd = fa.ytd, sov = c.sovereign;
    const rr = realRate(c), sp = spreadBps(c), ph = cyclePhase(c), lScore = leadingScore(c), pc = gdpPerCapita(c), rg = rMinusG(c);
    const expUsdB = (L.gdp_usd_b * L.exp_gdp) / 100;
    const execClamped = Math.min(100, Math.max(4, ytd.exec_pct));
    const paceClamped = Math.min(100, Math.max(0, ytd.pace_ref_pct));
    const overPace = ytd.exec_pct > ytd.pace_ref_pct + 4 && c.code !== "ARG";

    const rDebtLow = rankOf(c.code, (x) => x.latest.debt_gdp, false);
    const rTaxHigh = rankOf(c.code, (x) => x.latest.tax_gdp, true);
    const rGfnHigh = rankOf(c.code, (x) => x.latest.gfn_gdp, true);
    const rBalHigh = rankOf(c.code, (x) => x.latest.fiscal_bal, true);

    const headlineTr = L.fiscal_bal >= 0
      ? `${c.name.tr} 2026'da +%${fmt(L.fiscal_bal, 1)} bütçe fazlası veriyor; brüt borç %${fmt(L.debt_gdp, 1)}, S&P notu ${sov.sp}`
      : `${c.name.tr} 2026'da GSYH'sinin %${fmt(L.exp_gdp, 1)}'ini harcıyor; bütçe dengesi ${signedFmt(L.fiscal_bal, 1)}%, brüt borç %${fmt(L.debt_gdp, 1)}`;
    const headlineEn = L.fiscal_bal >= 0
      ? `${c.name.en} posts a +${fmt(L.fiscal_bal, 1)}% fiscal surplus in 2026; gross debt ${fmt(L.debt_gdp, 1)}%, S&P ${sov.sp}`
      : `${c.name.en} spends ${fmt(L.exp_gdp, 1)}% of GDP in 2026; fiscal balance ${signedFmt(L.fiscal_bal, 1)}%, gross debt ${fmt(L.debt_gdp, 1)}%`;

    const turBridgeHtml = c.code === "TUR" ? `
      <div class="bridge-card">
        <div>
          <h3 class="bridge-title">${flag("TUR", 19)} ${t("Türkiye İçin 64 Sayfalık Derin Analiz: Kamu Hesabı", "64-Page Deep Dive for Türkiye: Kamu Hesabı")}</h3>
          <p class="bridge-desc">${t("266 kurumun 10 aylık ödenek gerçekleşmeleri, Kasım–Ocak 2027 aylık bütçe tahmin motoru, 81 il haritası ve KÖİ/TVF bilançoları için kardeş platforma geçin.", "Explore 266 ministries' YTD realizations, the Nov–Jan 2027 monthly budget forecast engine, 81-province maps, and PPP/SWF balance sheets on Kamu Hesabı.")}</p>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap">
          <a href="${DATA.meta.kamu_hesabi_url}karne.html" target="_blank" rel="noopener" class="pill-btn red">${t("Aylık Bütçe Karnesi ↗", "Monthly Scorecard ↗")}</a>
          <a href="${DATA.meta.kamu_hesabi_url}butce-tahmini.html" target="_blank" rel="noopener" class="pill-btn teal">${t("Bütçe Tahmin Motoru ↗", "Forecast Engine ↗")}</a>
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

      <!-- User-friendly in-page jump navigation -->
      <nav class="jump-strip" aria-label="${t("Karne bölümleri", "Dossier sections")}">
        <span class="context-label" style="margin-right:4px">${t("BÖLÜMLER:", "SECTIONS:")}</span>
        <a href="#secYtd">${t("Fiilî Gerçekleşme", "YTD Actuals")}</a>
        <a href="#secHealth">${t("Kamu Maliyesi Karnesi", "Fiscal Health")}</a>
        <a href="#secCofog">${t("Harcama Yapısı", "Spending Mix")}</a>
        <a href="#secCharts">${t("9 Yıllık Grafikler", "9-Year Charts")}</a>
        <a href="#secAnnual">${t("2019–2027 Tablo", "2019–2027 Table")}</a>
      </nav>

      ${turBridgeHtml}

      <!-- 2026 YTD / Final National Treasury Realization Box -->
      <section class="actual-hero-box" id="secYtd">
        <div class="actual-top-row">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:5px">
              <span class="status-pill ${ytd.status === "final" ? "st-exp" : "st-rec"}">${t(ytd.period_tr, ytd.period_en)}</span>
              <a href="${ytd.primary_url}" target="_blank" rel="noopener" class="source-badge">${t(ytd.source_tr, ytd.source_en)} ↗</a>
              <span style="font-size:.74rem;color:var(--muted)">${t(fa.fiscal_year_tr, fa.fiscal_year_en)}</span>
            </div>
            <h2 class="card-title">${t("Fiilî Hazine Gerçekleşmesi & Bütçe Hedefi Takibi", "Actual Treasury Execution & Budget Target Tracking")} ${infoBadge("ytd_exec")}</h2>
          </div>
          <div style="text-align:right;font-size:.79rem;color:var(--ink-2)">
            <div>2025 ${t("Kesin", "Actual")}: <strong>${signedFmt(fa.y2025_act.bal, 1)}%</strong> <span style="color:var(--muted)">(${t("Hedef", "Plan")}: ${signedFmt(fa.y2025_budget, 1)}%)</span></div>
            <div>2026 ${t("Hedef", "Plan")}: <strong>${signedFmt(fa.y2026_budget, 1)}%</strong> → 2026T: <strong style="color:${fa.y2026_dev_pp < 0 ? "var(--red)" : "var(--green)"}">${signedFmt(fa.y2026_est, 1)}% (${signedFmt(fa.y2026_dev_pp, 1)} p)</strong> · 2027B: <strong>${signedFmt(fa.y2027_budget, 1)}%</strong></div>
          </div>
        </div>
        <div class="actual-kpis">
          <div class="actual-stat"><div class="actual-stat-lbl">${t("Fiilî Gelir", "Actual Revenue")}</div><div class="actual-stat-val" style="color:var(--teal)">${ytd.rev_local}</div><div class="actual-stat-sub">${t("Genel devlet (IMF):", "Gen. govt (IMF):")} %${fmt(L.rev_gdp, 1)} GSYH</div></div>
          <div class="actual-stat"><div class="actual-stat-lbl">${t("Fiilî Harcama", "Actual Outlays")}</div><div class="actual-stat-val">${ytd.exp_local}</div><div class="actual-stat-sub">${t("Genel devlet (IMF):", "Gen. govt (IMF):")} %${fmt(L.exp_gdp, 1)} GSYH</div></div>
          <div class="actual-stat"><div class="actual-stat-lbl">${t("Fiilî Bütçe Dengesi", "Actual Balance")}</div><div class="actual-stat-val" style="color:${L.fiscal_bal >= 0 ? "var(--green)" : "var(--red)"}">${ytd.bal_local}</div><div class="actual-stat-sub">${t("Faiz dışı:", "Primary:")} ${signedFmt(L.primary_bal, 1)}% · <span class="rank-pill">${t("Denge Sırası", "Bal Rank")}: ${rBalHigh}</span></div></div>
          <div class="actual-stat">
            <div class="actual-stat-lbl">${t("Bütçe Gerçekleşme Hızı", "Execution Pace")}</div>
            <div class="actual-stat-val" style="color:${overPace ? "var(--red)" : "var(--teal)"}">%${fmt(ytd.exec_pct, 1)}</div>
            <div class="exec-meter-wrap">
              <div class="exec-meter"><div class="exec-fill" style="width:${execClamped}%;background:${overPace ? "#c8102e" : "#0b5d63"}"></div><div class="exec-pace-mark" style="left:${paceClamped}%"></div></div>
              <div class="actual-stat-sub" style="margin-top:4px">${t("Takvim referansı:", "Calendar pace:")} %${fmt(ytd.pace_ref_pct, 1)}</div>
            </div>
          </div>
        </div>
        <p style="margin:0;font-size:.84rem;color:var(--ink-2)"><strong>${t("Resmî Gerçekleşme Özeti:", "Official Execution Summary:")}</strong> ${t(ytd.note_tr, ytd.note_en)}</p>
      </section>

      <!-- Core Public Finance Health Strip (6 Institutional Indicators with G20 Ranks!) -->
      <section id="secHealth">
        <div class="grid-6">
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Brüt / Net Borç", "Gross / Net Debt")} ${infoBadge("net_debt")}</span></div><div class="lead-tile-val" style="font-size:1.22rem;color:${L.debt_gdp >= 100 ? "var(--red)" : "var(--ink)"}">%${fmt(L.debt_gdp, 1)} <span style="font-size:.86rem;color:var(--teal)">/ ${L.net_debt_gdp !== null ? "%" + fmt(L.net_debt_gdp, 1) : "—"}</span></div><div class="lead-tile-foot">${t("En düşük borç sırası:", "Lowest debt rank:")} <span class="rank-pill">${rDebtLow}</span></div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Yapısal (CAPB)", "CAPB")} ${infoBadge("capb")}</span></div><div class="lead-tile-val" style="font-size:1.22rem;color:${L.capb_gdp !== null && L.capb_gdp < -2 ? "var(--red)" : "var(--teal)"}">${L.capb_gdp !== null ? signedFmt(L.capb_gdp, 1) + "%" : "—"}</div><div class="lead-tile-foot">2025: <strong>${L.capb_2025 !== null ? signedFmt(L.capb_2025, 1) + "%" : "—"}</strong> · IMF FM</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Vergi / GSYH", "Tax / GDP")} ${infoBadge("tax_gdp")}</span></div><div class="lead-tile-val" style="font-size:1.22rem">%${fmt(L.tax_gdp, 1)}</div><div class="lead-tile-foot">${t("Sıra:", "Rank:")} <span class="rank-pill">${rTaxHigh}</span> · ${L.tax_src.split(" ")[0]}</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>GFN ${infoBadge("gfn", true)}</span></div><div class="lead-tile-val" style="font-size:1.22rem;color:${L.gfn_gdp >= 20 ? "var(--red)" : "var(--ink)"}">%${fmt(L.gfn_gdp, 1)}</div><div class="lead-tile-foot">${t("Vade:", "Mat:")} ${fmt(sov.avg_maturity_yr, 1)} ${t("yıl", "yr")} · <span class="rank-pill">${rGfnHigh}</span></div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Uyum (pb−pb*)", "Gap (pb−pb*)")} ${infoBadge("fiscal_gap", true)}</span></div><div class="lead-tile-val" style="font-size:1.22rem;color:${L.fiscal_gap_pp < -0.5 ? "var(--red)" : "var(--green)"}">${signedFmt(L.fiscal_gap_pp, 1)} <span style="font-size:.82rem">p</span></div><div class="lead-tile-foot">pb*: <strong>${signedFmt(L.pb_star, 1)}%</strong> · r−g: ${signedFmt(rg, 1)}p</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Kredi & FX Borç", "Rating & FX")} ${infoBadge("sovereign_rating")}</span></div><div class="lead-tile-val" style="font-size:1.18rem">${sov.sp} <span style="font-size:.82rem;color:var(--muted)">/ ${sov.moodys}</span></div><div class="lead-tile-foot">${t("Döviz borç:", "FX debt:")} <strong>%${fmt(sov.fx_debt_pct, 1)}</strong> · ${sov.outlook}</div></div>
        </div>
      </section>

      <!-- COFOG Spending Composition + Core KPIs -->
      <section class="card" id="secCofog">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Kamu Harcaması Fonksiyonel Dağılımı (COFOG · 100 Kare = %100)", "Functional Public Spending Composition (COFOG · 100 Squares = 100%)")} ${infoBadge("cofog")}</h2>
            <p class="card-sub">${t(`2026 genel devlet harcaması: ~$${fmt(expUsdB, 0)} mr USD (GSYH'nin %${fmt(L.exp_gdp, 1)}'i · Sosyal %${fmt(L.social_gdp, 1)} · Altyapı %${fmt(L.infra_gdp, 1)} · Savunma %${fmt(L.defense_gdp, 1)})`, `2026 general govt outlays: ~$${fmt(expUsdB, 0)}B (${fmt(L.exp_gdp, 1)}% GDP · Social ${fmt(L.social_gdp, 1)}% · Infra ${fmt(L.infra_gdp, 1)}% · Defense ${fmt(L.defense_gdp, 1)}%)`)}</p>
          </div>
        </div>
        <div class="hero-split">
          <div><div class="waffle-grid" id="waffleGrid"></div><p style="font-size:.73rem;color:var(--muted);margin:10px 0 0">${t("Her kare toplam harcamanın %1'ini gösterir. Vurgulamak için satırların üzerine gelin.", "Each square equals 1% of public outlays. Hover legend items to highlight.")}</p></div>
          <div class="waffle-legend" id="waffleLegend"></div>
          <div class="kpi-stack">
            <div class="kpi-block"><div class="kpi-lbl">${t("Nominal GSYH & Kişi Başı", "Nominal GDP & Per Capita")}</div><div class="kpi-val">$${fmt(L.gdp_usd_b, 0)} ${t("mr", "B")}</div><div class="kpi-note">${t("Kişi başı:", "Per capita:")} <strong>$${fmt(pc, 0)}</strong> · ${t("Nüfus:", "Pop:")} ${fmt(c.pop_m, 1)} mn${L.ppp_world_share ? ` · PPP: %${fmt(L.ppp_world_share, 1)}` : ""}</div></div>
            <div class="kpi-block"><div class="kpi-lbl">${t("Para Politikası (14 Ara 2026)", "Monetary Policy (Dec 14, 2026)")}</div><div class="kpi-val">%${fmt(L.policy_rate, 2)} <span style="font-size:.9rem;color:${rr >= 0 ? "var(--teal)" : "var(--red)"}">(${t("Reel", "Real")} ${signedFmt(rr, 1)}%)</span></div><div class="kpi-note">${t(c.monetary.last_move_tr, c.monetary.last_move_en)}</div></div>
            <div class="kpi-block"><div class="kpi-lbl">${t("Tahvil Eğrisi & Dış Tamponlar", "Yield Curve & FX Buffers")}</div><div class="kpi-val">10Y %${fmt(L.y10, 2)} <span style="font-size:.86rem;color:${sp < 0 ? "var(--red)" : "var(--teal)"}">(${sp >= 0 ? "+" : ""}${sp} bp)</span></div><div class="kpi-note">${t("Rezerv (WB/MB):", "Reserves:")} <strong>$${fmt(L.reserves_b, 1)} mr</strong> · ${t("Cari:", "CA:")} ${signedFmt(L.ca_gdp, 1)}%</div></div>
            <div class="kpi-block"><div class="kpi-lbl">${t("Öncü Döngü & Aktif Mali Kural", "Leading Cycle & Fiscal Rule")}</div><div class="kpi-val" style="font-size:1.05rem">CLI ${fmt(L.cli, 1)} · PMI ${fmt(L.pmi, 1)} <span style="font-size:.85rem;color:${lScore >= 0 ? "var(--teal)" : "var(--red)"}">(${lScore >= 0 ? "+" : ""}${lScore})</span></div><div class="kpi-note">${t(sov.fiscal_rule_tr, sov.fiscal_rule_en)}</div></div>
          </div>
        </div>
      </section>

      <div class="editorial-note" style="margin-bottom:18px"><strong>${t("Analist Değerlendirmesi:", "Analyst Assessment:")}</strong> ${c.notes[state.lang]}</div>

      <div id="secCharts">${renderUnitBarHtml()}</div>

      <div class="grid-2">
        <section class="card" id="ccFiscalCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Bütçe Dengesi: Gerçekleşme vs Hedef (2019–2027B)", "Fiscal Balance: Actual vs Plan (2019–2027B)")}</h2><p class="card-sub" id="ccFiscalSub"></p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="ccFiscalHost"></div><div class="chart-table-box" style="display:none"></div>
          <div class="chart-footnote"><span>${t("Sarı eşkenarlar 2025 & 2026 başlangıç bütçe hedeflerini; çubuklar IMF Fiscal Monitor kesin gerçekleşme ve 2026T/2027B patikasını gösterir.", "Amber diamonds mark 2025 & 2026 initial budget plans; bars show IMF Fiscal Monitor actuals & 2026E/2027B track.")}</span></div>
        </section>

        <section class="card" id="ccRevExpCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Kamu Geliri vs Kamu Harcaması (2019–2027B)", "Government Revenue vs Expenditure (2019–2027B)")}</h2><p class="card-sub" id="ccRevExpSub"></p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="chart-legend-bar"><span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ${t("Gelir", "Revenue")}</span><span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> ${t("Harcama", "Expenditure")}</span></div>
          <div class="svg-host" id="ccRevExpHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="ccDebtCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Brüt Kamu Borç Stoku (2019–2027B)", "Gross Public Debt Trajectory (2019–2027B)")} ${infoBadge("debt_gdp")}</h2><p class="card-sub" id="ccDebtSub"></p></div>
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

      <section class="card" id="secAnnual">
        <div class="card-head">
          <div><h2 class="card-title">${t(`${c.name.tr}: 2019–2027 Yıllık Kesin Gerçekleşme & Tahmin Tablosu`, `${c.name.en}: 2019–2027 Annual Actuals & Forecast Table`)}</h2><p class="card-sub">${t("IMF WEO & Fiscal Monitor (Eki 2026) · 2019–2025 Kesin · 2026T YTD/Tahmin · 2027B Bütçe/Program", "IMF WEO & Fiscal Monitor (Oct 2026) · 2019–2025 Actual · 2026E YTD/Track · 2027B Plan")}</p></div>
          <div class="card-tools"><button class="pill-btn teal" id="btnDlCountryCsv">↓ CSV</button></div>
        </div>
        <div class="table-wrap" id="ccAnnualTable"></div>
      </section>
    `;

    // Smooth jump-strip scroll without mutating URL hash router
    root.querySelectorAll(".jump-strip a").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }));

    bindInlineUnitBar(root);
    C.renderWaffle(document.getElementById("waffleGrid"), document.getElementById("waffleLegend"), c.waffle, DATA.waffleCategories, L.exp_gdp, L.gdp_usd_b, state.lang);

    const yrs = DATA.meta.years;
    const fcIdx = yrs.indexOf(DATA.meta.forecast_from);

    const fiscS = transformSeries(c, "fiscal_bal");
    document.getElementById("ccFiscalSub").textContent = `${t("Birim:", "Unit:")} ${fiscS.unit}`;
    const tDots = state.unit === "pct_gdp" ? yrs.map((y) => (y === 2025 ? fa.y2025_budget : y === 2026 ? fa.y2026_budget : null)) : null;
    const fiscSvg = C.renderBarChart(document.getElementById("ccFiscalHost"), { labels: yrs, values: fiscS.values, targetDots: tDots, unit: fiscS.unit, diverging: true, posColor: "#0b5d63", negColor: "#c8102e", forecastFromIdx: fcIdx, dec: fiscS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccFiscalCard"), () => fiscSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Bütçe Dengesi", "Fiscal Balance")} (${fiscS.unit})`], rows: yrs.map((y, i) => [y, fiscS.values[i]]) }), `${c.code.toLowerCase()}-butce-dengesi`, { title: `${c.name[state.lang]}: ${t("Bütçe Dengesi (2019–2027B)", "Fiscal Balance")}`, sub: fiscS.unit });

    const revS = transformSeries(c, "rev_gdp"), expS = transformSeries(c, "exp_gdp");
    document.getElementById("ccRevExpSub").textContent = `${t("Birim:", "Unit:")} ${revS.unit}`;
    const revExpSvg = C.renderGroupedBarChart(document.getElementById("ccRevExpHost"), {
      labels: yrs, series: [{ name: t("Kamu Geliri", "Revenue"), color: "#0b5d63", values: revS.values }, { name: t("Kamu Harcaması", "Expenditure"), color: "#c8102e", values: expS.values }],
      unit: revS.unit, dec: revS.dec, lang: state.lang, forecastFromIdx: fcIdx
    });
    attachChartTools(document.getElementById("ccRevExpCard"), () => revExpSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Gelir", "Rev")} (${revS.unit})`, `${t("Harcama", "Exp")} (${expS.unit})`], rows: yrs.map((y, i) => [y, revS.values[i], expS.values[i]]) }), `${c.code.toLowerCase()}-gelir-harcama`, { title: `${c.name[state.lang]}: ${t("Gelir vs Harcama", "Revenue vs Expenditure")}`, sub: revS.unit });

    const debtS = transformSeries(c, "debt_gdp");
    document.getElementById("ccDebtSub").textContent = `${t("Birim:", "Unit:")} ${debtS.unit}`;
    const debtSvg = C.renderBarChart(document.getElementById("ccDebtHost"), { labels: yrs, values: debtS.values, unit: debtS.unit, color: "#c8102e", forecastFromIdx: fcIdx, dec: debtS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccDebtCard"), () => debtSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Brüt Borç", "Gross Debt")} (${debtS.unit})`], rows: yrs.map((y, i) => [y, debtS.values[i]]) }), `${c.code.toLowerCase()}-kamu-borcu`, { title: `${c.name[state.lang]}: ${t("Kamu Borç Stoku", "Public Debt")}`, sub: debtS.unit });

    const primSeries = [
      { name: t("Faiz Dışı Denge", "Primary Balance"), shortName: t("F.Dışı", "Primary"), color: "#0b5d63", values: c.series.primary_bal },
      { name: t("Net Faiz Yükü", "Interest Cost"), shortName: t("Faiz", "Interest"), color: "#d97706", values: c.series.interest_gdp }
    ];
    const primSvg = C.renderLineChart(document.getElementById("ccPrimHost"), { labels: yrs, series: primSeries, unit: "% GSYH", dec: 1, lang: state.lang, refLine: 0, forecastFromIdx: fcIdx, height: 275 });
    attachChartTools(document.getElementById("ccPrimCard"), () => primSvg, () => ({ headers: [t("Yıl", "Year"), t("Faiz Dışı (%)", "Primary (%)"), t("Faiz Gideri (%)", "Interest (%)")], rows: yrs.map((y, i) => [y, c.series.primary_bal[i], c.series.interest_gdp[i]]) }), `${c.code.toLowerCase()}-faiz-disi`, { title: `${c.name[state.lang]}: ${t("Faiz Dışı Denge & Faiz Yükü", "Primary Balance & Interest")}` });

    const macroSeries = [
      { name: t("Reel Büyüme", "Real Growth"), shortName: t("Büyüme", "Growth"), color: "#0b5d63", values: c.series.gdp_growth },
      { name: t("TÜFE Enflasyon", "CPI Inflation"), shortName: t("TÜFE", "CPI"), color: "#c8102e", values: c.series.cpi },
      { name: t("Politika Faizi", "Policy Rate"), shortName: t("Faiz", "Policy"), color: "#1d4ed8", values: c.series.policy_rate }
    ];
    const macroSvg = C.renderLineChart(document.getElementById("ccMacroHost"), { labels: yrs, series: macroSeries, unit: "%", dec: 1, lang: state.lang, refLine: 0, forecastFromIdx: fcIdx, height: 275 });
    attachChartTools(document.getElementById("ccMacroCard"), () => macroSvg, () => ({ headers: [t("Yıl", "Year"), t("Büyüme %", "Growth %"), t("TÜFE %", "CPI %"), t("Faiz %", "Policy %")], rows: yrs.map((y, i) => [y, c.series.gdp_growth[i], c.series.cpi[i], c.series.policy_rate[i]]) }), `${c.code.toLowerCase()}-makro`, { title: `${c.name[state.lang]}: ${t("Büyüme, Enflasyon ve Politika Faizi", "Growth, CPI & Policy Rate")}` });

    const caS = transformSeries(c, "ca_gdp");
    document.getElementById("ccCaSub").textContent = `${t("Birim:", "Unit:")} ${caS.unit}`;
    const caSvg = C.renderBarChart(document.getElementById("ccCaHost"), { labels: yrs, values: caS.values, unit: caS.unit, diverging: true, posColor: "#0b5d63", negColor: "#d97706", forecastFromIdx: fcIdx, dec: caS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccCaCard"), () => caSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Cari Denge", "Current Account")} (${caS.unit})`], rows: yrs.map((y, i) => [y, caS.values[i]]) }), `${c.code.toLowerCase()}-cari-denge`, { title: `${c.name[state.lang]}: ${t("Cari Denge", "Current Account")}`, sub: caS.unit });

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
      [t("Brüt Kamu Borcu (% GSYH)", "Gross Public Debt (% GDP)"), c.series.debt_gdp, 1],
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
     VIEW 4: DÖNGÜ SAATİ & ÖNCÜ GÖSTERGELER
     ========================================================================= */
  function renderCycleView(root) {
    const groups = { exp: [], rec: [], slo: [], con: [] };
    DATA.countries.forEach((c) => groups[cyclePhase(c).key].push(c));

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">${t("ÖNCÜ GÖSTERGE & PARA POLİTİKASI RADARI", "LEADING CYCLE & MONETARY RADAR")}</div>
        <h1 class="editorial-h1">${t("G20 İş Döngüsü Saati: Büyüme ivmesi, getiri eğrisi ve reel faiz ayrışması", "G20 Business Cycle Clock: Leading momentum, yield curves & real rate divergence")}</h1>
        <p class="hero-lead">${t("OECD Bileşik Öncü Göstergesi (CLI), 3 aylık ivme, imalat PMI, 10Y–2Y getiri eğrisi ve Aralık 2026 merkez bankası kararlarıyla güncellenen reel politika faizleri.", "Real-time cyclical positioning via OECD CLI level & momentum, PMI, 10Y–2Y yield curves, and Dec 2026 central bank real policy rates.")}</p>
      </section>

      <section class="card" id="clockCard">
        <div class="card-head">
          <div><h2 class="card-title">${t("4 Kadranlı G20 Döngü Saati (Aralık 2026)", "4-Quadrant G20 Cycle Clock (Dec 2026)")} ${infoBadge("cli")}</h2><p class="card-sub">${t("Daire boyutu nominal GSYH ile orantılıdır. Detaylı karne için herhangi bir ülkeye tıklayın.", "Bubble size scales with nominal GDP. Click any country bubble or badge to open its dossier.")}</p></div>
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
            <div><h2 class="card-title">${t("Ex-Post Reel Politika Faizi (14 Ara 2026)", "Ex-Post Real Policy Rate (Dec 14, 2026)")} ${infoBadge("real_rate", true)}</h2><p class="card-sub">${t("Güncel merkez bankası politika faizi − IMF 2026 TÜFE", "Latest central bank policy rate minus IMF 2026 CPI")}</p></div>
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

    const realItems = DATA.countries.map((c) => ({ code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: realRate(c), sub: `${t("Faiz", "Rate")}: %${fmt(c.latest.policy_rate, 2)} · ${t("TÜFE", "CPI")}: %${fmt(c.latest.cpi, 1)} (${t(c.monetary.last_move_tr, c.monetary.last_move_en)})` })).sort((a, b) => b.value - a.value);
    const realSvg = C.renderHorizontalBars(document.getElementById("realRateHost"), realItems, { unit: "%", dec: 1, lang: state.lang, diverging: true, signed: true, posColor: "#0b5d63", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("realRateCard"), () => realSvg, () => ({ headers: [t("Ülke", "Country"), t("Reel Faiz (%)", "Real Rate (%)")], rows: realItems.map((x) => [x.label, x.value]) }), "g20-reel-faiz", { title: t("G20 Ex-Post Reel Politika Faizi (%)", "G20 Ex-Post Real Policy Rate (%)") });

    root.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => navigate(`ulke/${b.dataset.jump}`)));
  }

  /* =========================================================================
     VIEW 5: ÇOKLU ÜLKE KIYASLA
     ========================================================================= */
  function renderCompareView(root) {
    const palette = ["#c8102e", "#0b5d63", "#1d4ed8", "#d97706"];
    const metrics = [
      { key: "fiscal_bal", label: t("Bütçe Dengesi", "Fiscal Balance") },
      { key: "debt_gdp", label: t("Brüt Kamu Borcu", "Gross Public Debt") },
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
        <p class="hero-lead">${t("Hazır analitik grupları tek tıkla yükleyin veya kendi 4 ülkenizi seçip paylaşılabilir link üretin.", "Load a research peer group or select up to 4 countries across 12 fiscal and macro series with instant unit conversion and shareable URLs.")}</p>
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
        <div class="card-head"><h2 class="card-title">${t("Seçili Ülkeler: Kamu Maliyesi, Gerçekleşme ve Risk Karnesi", "Selected Economies: Public Finance, Actuals & Risk Scorecard")}</h2></div>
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
      [t("Kredi Notu (S&P / Moody's)", "Rating (S&P / Moody's)"), (c) => `${c.sovereign.sp} / ${c.sovereign.moodys} (${c.sovereign.outlook})`],
      [t("2025 Kesin Denge (IMF FM)", "2025 Final Balance (IMF FM)"), (c) => signedFmt(c.fiscal_actuals.y2025_act.bal, 1) + "%"],
      [t("2026 Hedef → 2026T (Sapma)", "2026 Plan → 2026E (Dev)"), (c) => `${signedFmt(c.fiscal_actuals.y2026_budget, 1)}% → ${signedFmt(c.fiscal_actuals.y2026_est, 1)}% (${signedFmt(c.fiscal_actuals.y2026_dev_pp, 1)}p)`],
      [t("2026 Fiilî Hazine Dengesi (YTD)", "2026 Actual Treasury Bal."), (c) => `${c.fiscal_actuals.ytd.bal_local} (${t(c.fiscal_actuals.ytd.period_tr, c.fiscal_actuals.ytd.period_en)})`],
      [t("Yapısal Denge — CAPB", "Structural Balance — CAPB"), (c) => c.latest.capb_gdp !== null ? signedFmt(c.latest.capb_gdp, 1) + "%" : "—"],
      [t("Brüt Borç / Net Borç (% GSYH)", "Gross / Net Debt (% GDP)"), (c) => `%${fmt(c.latest.debt_gdp, 1)} / ${c.latest.net_debt_gdp !== null ? "%" + fmt(c.latest.net_debt_gdp, 1) : "—"}`],
      [t("Brüt Finansman İhtiyacı (GFN)", "Gross Financing Needs (GFN)"), (c) => `%${fmt(c.latest.gfn_gdp, 1)}`],
      [t("Mali Uyum Boşluğu (pb − pb*)", "Fiscal Adj. Gap (pb − pb*)"), (c) => `${signedFmt(c.latest.fiscal_gap_pp, 1)} p`],
      [t("Vergi Yükü / GSYH (OECD 2026)", "Tax-to-GDP (OECD 2026)"), (c) => `%${fmt(c.latest.tax_gdp, 1)}`],
      [t("Faiz Gideri / Kamu Geliri", "Debt Interest / Revenue"), (c) => `%${fmt(c.latest.interest_rev, 1)}`],
      [t("Ort. Borç Vadesi / Döviz Borç", "Avg Maturity / FX Debt"), (c) => `${fmt(c.sovereign.avg_maturity_yr, 1)} ${t("yıl", "yr")} / %${fmt(c.sovereign.fx_debt_pct, 1)}`],
      [t("Politika Faizi / Reel Faiz", "Policy / Real Rate"), (c) => `%${fmt(c.latest.policy_rate, 2)} (${signedFmt(realRate(c), 1)}%)`],
      [t("Reel Büyüme / TÜFE", "Real Growth / CPI"), (c) => `%${fmt(c.latest.gdp_growth, 1)} / %${fmt(c.latest.cpi, 1)}`]
    ];
    document.getElementById("cmpScoreTable").innerHTML = `<table class="g20-table"><thead><tr><th class="sticky-col">${t("Gösterge", "Indicator")}</th>${selected.map(({ c, color }) => `<th class="num" style="border-top:3px solid ${color}">${flag(c.code, 16)} ${c.name[state.lang]}</th>`).join("")}</tr></thead><tbody>${scoreRows.map(([lbl, fn]) => `<tr><td class="sticky-col"><strong>${lbl}</strong></td>${selected.map(({ c }) => `<td class="num">${fn(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

    const qs = `c=${state.compareCodes.filter(Boolean).join(",")}&m=${state.compareMetric}&u=${state.unit}`;
    history.replaceState(null, "", `#kiyasla?${qs}`);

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
     VIEW 6: YÖNTEM, BİRİNCİL KAYNAK DENETİMİ & SÖZLÜK
     ========================================================================= */
  function renderMethodView(root) {
    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">${t("BİRİNCİL KAYNAK DENETİMİ & AÇIK VERİ", "PRIMARY-SOURCE AUDIT & OPEN DATA")}</div>
        <h1 class="editorial-h1">${t("Veri Kaynakları, Doğrulama Metodolojisi ve Açık Veri", "Official Sources, Verification Methodology & Open Data")}</h1>
        <p class="hero-lead">${t("Tüm makro-mali seriler doğrudan birincil kurumlardan (IMF DataMapper Fiscal Monitor & WEO API, OECD Revenue Statistics 2026, Dünya Bankası WDI ve 20 ulusal hazine) çekilerek doğrulanmıştır.", "Every fiscal and macro series is audited directly against primary institutions: IMF Fiscal Monitor & WEO API, OECD Revenue Statistics 2026, World Bank WDI, and 20 national Treasuries.")}</p>
      </section>
      <div class="grid-2">
        <section class="card">
          <h2 class="card-title" style="margin-bottom:12px">${t("Birincil Resmî Veri Kaynakları", "Primary Official Data Sources")}</h2>
          <ul style="padding-left:18px;margin:0;line-height:1.85;font-size:.87rem">${DATA.meta.sources.map((s) => `<li><strong>${s.id}:</strong> <a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></li>`).join("")}</ul>
          <div class="editorial-note" style="margin-top:14px">
            <strong>${t("Genel Devlet vs Merkezi Bütçe Kapsam Şeffaflığı:", "General Government vs Central Budget Scope:")}</strong>
            ${t("Ülkeler arası kıyaslamalarda (GSYH oranları, 2019–2027 serileri, Brüt/Net Borç ve CAPB) IMF Fiscal Monitor'ün standart 'Genel Devlet' (merkezi + eyalet/yerel + sosyal güvenlik) tanımı kullanılır. Yıl içi (YTD) yerel para birimi gerçekleşme kartları ise doğrudan ulusal hazinelerin (ABD MTS federal bütçe, Hindistan CGA merkezi bütçe, Türkiye HMB Muhasebat merkezi yönetim, Çin MoF, İngiltere ONS, Destatis, ISTAT, BCB, SHCP, APBN) yayımladığı son resmî bültenlere bağlanır.", "Cross-country % of GDP ratios, Gross/Net Debt, and CAPB follow IMF Fiscal Monitor harmonized 'General Government' standards (central + subnational + social security). YTD local-currency cards link directly to national Treasury monthly releases (US MTS, India CGA, Türkiye HMB, China MoF, UK ONS, Destatis, ISTAT, BCB, SHCP, APBN).")}
          </div>
        </section>
        <section class="card">
          <h2 class="card-title" style="margin-bottom:12px">${t("Canlı IMF Fiscal Monitor API Senkronizasyonu & Açık Veri", "Live IMF Fiscal Monitor Sync & Open Data")}</h2>
          <p style="font-size:.87rem;color:var(--ink-2);margin-top:0">${t("Hem Python veri boru hattı (scripts/fetch_g20_data.py) hem de tarayıcı içi canlı düğme doğrudan IMF Fiscal Monitor resmi kodlarını (GGR_G01_GDP_PT, G_X_G01_GDP_PT, GGXCNL_G01_GDP_PT, GGXONLB_G01_GDP_PT, GGCBP_G01_PGDP_PT, G_XWDG_G01_GDP_PT, GGXWDN_G01_GDP_PT) sorgular.", "Both the Python refresh script and live browser sync query live IMF Fiscal Monitor primary codes (Revenue, Expenditure, Overall & Primary Balance, CAPB, Gross & Net Debt).")}</p>
          <pre style="background:var(--surface-2);padding:11px 13px;border-radius:8px;overflow:auto;font-size:.79rem;font-family:var(--mono);border:1px solid var(--border)">python scripts/fetch_g20_data.py</pre>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
            <button class="pill-btn teal" id="btnMethodLive">↻ ${t("Canlı IMF Fiscal Monitor Senkronize Et", "Sync Live IMF Fiscal Monitor")}</button>
            <button class="pill-btn" id="btnMethodJson">↓ g20_data.json</button>
            <button class="pill-btn" id="btnMethodCsv">↓ ${t("Tam Maliye Raporu (CSV)", "Full Fiscal Report (CSV)")}</button>
          </div>
        </section>
      </div>
      <section class="card">
        <h2 class="card-title" style="margin-bottom:14px">${t("Kamu Maliyesi ve Makro Sözlüğü (Sade Türkçe)", "Public Finance & Macro Glossary")}</h2>
        <div class="grid-2">${Object.entries(DATA.glossary).map(([k, g]) => `<div style="padding:12px 14px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"><div style="font-weight:700;margin-bottom:4px;color:var(--ink)">${state.lang === "tr" ? g.title_tr : g.title_en}</div><div style="font-size:.83rem;color:var(--ink-2)">${state.lang === "tr" ? g.body_tr : g.body_en}</div></div>`).join("")}</div>
      </section>
    `;
    document.getElementById("btnMethodLive").addEventListener("click", tryLiveBrowserSync);
    document.getElementById("btnMethodJson").addEventListener("click", downloadFullJson);
    document.getElementById("btnMethodCsv").addEventListener("click", downloadActualsCsv);
  }

  /* ---------- Live IMF Fiscal Monitor Sync & Exports ---------- */
  async function tryLiveBrowserSync() {
    showToast(t("IMF Fiscal Monitor canlı API bağlantısı deneniyor...", "Connecting to live IMF Fiscal Monitor API..."));
    const imfMap = { USA: "USA", CHN: "CHN", EUN: "EURO", DEU: "DEU", JPN: "JPN", IND: "IND", GBR: "GBR", FRA: "FRA", ITA: "ITA", CAN: "CAN", BRA: "BRA", KOR: "KOR", MEX: "MEX", AUS: "AUS", RUS: "RUS", TUR: "TUR", IDN: "IDN", SAU: "SAU", ARG: "ARG", ZAF: "ZAF" };
    const codes = Object.values(imfMap).join("/");
    const indicators = [
      ["G_XWDG_G01_GDP_PT", "debt_gdp"], ["GGXWDN_G01_GDP_PT", "net_debt_gdp"],
      ["GGXCNL_G01_GDP_PT", "fiscal_bal"], ["GGXONLB_G01_GDP_PT", "primary_bal"],
      ["GGR_G01_GDP_PT", "rev_gdp"], ["G_X_G01_GDP_PT", "exp_gdp"],
      ["GGCBP_G01_PGDP_PT", "capb_gdp"], ["NGDP_RPCH", "gdp_growth"], ["PCPIPCH", "cpi"]
    ];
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
          if (c.series[localKey]) {
            DATA.meta.years.forEach((yr, idx) => {
              if (typeof sMap[String(yr)] === "number") { c.series[localKey][idx] = +sMap[String(yr)].toFixed(2); updated++; }
            });
          }
          if (typeof sMap["2026"] === "number") { c.latest[localKey] = +sMap["2026"].toFixed(2); updated++; }
        });
      }
      if (updated > 0) { showToast(t(`Canlı IMF Fiscal Monitor senkronizasyonu tamam: ${updated} veri noktası güncellendi.`, `Live IMF FM sync complete: ${updated} data points refreshed.`)); renderApp(); }
      else showToast(t("API yanıt vermedi; gömülü doğrulanmış birincil veri kullanılıyor.", "API unreachable; using embedded verified primary data."));
    } catch (_err) {
      showToast(t("Tarayıcı CORS kısıtı nedeniyle canlı çekim engellendi; gömülü veri 14 Aralık 2026 itibarıyla günceldir.", "Blocked by browser CORS; embedded dataset is verified as of Dec 14, 2026."));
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
    const headers = ["ISO3", "Country", "SP_Rating", "GDP_USD_B", "Act2025_PctGDP", "Plan2026_PctGDP", "Track2026_PctGDP", "Dev2026_pp", "CAPB_PctPotGDP", "GrossDebt_PctGDP", "NetDebt_PctGDP", "GFN_PctGDP", "FiscalGap_pp", "TaxToGDP_Pct", "Int_PctRev", "PolicyRate", "CPI", "Growth"];
    const rows = DATA.countries.map((c) => [c.code, c.name[state.lang], c.sovereign.sp, c.latest.gdp_usd_b, c.fiscal_actuals.y2025_act.bal, c.fiscal_actuals.y2026_budget, c.fiscal_actuals.y2026_est, c.fiscal_actuals.y2026_dev_pp, c.latest.capb_gdp ?? "", c.latest.debt_gdp, c.latest.net_debt_gdp ?? "", c.latest.gfn_gdp, c.latest.fiscal_gap_pp, c.latest.tax_gdp, c.latest.interest_rev, c.latest.policy_rate, c.latest.cpi, c.latest.gdp_growth]);
    C.downloadCsv(headers, rows, `g20-matris-${DATA.meta.updated_at}`);
    showToast(t("G20 matrisi CSV indirildi", "G20 matrix CSV downloaded"));
  }
  function downloadActualsCsv() {
    const headers = ["ISO3", "Country", "FiscalYear", "2024_Act", "2025_Plan", "2025_Act", "2026_Plan", "2026_Track", "2026_Dev_pp", "2027_Plan", "CAPB", "GrossDebt", "NetDebt", "GFN", "FiscalGap_pp", "TaxToGDP", "YTD_Period", "YTD_Rev", "YTD_Exp", "YTD_Bal", "Exec_Pct", "SP", "Moodys", "Fitch", "PrimarySourceURL"];
    const rows = DATA.countries.map((c) => {
      const fa = c.fiscal_actuals, s = c.sovereign, L = c.latest;
      return [c.code, c.name[state.lang], t(fa.fiscal_year_tr, fa.fiscal_year_en), fa.y2024_act.bal, fa.y2025_budget, fa.y2025_act.bal, fa.y2026_budget, fa.y2026_est, fa.y2026_dev_pp, fa.y2027_budget, L.capb_gdp ?? "", L.debt_gdp, L.net_debt_gdp ?? "", L.gfn_gdp, L.fiscal_gap_pp, L.tax_gdp, t(fa.ytd.period_tr, fa.ytd.period_en), fa.ytd.rev_local, fa.ytd.exp_local, fa.ytd.bal_local, fa.ytd.exec_pct, s.sp, s.moodys, s.fitch, fa.ytd.primary_url];
    });
    C.downloadCsv(headers, rows, `g20-kamu-maliyesi-gerceklesme-${DATA.meta.updated_at}`);
    showToast(t("Kamu maliyesi & gerçekleşme CSV indirildi", "Public finance & actuals CSV downloaded"));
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
          sub: `YTD: ${c.fiscal_actuals.ytd.bal_local} · ${t("Brüt/Net Borç", "Gross/Net")}: %${fmt(c.latest.debt_gdp, 1)} / ${c.latest.net_debt_gdp !== null ? "%" + fmt(c.latest.net_debt_gdp, 1) : "—"} · GFN: %${fmt(c.latest.gfn_gdp, 1)}`,
          go: () => navigate(`ulke/${c.code}`)
        });
      }
    });
    [
      { id: "genel", tr: "G20 Genel Bakış & 10 Göstergeli Koroplet Harita", en: "G20 Overview & 10-Metric Choropleth Map" },
      { id: "gerceklesme", tr: "Bütçe Hedefleri, YTD Gerçekleşmeler, Net Borç, GFN & CAPB", en: "Budget Targets, YTD Actuals, Net Debt, GFN & CAPB" },
      { id: "dongu", tr: "4 Kadranlı G20 Döngü Saati & Reel Faizler", en: "4-Quadrant G20 Cycle Clock & Real Rates" },
      { id: "kiyasla", tr: "Çoklu Ülke Kıyaslama", en: "Multi-Country Comparator" },
      { id: "yontem", tr: "Birincil Kaynaklar, Yöntem & Sözlük", en: "Primary Sources, Methodology & Glossary" }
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
