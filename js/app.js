/* =========================================================================
   G20 Kamu Hesabı — Institutional G20 Public Finance & Macro Observatory v4
   100% Primary-Source Audited: IMF Fiscal Monitor & WEO + OECD 2026 +
   NATO/SIPRI 2026 + World Bank + 20 National Treasuries · Universal Sorting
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
    countryCcy: localStorage.getItem("g20_ccy") || "local",
    mapMetric: "debt_gdp",
    tableGroup: "ALL",
    tableQuery: "",
    calFilter: "ALL",
    actualFilter: "ALL",
    actualLayout: "cards",
    actualCardSort: "dev_asc",
    devYear: "2026",
    spendMetric: "defense_gdp",
    pmFilter: "ALL",
    avgMode: "equal",
    curvePreset: "em_carry",
    curveCodes: ["TUR", "BRA", "MEX", "ZAF"],
    shockOil: 110,
    shockDxy: 10,
    wallCountry: "TUR",
    emPeerGroup: "ALL",
    realRateMode: "exante",
    compareCodes: ["TUR", "BRA", "ITA", "USA"],
    compareMetric: "fiscal_bal",
    // Persistent sort state per table ID
    sorts: {
      matrix: { key: "gdp_usd_b", dir: "desc" },
      actuals: { key: "dev26", dir: "asc" },
      seasonality_g20: { key: "dev_med5", dir: "desc" },
      spending: { key: "defense_gdp", dir: "desc" },
      stress: { key: "score", dir: "desc" },
      sovereign: { key: "rating", dir: "desc" },
      pm_screener: { key: "pm_score", dir: "desc" },
      pm_rates: { key: "y10_z10", dir: "desc" },
      pm_cds_fv: { key: "diff_bp", dir: "desc" },
      pm_cds_imp: { key: "notch_gap", dir: "desc" },
      pm_external: { key: "twin_bal", dir: "asc" },
      pm_impulse: { key: "imp26", dir: "desc" },
      pm_shocks: { key: "net_impact", dir: "desc" },
      pm_wall: { key: "wall_27_gdp", dir: "desc" },
      pm_totaldebt: { key: "total", dir: "desc" },
      pm_positioning: { key: "pos_z10", dir: "asc" },
      pm_em_peers: { key: "cds_5y", dir: "desc" },
      pm_politics: { key: "cred", dir: "asc" }
    }
  };

  /* ---------- Utilities ---------- */
  const t = (tr, en) => (state.lang === "tr" ? tr : en);
  const fmt = (n, d = 1) => C.fmt(n, d, state.lang);
  const signedFmt = (n, d = 1) => C.signedFmt(n, d, state.lang);
  // Denetim sayısı scripts/validate_g20.mjs tarafından meta.audit alanına yazılır
  const auditChecks = () => (DATA.meta.audit ? fmt(DATA.meta.audit.checks, 0) : "—");
  const auditPassed = () => (DATA.meta.audit ? fmt(DATA.meta.audit.checks - DATA.meta.audit.errors, 0) : "—");
  const joinAnd = (arr) => (arr.length > 1 ? `${arr.slice(0, -1).join(", ")} ${t("ve", "&")} ${arr[arr.length - 1]}` : arr.join(""));
  const flag = (code, size = 18) => (window.flagSvg ? window.flagSvg(code, size) : code);
  const getCountry = (code) => DATA.countries.find((c) => c.code === code) || DATA.countries[0];
  const isLocalCcy = (c) => state.countryCcy === "local" && Boolean(c && c.fx && c.fx.code && c.fx.code !== "USD");
  const fmtFxRate = (v) => (v >= 100 ? fmt(v, 1) : v >= 10 ? fmt(v, 2) : fmt(v, 4));
  function fmtMoneyB(valB, fx = null, signed = false) {
    if (valB === null || valB === undefined || Number.isNaN(valB)) return "—";
    const s = signed ? (valB > 0 ? "+" : valB < 0 ? "−" : "") : (valB < 0 ? "−" : "");
    const av = Math.abs(valB);
    const uTr = t("tr", "T"), uMr = t("mr", "B");
    if (!fx || fx.code === "USD") {
      if (av >= 10000) return `${s}$${fmt(av / 1000, 2)} ${uTr}`;
      if (av >= 1000) return `${s}$${fmt(av, 0)} ${uMr}`;
      return `${s}$${fmt(av, av < 100 ? 1 : 0)} ${uMr}`;
    }
    if (av >= 1000) return `${s}${fmt(av / 1000, av >= 10000 ? 1 : 2)} ${uTr} ${fx.code}`;
    return `${s}${fmt(av, av < 100 ? 1 : 0)} ${uMr} ${fx.code}`;
  }
  function fmtPerCap(val, fx = null) {
    if (!fx || fx.code === "USD") return `$${fmt(val, 0)}`;
    if (Math.abs(val) >= 1e6) return `${fmt(val / 1e6, 2)} ${t("mn", "M")} ${fx.code}`;
    return `${fmt(val, 0)} ${fx.code}`;
  }
  function fmtWindowLabel(win) {
    if (!win) return "";
    const [a, b] = win.split("..");
    const mTr = ["", "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
    const mEn = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const f = (ym) => {
      const [y, m] = ym.split("-").map(Number);
      return `${state.lang === "tr" ? mTr[m] : mEn[m]} ${String(y).slice(2)}`;
    };
    return `${f(a)}–${f(b)}`;
  }

  // Proper Turkish accusative vowel-harmony suffix for percentages (e.g. %32,6'sını, %44,6'sını, %40,0'ını, %38,1'ini)
  function trPctAcc(val) {
    const s = fmt(val, 1);
    const last = s.slice(-1);
    const sufMap = { "0": "'ını", "1": "'ini", "2": "'sini", "3": "'ünü", "4": "'ünü", "5": "'ini", "6": "'sını", "7": "'sini", "8": "'ini", "9": "'unu" };
    return `%${s}${sufMap[last] || "'ını"}`;
  }

  // Enforce strict Turkish leading-% convention ("−%4,25", "+%17,1", "%126,8") across all rendered text nodes in TR mode
  function normalizeTrPct(container) {
    if (!container || state.lang !== "tr") return;
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const p = node.parentNode;
      if (!p || p.nodeName === "SCRIPT" || p.nodeName === "STYLE" || p.nodeName === "PRE") continue;
      const raw = node.nodeValue;
      if (!raw || raw.indexOf("%") === -1) continue;
      const fixed = raw
        .replace(/([+\-\u2212]?)(\d+(?:[.,]\d+)?)\s*([–-])\s*(\d+(?:[.,]\d+)?)\s*%/g, "$1%$2$3$4")
        .replace(/(^|[\s(:·/\[])([+\-\u2212]?)(\d+(?:[.,]\d+)?)\s*%/g, "$1$2%$3");
      if (fixed !== raw) node.nodeValue = fixed;
    }
  }

  // 19 Sovereign G20 Statistics Helper (Strictly excludes EU-27 to prevent double-counting)
  function calcStat19(list, getter, mode) {
    const pairs = list.map((c) => ({ v: getter(c), w: c.latest.gdp_usd_b })).filter((p) => typeof p.v === "number" && !Number.isNaN(p.v));
    if (!pairs.length) return 0;
    if (mode === "gdp") {
      const wSum = pairs.reduce((s, p) => s + p.w, 0);
      return pairs.reduce((s, p) => s + p.v * p.w, 0) / Math.max(1, wSum);
    }
    if (mode === "median") {
      const vals = pairs.map((p) => p.v).sort((a, b) => a - b);
      const mid = Math.floor(vals.length / 2);
      return vals.length % 2 === 1 ? vals[mid] : (vals[mid - 1] + vals[mid]) / 2;
    }
    return pairs.reduce((s, p) => s + p.v, 0) / pairs.length;
  }

  function cdsSignalPill(sig) {
    if (sig === "cheap") return `<span class="status-pill st-exp">${t("Ucuz (+)", "Cheap (+)")}</span>`;
    if (sig === "rich") return `<span class="status-pill st-con">${t("Pahalı (−)", "Rich (−)")}</span>`;
    return `<span class="status-pill st-rec">${t("Adil", "Fair")}</span>`;
  }

  function investorBarHtml(inv, showLegend = false) {
    if (!inv) return "—";
    const tip = `${t("Merkez Bankası", "Central Bank")}: %${inv.cb} · ${t("Yerli Banka", "Dom. Banks")}: %${inv.dom_bank} · ${t("Yerli Kurumsal/Diğer", "Dom. Non-Bank")}: %${inv.dom_nonbank} · ${t("Yabancı", "Foreign")}: %${inv.foreign}`;
    return `
      <div class="holder-wrap" title="${tip}">
        <div class="holder-bar">
          <span class="holder-seg cb" style="width:${inv.cb}%"></span>
          <span class="holder-seg bank" style="width:${inv.dom_bank}%"></span>
          <span class="holder-seg nonbank" style="width:${inv.dom_nonbank}%"></span>
          <span class="holder-seg foreign" style="width:${inv.foreign}%"></span>
        </div>
        <div class="holder-lbl">
          <span>${showLegend ? `MB %${inv.cb} · Bnk %${inv.dom_bank} · Kur %${inv.dom_nonbank}` : `${t("Yerli", "Dom")} %${100 - inv.foreign}`}</span>
          <strong style="color:${inv.foreign >= 40 ? "var(--red)" : "var(--ink-2)"}">${t("Yab", "Ext")} %${inv.foreign}</strong>
        </div>
      </div>
    `;
  }

  // Exact Fisher real rates anchored on EFFECTIVE funding rate (e.g., TUR 39.00% AOFM vs 36.00% headline; CHN 1.50% 7D repo vs 3.00% LPR)
  const effRate = (c) => (c.latest.effective_rate !== undefined ? c.latest.effective_rate : c.latest.policy_rate);
  const realRate = (c) => +((((1 + effRate(c) / 100) / (1 + c.latest.cpi / 100)) - 1) * 100).toFixed(2);
  const realRateExAnte = (c) => +((((1 + effRate(c) / 100) / (1 + (c.latest.cpi_exp_12m || c.latest.cpi) / 100)) - 1) * 100).toFixed(2);
  const activeRealRate = (c) => (state.realRateMode === "exante" ? realRateExAnte(c) : realRate(c));
  const spreadBps = (c) => Math.round((c.latest.y10 - c.latest.y2) * 100);
  const gdpPerCapita = (c) => Math.round((c.latest.gdp_usd_b * 1000) / c.pop_m);
  const nominalGrowth = (c) => (c.latest.g_nom !== undefined ? c.latest.g_nom : +((((1 + c.latest.gdp_growth / 100) * (1 + c.latest.cpi / 100) - 1) * 100)).toFixed(1));
  const rMinusG = (c) => (c.latest.r_eff_minus_g !== undefined ? c.latest.r_eff_minus_g : +(c.latest.r_eff - nominalGrowth(c)).toFixed(1));
  const r10yMinusG = (c) => (c.latest.r_10y_minus_g !== undefined ? c.latest.r_10y_minus_g : +(c.latest.y10 - nominalGrowth(c)).toFixed(1));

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

  function stressTierPill(tier) {
    if (tier === "high") return `<span class="status-pill st-con">${t("Yüksek Stres", "High Stress")}</span>`;
    if (tier === "elevated") return `<span class="status-pill st-slo">${t("Artan Hassasiyet", "Elevated")}</span>`;
    if (tier === "moderate") return `<span class="status-pill st-rec">${t("Orta", "Moderate")}</span>`;
    return `<span class="status-pill st-exp">${t("Düşük", "Low")}</span>`;
  }

  function pmScoreBadge(c) {
    const m = c.pm;
    if (!m.investable) return `<span class="pm-score-pill pm-nr">${m.pm_score} NR</span>`;
    const cls = m.pm_score >= 65 ? "pm-high" : m.pm_score >= 55 ? "pm-mid" : "pm-low";
    return `<span class="pm-score-pill ${cls}">${m.pm_score}</span>`;
  }

  function regimePill(m) {
    const map = {
      goldilocks: { cls: "st-exp", tr: "Goldilocks", en: "Goldilocks" },
      reflation: { cls: "st-slo", tr: "Reflasyon", en: "Reflation" },
      disinfl_slowdown: { cls: "st-rec", tr: "Dezenflasyon", en: "Disinfl. Slowdown" },
      stagflation: { cls: "st-con", tr: "Stagflasyon", en: "Stagflation" }
    };
    const r = map[m.regime] || map.goldilocks;
    return `<span class="status-pill ${r.cls}">${t(r.tr, r.en)}</span>`;
  }

  function pmTagsHtml(tags) {
    const labels = {
      carry: { cls: "t-carry", tr: "Carry", en: "Carry" },
      duration: { cls: "t-duration", tr: "Duration", en: "Duration" },
      defensive: { cls: "t-defensive", tr: "Defansif", en: "Defensive" },
      watch: { cls: "t-watch", tr: "İzleme", en: "Watch" }
    };
    if (!tags || !tags.length) return `<span style="color:var(--muted)">—</span>`;
    return `<span class="pm-tag-list">${tags.map((k) => `<span class="pm-tag ${labels[k].cls}">${t(labels[k].tr, labels[k].en)}</span>`).join("")}</span>`;
  }

  function electionRiskPill(tier) {
    if (tier === "high") return `<span class="status-pill st-con">${t("Yüksek Olay Riski", "High Event Risk")}</span>`;
    if (tier === "medium") return `<span class="status-pill st-slo">${t("Orta", "Medium")}</span>`;
    return `<span class="status-pill st-exp">${t("Düşük / Net", "Low / Clear")}</span>`;
  }

  function renderSilent(newTheme) {
    state.theme = newTheme;
    document.documentElement.setAttribute("data-theme", newTheme);
    const root = document.getElementById("appRoot");
    if (state.view === "genel") renderOverview(root);
    else if (state.view === "gerceklesme") renderActualsView(root);
    else if (state.view === "portfoy") renderPortfolioDesk(root);
    else if (state.view === "ulke") renderCountryCard(root);
    else if (state.view === "dongu") renderCycleView(root);
    else if (state.view === "kiyasla") renderCompareView(root);
    else if (state.view === "yontem") renderMethodView(root);
    normalizeTrPct(root);
    attachExpandButtons(root);
    renderChrome();
  }

  function triggerVectorPrint(icMode = false) {
    const prevTheme = state.theme;
    const prevScrollY = window.scrollY;
    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      if (icMode) document.body.classList.remove("ic-print");
      if (prevTheme === "dark") renderSilent("dark");
      window.scrollTo(0, prevScrollY);
    };
    if (prevTheme === "dark") renderSilent("light");
    if (icMode) document.body.classList.add("ic-print");
    window.addEventListener("afterprint", cleanup, { once: true });
    setTimeout(() => {
      window.print();
      setTimeout(cleanup, 400);
    }, prevTheme === "dark" ? 160 : 50);
  }

  function triggerIcPrint() {
    triggerVectorPrint(true);
  }

  function triggerFullPdfExport() {
    if (!window.G20PDF || typeof window.G20PDF.exportCurrentViewPdf !== "function") {
      triggerVectorPrint(false);
      return;
    }
    const iso = new Date().toISOString().slice(0, 10);
    const viewTitles = {
      genel: t("Genel Bakış & G20 Haritası", "Overview & G20 Map"),
      gerceklesme: t("Bütçe Hedefleri, Fiilî Gerçekleşmeler & Mevsimsellik", "Budget Targets, Actuals & Seasonality"),
      portfoy: t("Portföy Masası (Tahvil, CDS, Likidite & İtfa Duvarı)", "Portfolio Desk (Bonds, CDS, Liquidity & Wall)"),
      dongu: t("Ekonomik Döngü Saati & Öncü Göstergeler", "Economic Cycle Clock & Leading Indicators"),
      kiyasla: t("Çoklu Ülke Kıyaslama", "Multi-Country Comparison"),
      yontem: t("Metodoloji, Kaynak Denetimi & Sözlük", "Methodology, Provenance Audit & Glossary")
    };
    let title = viewTitles[state.view] || "G20";
    let slug = state.view;
    if (state.view === "ulke") {
      const c = getCountry(state.country);
      const ccyTag = isLocalCcy(c) ? c.fx.code : "USD";
      title = `${c.name[state.lang]} (${c.code} · ${ccyTag})`;
      slug = `${c.code}-${ccyTag}`;
    }
    window.G20PDF.exportCurrentViewPdf({
      lang: state.lang,
      theme: state.theme,
      title,
      filename: `g20-kamu-hesabi-${slug.toLowerCase()}-${iso}.pdf`,
      onPrepareTheme: renderSilent,
      onRestoreTheme: renderSilent,
      onToast: showToast
    });
  }

  function fmtCalDate(iso) {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    const mTr = ["", "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
    const mEn = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    if (!d) return state.lang === "tr" ? `${mTr[m]} ${y}` : `${mEn[m]} ${y}`;
    return state.lang === "tr" ? `${d} ${mTr[m]} ${y}` : `${mEn[m]} ${d}, ${y}`;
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

  /* ---------- Universal Reusable Sortable Table Engine ---------- */
  function renderSortableTable(wrapEl, cfg) {
    const { tableId, rows, cols, onRowClick = null, rowClass = null } = cfg;
    if (!wrapEl) return;
    if (!state.sorts[tableId]) state.sorts[tableId] = { key: cols[0].key, dir: "asc" };
    const st = state.sorts[tableId];
    const activeCol = cols.find((c) => c.key === st.key) || cols[0];

    const sorted = [...rows].sort((a, b) => {
      const av = activeCol.sortVal ? activeCol.sortVal(a) : "";
      const bv = activeCol.sortVal ? activeCol.sortVal(b) : "";
      const aNull = av === null || av === undefined || Number.isNaN(av);
      const bNull = bv === null || bv === undefined || Number.isNaN(bv);
      if (aNull && bNull) return 0;
      if (aNull) return 1;
      if (bNull) return -1;
      const cmp = typeof av === "string" ? av.localeCompare(bv, state.lang) : av - bv;
      return st.dir === "asc" ? cmp : -cmp;
    });

    wrapEl.innerHTML = `<table class="g20-table"><thead><tr>${cols.map((col, idx) => {
      const isSortable = col.sortable !== false;
      const isSorted = isSortable && st.key === col.key;
      const ind = isSortable ? `<span class="sort-ind">${isSorted ? (st.dir === "asc" ? "▲" : "▼") : "⇅"}</span>` : "";
      return `<th class="${isSortable ? "sortable" : ""} ${isSorted ? "sorted" : ""} ${col.num ? "num" : ""} ${idx === 0 ? "sticky-col" : ""}" ${isSortable ? `data-skey="${col.key}" title="${t("Sıralamak için tıklayın", "Click to sort")}"` : ""}>${col.label}${ind}</th>`;
    }).join("")}</tr></thead><tbody>${sorted.map((r) => {
      const cls = [onRowClick ? "clickable" : "", rowClass ? rowClass(r) : ""].filter(Boolean).join(" ");
      return `<tr class="${cls}" ${r.code ? `data-code="${r.code}"` : ""}>${cols.map((col, idx) => `<td class="${col.num ? "num" : ""} ${idx === 0 ? "sticky-col" : ""} ${col.cellClass ? col.cellClass(r) : ""}">${col.render(r)}</td>`).join("")}</tr>`;
    }).join("")}</tbody></table>`;
    normalizeTrPct(wrapEl);
    if (window.G20ColTips) window.G20ColTips.attach(wrapEl, state.lang);

    wrapEl.querySelectorAll("th[data-skey]").forEach((th) => th.addEventListener("click", () => {
      const k = th.dataset.skey;
      if (st.key === k) st.dir = st.dir === "asc" ? "desc" : "asc";
      else {
        st.key = k;
        const cObj = cols.find((x) => x.key === k);
        st.dir = cObj && cObj.num ? "desc" : "asc";
      }
      renderSortableTable(wrapEl, cfg);
    }));

    if (onRowClick) {
      wrapEl.querySelectorAll("tbody tr[data-code]").forEach((tr) => tr.addEventListener("click", () => onRowClick(tr.dataset.code)));
    }
  }

  /* Generic client-side column sorter for simple matrix/drawer tables */
  function attachSimpleTableSort(tableEl) {
    if (!tableEl) return;
    const ths = [...tableEl.querySelectorAll("thead th")];
    const tbody = tableEl.querySelector("tbody");
    if (!tbody) return;
    let sortIdx = -1, sortDir = "desc";

    const parseCellVal = (txt) => {
      const clean = txt.replace(/\s+/g, " ").trim();
      const numStr = clean.replace(/[%$€£¥₹+bp]/gi, "").replace(/\./g, "").replace(/,/g, ".").replace(/−/g, "-").trim();
      const m = numStr.match(/^-?\d+(\.\d+)?/);
      return m && clean.length <= 22 ? parseFloat(m[0]) : clean;
    };

    ths.forEach((th, idx) => {
      th.classList.add("sortable");
      th.title = t("Sıralamak için tıklayın", "Click to sort");
      const ind = document.createElement("span");
      ind.className = "sort-ind";
      ind.textContent = "⇅";
      th.appendChild(ind);

      th.addEventListener("click", () => {
        if (sortIdx === idx) sortDir = sortDir === "asc" ? "desc" : "asc";
        else { sortIdx = idx; sortDir = th.classList.contains("num") ? "desc" : "asc"; }

        ths.forEach((h, hi) => {
          h.classList.toggle("sorted", hi === sortIdx);
          const s = h.querySelector(".sort-ind");
          if (s) s.textContent = hi === sortIdx ? (sortDir === "asc" ? "▲" : "▼") : "⇅";
        });

        const trs = [...tbody.querySelectorAll("tr")];
        trs.sort((a, b) => {
          const av = parseCellVal(a.children[idx]?.textContent || "");
          const bv = parseCellVal(b.children[idx]?.textContent || "");
          const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv), state.lang);
          return sortDir === "asc" ? cmp : -cmp;
        });
        trs.forEach((tr) => tbody.appendChild(tr));
      });
    });
  }

  /* ---------- Popover ---------- */
  const EXTRA_GLOSSARY = {
    fx_method: {
      title_tr: "Kur Dönüşüm Metodolojisi (IMF / OECD / SNA 2008 Standardı)",
      title_en: "FX Conversion Methodology (IMF / OECD / SNA 2008 Standard)",
      body_tr: "Veri kesinliği için akım ve stok verileri farklı resmî kurlarla çevrilir: (1) Yıllık akımlar (2019–2026 GSYH, bütçe geliri/gideri, COFOG): her yılın kendi BIS WS_XRU resmî yıllık dönem ortalaması kuru kullanılır; (2) 2026 YTD fiilî Hazine gerçekleşmeleri: ülkenin tam mali dönemine (ör. Türkiye Oca–Kas, Kanada Nis–Eyl, Avustralya Tem 25–Haz 26) denk gelen BIS aylık ortalamalarıyla çevrilir; (3) Stoklar ve gelecek borç takvimi (Rezervler, 2027–2036 İtfa Duvarı ve 2027B): en güncel TCMB / ECB / BIS resmî spot kuruyla çevrilir. Kurlar her gün 09:05 ve 20:05'te otomatik güncellenir.",
      body_en: "Following IMF/OECD/SNA 2008 accounting standards, flows and stocks use separate official FX rates: (1) Annual flows (2019–2026 GDP, budget outlays/revenues, COFOG) use each year's official BIS WS_XRU period-average rate; (2) 2026 YTD Treasury actuals use the exact BIS monthly average matching each country's fiscal window; (3) Stocks & future maturity schedules (FX reserves, 2027–2036 Maturity Wall, 2027B baseline) use the latest official TCMB / ECB / BIS spot rate, synced automatically twice daily (09:05 & 20:05 TRT)."
    }
  };
  function openPopover(btn) {
    const key = btn.dataset.info;
    const item = DATA.glossary[key] || EXTRA_GLOSSARY[key];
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
  function closePopover() { document.getElementById("popover").classList.remove("open"); }

  /* ---------- Series Unit Transformer ---------- */
  const RATIO_KEYS = new Set(["debt_gdp", "fiscal_bal", "primary_bal", "rev_gdp", "exp_gdp", "gross_interest_gdp", "interest_gdp", "ca_gdp"]);

  function transformSeries(c, key, localMode = false) {
    const raw = c.series[key];
    const gdp = c.series.gdp_usd_b;
    if (!raw) return { values: [], unit: "%", dec: 1 };
    const yrs = DATA.meta.years;
    const useLoc = localMode && c.fx && c.fx.code && c.fx.code !== "USD";
    const fxArr = useLoc
      ? yrs.map((y) => (c.fx.annual_avg && c.fx.annual_avg[String(y)]) || c.fx.spot || 1)
      : yrs.map(() => 1);
    const cCode = useLoc ? c.fx.code : "USD";
    const scaleArr = (arr) => {
      if (!useLoc) return { values: arr.map((v) => +v.toFixed(1)), unit: t("mr USD", "$B"), dec: 0 };
      const maxAbs = Math.max(...arr.map((v) => Math.abs(v)), 0);
      if (maxAbs >= 2500) {
        return { values: arr.map((v) => +(v / 1000).toFixed(2)), unit: `${t("tr", "T")} ${cCode}`, dec: maxAbs >= 20000 ? 1 : 2 };
      }
      return { values: arr.map((v) => +v.toFixed(1)), unit: `${t("mr", "B")} ${cCode}`, dec: 0 };
    };
    if (key === "gdp_usd_b") {
      const conv = raw.map((v, i) => v * fxArr[i]);
      if (state.unit === "per_capita") return { values: conv.map((v) => Math.round((v * 1000) / c.pop_m)), unit: cCode, dec: 0 };
      if (state.unit === "index_100") return { values: conv.map((v) => +((v / conv[0]) * 100).toFixed(1)), unit: "2019=100", dec: 1 };
      return scaleArr(conv);
    }
    if (RATIO_KEYS.has(key)) {
      if (state.unit === "usd_b") {
        return scaleArr(raw.map((v, i) => (v / 100) * gdp[i] * fxArr[i]));
      }
      if (state.unit === "per_capita") {
        return { values: raw.map((v, i) => Math.round(((v / 100) * gdp[i] * fxArr[i] * 1000) / c.pop_m)), unit: `${cCode}/${t("kişi", "cap")}`, dec: 0 };
      }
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

  function renderUnitBarHtml(c = null) {
    const isNonUsd = Boolean(c && c.fx && c.fx.code && c.fx.code !== "USD");
    const loc = c && isLocalCcy(c);
    const cc = loc ? c.fx.code : "USD";
    const units = [
      ["pct_gdp", t("% GSYH", "% GDP")],
      ["usd_b", loc ? t(`Tutar (${cc})`, `Amount (${cc})`) : t("Milyar USD", "USD Billions")],
      ["per_capita", t(`Kişi Başı ${cc}`, `${cc} / Capita`)],
      ["index_100", t("Endeks (2019=100)", "Index (2019=100)")]
    ];
    const ccyToggle = isNonUsd ? `
          <div class="segmented" id="inlineCcySeg" title="${t("Grafik ve tabloları Yerel Para Birimi ↔ USD arasında değiştirin", "Toggle charts & tables between Local Currency ↔ USD")}">
            <button type="button" class="seg-btn ${loc ? "active" : ""}" data-ccy="local">${flag(c.code, 13)} ${c.fx.code}</button>
            <button type="button" class="seg-btn ${!loc ? "active" : ""}" data-ccy="usd">${flag("USA", 13)} USD</button>
          </div>` : "";
    return `
      <div class="context-bar">
        <div class="context-bar-left">
          <span class="context-label">${t("GRAFİK BİRİMİ", "CHART UNIT")}</span>
          <div class="segmented" id="inlineUnitSeg">
            ${units.map(([k, lbl]) => `<button type="button" class="seg-btn ${state.unit === k ? "active" : ""}" data-unit="${k}">${lbl}</button>`).join("")}
          </div>
          ${ccyToggle}
        </div>
        <div class="chart-legend-bar" style="margin:0">
          <span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ${t("2019–2025 Kesin (IMF FM)", "2019–2025 Actual (IMF FM)")}</span>
          <span class="lg-item"><span class="lg-hatch"></span> ${t("2026T (IMF Eki 26 / YTD Patika) & 2027B", "2026E (IMF Oct 26 / YTD Track) & 2027B")} ${infoBadge("y2026t")}</span>
        </div>
      </div>
    `;
  }

  function bindInlineUnitBar(root) {
    root.querySelectorAll("#inlineUnitSeg button[data-unit]").forEach((b) => {
      b.addEventListener("click", () => {
        if (state.unit === b.dataset.unit) return;
        state.unit = b.dataset.unit;
        localStorage.setItem("g20_unit", state.unit);
        renderApp({ preserveScroll: true, anchorSelector: "#inlineUnitSeg" });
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
        attachSimpleTableSort(tblBox.querySelector("table"));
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

  /* ---------- Plain-Language 4-Signal Country Fiscal Diagnosis Helper ---------- */
  function buildCountryDiagnosis(c) {
    const L = c.latest, s = c.sovereign, st = c.stress;
    const debtSig = L.debt_gdp >= 110
      ? { cls: "st-con", tag: t("Çok Yüksek Stok", "Very High Stock"), detail: t(`Brüt %${fmt(L.debt_gdp, 1)} · Net ${L.net_debt_gdp !== null ? "%" + fmt(L.net_debt_gdp, 1) : "—"}`, `Gross ${fmt(L.debt_gdp, 1)}% · Net ${L.net_debt_gdp !== null ? fmt(L.net_debt_gdp, 1) + "%" : "—"}`) }
      : L.debt_gdp >= 70
        ? { cls: "st-slo", tag: t("Yüksek / İzlemede", "Elevated Stock"), detail: t(`Brüt %${fmt(L.debt_gdp, 1)} · Net ${L.net_debt_gdp !== null ? "%" + fmt(L.net_debt_gdp, 1) : "—"}`, `Gross ${fmt(L.debt_gdp, 1)}% · Net ${L.net_debt_gdp !== null ? fmt(L.net_debt_gdp, 1) + "%" : "—"}`) }
        : { cls: "st-exp", tag: t("Düşük / Sağlam", "Low / Solid"), detail: t(`Brüt %${fmt(L.debt_gdp, 1)} · Net ${L.net_debt_gdp !== null ? "%" + fmt(L.net_debt_gdp, 1) : "—"}`, `Gross ${fmt(L.debt_gdp, 1)}% · Net ${L.net_debt_gdp !== null ? fmt(L.net_debt_gdp, 1) + "%" : "—"}`) };

    const balSig = L.fiscal_bal >= 0
      ? { cls: "st-exp", tag: t("Bütçe Fazlası", "Fiscal Surplus"), detail: t(`2026T ${signedFmt(L.fiscal_bal, 1)}% · CAPB ${L.capb_gdp !== null ? signedFmt(L.capb_gdp, 1) + "%" : "—"}`, `2026E ${signedFmt(L.fiscal_bal, 1)}% · CAPB ${L.capb_gdp !== null ? signedFmt(L.capb_gdp, 1) + "%" : "—"}`) }
      : L.fiscal_bal <= -5
        ? { cls: "st-con", tag: t("Geniş Yapısal Açık", "Wide Deficit"), detail: t(`2026T ${signedFmt(L.fiscal_bal, 1)}% · Sapma ${signedFmt(c.fiscal_actuals.y2026_dev_pp, 1)}p`, `2026E ${signedFmt(L.fiscal_bal, 1)}% · Dev ${signedFmt(c.fiscal_actuals.y2026_dev_pp, 1)}pp`) }
        : { cls: "st-rec", tag: t("Yönetilebilir Açık", "Manageable Deficit"), detail: t(`2026T ${signedFmt(L.fiscal_bal, 1)}% · Sapma ${signedFmt(c.fiscal_actuals.y2026_dev_pp, 1)}p`, `2026E ${signedFmt(L.fiscal_bal, 1)}% · Dev ${signedFmt(c.fiscal_actuals.y2026_dev_pp, 1)}pp`) };

    const refiSig = L.gfn_gdp >= 20 || L.interest_rev >= 18
      ? { cls: "st-con", tag: t("Yüksek Yenileme / Faiz", "High Rollover / Int."), detail: t(`GFN %${fmt(L.gfn_gdp, 1)} · Faiz/Gelir %${fmt(L.interest_rev, 1)}`, `GFN ${fmt(L.gfn_gdp, 1)}% · Int/Rev ${fmt(L.interest_rev, 1)}%`) }
      : L.gfn_gdp >= 12 || L.interest_rev >= 10
        ? { cls: "st-slo", tag: t("Orta Baskı", "Moderate Pressure"), detail: t(`GFN %${fmt(L.gfn_gdp, 1)} · Faiz/Gelir %${fmt(L.interest_rev, 1)}`, `GFN ${fmt(L.gfn_gdp, 1)}% · Int/Rev ${fmt(L.interest_rev, 1)}%`) }
        : { cls: "st-exp", tag: t("Rahat Finansman", "Comfortable Funding"), detail: t(`GFN %${fmt(L.gfn_gdp, 1)} · Faiz/Gelir %${fmt(L.interest_rev, 1)}`, `GFN ${fmt(L.gfn_gdp, 1)}% · Int/Rev ${fmt(L.interest_rev, 1)}%`) };

    const fxSig = s.fx_debt_pct >= 30 || s.rating_score < 12
      ? { cls: s.rating_score < 8 ? "st-con" : "st-slo", tag: s.fx_debt_pct >= 30 ? t("Kur Duyarlı", "FX-Sensitive") : t("Yatırım Altı Not", "Sub-IG Rating"), detail: t(`S&P ${s.sp} · %20 kur → +${fmt(st.fx_shock_20pct, 1)}p borç`, `S&P ${s.sp} · 20% FX → +${fmt(st.fx_shock_20pct, 1)}pp debt`) }
      : { cls: "st-exp", tag: s.rating_score >= 19 ? t("AAA/AA Güvenli", "Prime Sovereign") : t("Yatırım Yapılabilir", "Investment Grade"), detail: t(`S&P ${s.sp} · Döviz borç %${fmt(s.fx_debt_pct, 1)}`, `S&P ${s.sp} · FX debt ${fmt(s.fx_debt_pct, 1)}%`) };

    const gapMsgTr = L.fiscal_gap_pp < -0.5
      ? `Borç/GSYH artışını durdurmak için GSYH'nin %${fmt(Math.abs(L.fiscal_gap_pp), 1)}'i kadar kalıcı mali sıkılaşma gerekiyor.`
      : `Mevcut faiz dışı denge (${signedFmt(L.primary_bal, 1)}%) borç oranını sabitleyen eşiğin (${signedFmt(L.pb_star, 1)}%) üzerinde kalarak tampon sağlıyor.`;
    const gapMsgEn = L.fiscal_gap_pp < -0.5
      ? `Requires ${fmt(Math.abs(L.fiscal_gap_pp), 1)}% of GDP in permanent consolidation to stabilize the debt ratio.`
      : `Current primary balance (${signedFmt(L.primary_bal, 1)}%) exceeds the debt-stabilizing threshold (${signedFmt(L.pb_star, 1)}%).`;

    return {
      items: [
        { lbl: t("Borç Stoku", "Debt Stock"), ...debtSig },
        { lbl: t("Bütçe & Sapma", "Budget & Deviation"), ...balSig },
        { lbl: t("Finansman & Faiz", "Funding & Interest"), ...refiSig },
        { lbl: t("Kredi & Kur Riski", "Credit & FX Risk"), ...fxSig }
      ],
      summary: t(
        `Özet Teşhis: ${gapMsgTr} +100 bp kalıcı faiz şoku 3. yılda faiz yükünü GSYH'nin +${fmt(st.rate_shock_100bp_3y, 2)} puanı kadar artırırken, %20 kur şoku borç oranına +${fmt(st.fx_shock_20pct, 2)} puan ekler.`,
        `Diagnosis: ${gapMsgEn} A permanent +100 bps yield shock adds +${fmt(st.rate_shock_100bp_3y, 2)}% of GDP to Year-3 interest costs; a 20% FX shock adds +${fmt(st.fx_shock_20pct, 2)} pp to debt/GDP.`
      )
    };
  }

  /* =========================================================================
     VIEW 1: GENEL BAKIŞ (EXECUTIVE BRIEF + MAP + UPCOMING CALENDAR + MATRIX)
     ========================================================================= */
  function renderOverview(root) {
    const nonEu = DATA.countries.filter((c) => c.code !== "EUN");
    const euC = getCountry("EUN");
    const totalGdpT = nonEu.reduce((s, c) => s + c.latest.gdp_usd_b, 0) / 1000;
    const cdsTop3 = [...DATA.cds_model.rows].sort((a, b) => b.diff_bp - a.diff_bp).slice(0, 3);
    const cdsTop3Txt = joinAnd(cdsTop3.map((r) => `${r.name[state.lang]} (${signedFmt(r.diff_bp, 0)} bp)`));
    const netLow3 = nonEu.filter((c) => typeof c.latest.net_debt_gdp === "number").sort((a, b) => a.latest.net_debt_gdp - b.latest.net_debt_gdp).slice(0, 3);
    const netLow3Txt = joinAnd(netLow3.map((c) => `${c.name[state.lang]} (${t(`%${fmt(c.latest.net_debt_gdp, 1)}`, `${fmt(c.latest.net_debt_gdp, 1)}%`)})`));
    const avgMode = state.avgMode || "equal";
    const avgLabelTr = avgMode === "gdp" ? "GSYH Ağırlıklı (19 Ülke)" : avgMode === "median" ? "Medyan (19 Ülke)" : "Eşit Ort. (19 Ülke)";
    const avgLabelEn = avgMode === "gdp" ? "GDP-Weighted (19 Nations)" : avgMode === "median" ? "Median (19 Nations)" : "Equal Avg (19 Nations)";
    const statDebt = calcStat19(nonEu, (c) => c.latest.debt_gdp, avgMode);
    const statFisc25 = calcStat19(nonEu, (c) => c.fiscal_actuals.y2025_act.bal, avgMode);
    const statFisc26 = calcStat19(nonEu, (c) => c.latest.fiscal_bal, avgMode);
    const statGfn = calcStat19(nonEu, (c) => c.latest.gfn_gdp, avgMode);
    const statTax = calcStat19(nonEu, (c) => c.latest.tax_gdp, avgMode);
    const slippedCount = DATA.countries.filter((c) => c.fiscal_actuals.y2026_dev_pp < 0).length;
    const beatCount = DATA.countries.filter((c) => c.fiscal_actuals.y2026_dev_pp > 0).length;
    const tur = getCountry("TUR");

    const PAL_BAD_HIGH = ["#0f766e", "#2d8c7f", "#d97706", "#dc4c3e", "#b80f2a"];
    const PAL_GOOD_HIGH = ["#b80f2a", "#dc4c3e", "#d97706", "#2d8c7f", "#0f766e"];

    const mapMetrics = {
      debt_gdp: { infoKey: "debt_gdp", label: t("Brüt Kamu Borcu (% GSYH)", "Gross Public Debt (% GDP)"), get: (c) => c.latest.debt_gdp, domain: [20, 150], stops: PAL_BAD_HIGH, fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`, lowLbl: t("Düşük (<%45)", "Low (<45%)"), highLbl: t("Yüksek (>%110)", "High (>110%)") },
      net_debt_gdp: { infoKey: "net_debt", label: t("Net Kamu Borcu (% GSYH)", "Net Public Debt (% GDP)"), get: (c) => c.latest.net_debt_gdp, domain: [10, 125], stops: PAL_BAD_HIGH, fmt: (v) => v === null ? "—" : `%${fmt(v, 1)}`, shortFmt: (v) => v === null ? "—" : `%${Math.round(v)}`, lowLbl: t("Düşük Net (<%30)", "Low Net (<30%)"), highLbl: t("Yüksek (>%100)", "High (>100%)") },
      fiscal_bal: { infoKey: "y2026t", label: t("Bütçe Dengesi 2026T (% GSYH)", "Fiscal Balance 2026E (% GDP)"), get: (c) => c.latest.fiscal_bal, domain: [-8.5, 0.5], stops: PAL_GOOD_HIGH, fmt: (v) => `${signedFmt(v, 1)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`, lowLbl: t("Geniş Açık", "Wide Deficit"), highLbl: t("Dengeli / Fazla", "Balanced / Surplus") },
      capb_gdp: { infoKey: "capb", label: t("Yapısal Denge — CAPB (% Pot. GSYH)", "Structural Balance — CAPB"), get: (c) => c.latest.capb_gdp, domain: [-5.5, 2.0], stops: PAL_GOOD_HIGH, fmt: (v) => v === null ? "—" : `${signedFmt(v, 1)}%`, shortFmt: (v) => v === null ? "—" : `${signedFmt(v, 1)}`, lowLbl: t("Yapısal Açık", "Structural Deficit"), highLbl: t("Yapısal Fazla", "Structural Surplus") },
      fiscal_impulse: { infoKey: "fiscal_impulse", isCalc: true, label: t("Mali Dürtü 2026 (CAPB₂₅ − CAPB₂₆)", "Fiscal Impulse 2026 (CAPB₂₅ − CAPB₂₆)"), get: (c) => c.pm.fiscal_impulse_2026, domain: [-1.8, 1.8], stops: ["#0f766e", "#2d8c7f", "#d97706", "#dc4c3e", "#b80f2a"], fmt: (v) => `${signedFmt(v, 2)} p`, shortFmt: (v) => `${signedFmt(v, 1)}p`, lowLbl: t("Mali Sıkılaşma (−)", "Tightening (−)"), highLbl: t("Mali Genişleme (+)", "Expansion (+)") },
      budget_dev: { infoKey: "budget_dev", isCalc: true, label: t("2026 Bütçe Sapması (puan)", "2026 Budget Deviation (pp)"), get: (c) => c.fiscal_actuals.y2026_dev_pp, domain: [-2.0, 0.9], stops: PAL_GOOD_HIGH, fmt: (v) => `${signedFmt(v, 2)} p`, shortFmt: (v) => `${signedFmt(v, 1)}p`, lowLbl: t("Hedef Aşımı", "Slippage"), highLbl: t("Hedeften İyi", "Beat Plan") },
      gfn_gdp: { infoKey: "gfn", isCalc: true, label: t("Tahmini GFN (Borç/Vade, % GSYH)", "Est. GFN (Debt/Mat., % GDP)"), get: (c) => c.latest.gfn_gdp, domain: [6, 30], stops: PAL_BAD_HIGH, fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`, lowLbl: t("Düşük (<%10)", "Low (<10%)"), highLbl: t("Yüksek (>%22)", "High (>22%)") },
      tax_gdp: { infoKey: "tax_gdp", label: t("Vergi Yükü / GSYH (OECD 2026)", "Tax-to-GDP Ratio (OECD 2026)"), get: (c) => c.latest.tax_gdp, domain: [12, 44], stops: ["#0f766e", "#2d8c7f", "#3b82f6", "#d97706", "#b80f2a"], fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`, lowLbl: t("Düşük (<%20)", "Low (<20%)"), highLbl: t("Yüksek (>%38)", "High (>38%)") },
      defense_gdp: { infoKey: "defense_nato", label: t("Savunma Harcaması (% GSYH — NATO/SIPRI)", "Defense Spending (% GDP — NATO/SIPRI)"), get: (c) => c.latest.defense_gdp, domain: [0.8, 5.5], stops: ["#0f766e", "#2d8c7f", "#d97706", "#dc4c3e", "#b80f2a"], fmt: (v) => `%${fmt(v, 2)}`, shortFmt: (v) => `%${fmt(v, 1)}`, lowLbl: t("Düşük (<%1,5)", "Low (<1.5%)"), highLbl: t("Yüksek (>%3)", "High (>3%)") },
      pm_score: { infoKey: "pm_score", isCalc: true, label: t("PM Bileşik Skoru (/100)", "PM Composite Score (/100)"), get: (c) => c.pm.pm_score, domain: [35, 76], stops: PAL_GOOD_HIGH, fmt: (v) => `${Math.round(v)} / 100`, shortFmt: (v) => `${Math.round(v)}`, lowLbl: t("Zayıf (<50)", "Weak (<50)"), highLbl: t("Güçlü (>65)", "Strong (>65)") },
      cds_5y: { infoKey: "cds_5y", label: t("5Y Ülke CDS Primi (bp)", "5Y Sovereign CDS (bps)"), get: (c) => c.pm.cds_5y_bp, domain: [12, 290], stops: PAL_BAD_HIGH, fmt: (v) => v === null ? "NR" : `${Math.round(v)} bp`, shortFmt: (v) => v === null ? "NR" : `${Math.round(v)}`, lowLbl: t("Düşük (<35 bp)", "Tight (<35 bp)"), highLbl: t("Yüksek (>140 bp)", "Wide (>140 bp)") },
      cds_diff: { infoKey: "cds_fair_value", isCalc: true, label: t("CDS Model Farkı (Piyasa − Adil, bp)", "CDS Valuation Gap (Mkt − Fair, bps)"), get: (c) => c.pm.cds_diff_bp, domain: [-35, 45], stops: PAL_GOOD_HIGH, fmt: (v) => v === null ? "NR" : `${v >= 0 ? "+" : ""}${Math.round(v)} bp`, shortFmt: (v) => v === null ? "NR" : `${v >= 0 ? "+" : ""}${Math.round(v)}`, tipExtra: (c) => c.pm.model_cds_bp ? `${t("Piyasa", "Mkt")}: <b>${c.pm.cds_5y_bp} bp</b> · ${t("Model", "Fair")}: <b>${c.pm.model_cds_bp} bp</b>` : "", lowLbl: t("Pahalı / Sıkı (−)", "Rich (−)"), highLbl: t("Ucuz / Primli (+)", "Cheap (+)") },
      reer_z10: { infoKey: "reer_carry", isCalc: true, label: t("BIS REER 10Y Z-Skoru (Eki 2026)", "BIS REER 10Y Z-Score (Oct 2026)"), get: (c) => c.latest.reer_z10, domain: [-2.2, 2.0], stops: PAL_BAD_HIGH, fmt: (v) => `${signedFmt(v, 2)} σ`, shortFmt: (v) => `${signedFmt(v, 1)}σ`, tipExtra: (c) => `BIS REER (${c.latest.reer_sid || "BIS"} Eki 26): <b>${fmt(c.latest.reer, 1)}</b> · 5Y Medyan Sapma: <b>${signedFmt(c.latest.reer_dev5_pct, 1)}%</b>`, lowLbl: t("Tarihsel Ucuz (−σ)", "Hist. Cheap (−σ)"), highLbl: t("Tarihsel Değerli (+σ)", "Hist. Rich (+σ)") },
      real_10y: { infoKey: "real_10y", isCalc: true, label: t("10Y Reel Tahvil (Uzun Vade, %)", "10Y Real Bond (Long-Term, %)"), get: (c) => c.pm.real_10y_lt, domain: [0, 8], stops: PAL_GOOD_HIGH, fmt: (v) => `${signedFmt(v, 1)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`, tipExtra: (c) => `${t("Uzun Vade Bekl.", "LT Exp.")}: <b>%${fmt(c.latest.lt_cpi_exp, 2)}</b> (${c.latest.lt_cpi_src}) · Ex-Post 10Y: <b>${signedFmt(c.pm.real_10y_expost, 1)}%</b>`, lowLbl: t("Düşük (<%1)", "Low (<1%)"), highLbl: t("Yüksek (>%4)", "High (>4%)") },
      twin_bal: { infoKey: "twin_deficit", isCalc: true, label: t("İkiz Denge: Bütçe + Cari (% GSYH)", "Twin Balance: Fiscal + CA (% GDP)"), get: (c) => c.pm.twin_bal_gdp, domain: [-11.5, 4.0], stops: PAL_GOOD_HIGH, fmt: (v) => `${signedFmt(v, 1)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`, lowLbl: t("Geniş İkiz Açık", "Wide Twin Deficit"), highLbl: t("İkiz Fazla", "Twin Surplus") },
      total_debt: { infoKey: "total_econ_debt", label: t("Toplam Ekonomi Borcu (2024-Q4 Eş Dönem)", "Total Economy Debt (2024-Q4 Same-Period)"), get: (c) => c.pm.total_econ_debt_gdp, domain: [70, 345], stops: PAL_BAD_HIGH, fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`, lowLbl: t("Düşük (<%110)", "Low (<110%)"), highLbl: t("Yüksek (>%280)", "High (>280%)") },
      real_rate_exante: { infoKey: "real_rate_exante", isCalc: true, label: t("Ex-Ante Reel Faiz — 12A Beklenen (%)", "Ex-Ante Real Rate — 12M Expected (%)"), get: (c) => realRateExAnte(c), domain: [-1.5, 9.0], stops: PAL_GOOD_HIGH, fmt: (v) => `${signedFmt(v, 2)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`, tipExtra: (c) => `${t("Efektif", "Eff.")}: <b>%${fmt(effRate(c), 2)}</b>${Math.abs(effRate(c) - c.latest.policy_rate) >= 0.15 ? ` (${t("Manşet", "Head.")} %${fmt(c.latest.policy_rate, 2)})` : ""}<br>${t("12A Bekl.", "12M Exp.")}: <b>%${fmt(c.latest.cpi_exp_12m, 2)}</b> (${t(c.latest.cpi_exp_src_tr, c.latest.cpi_exp_src_en)})<br>Ex-Post (${t("Gerç.", "Real.")} %${fmt(c.latest.cpi, 2)}): <b>${signedFmt(realRate(c), 2)}%</b>`, lowLbl: t("Gevşek (<%0)", "Loose"), highLbl: t("Sıkı (>%5)", "Tight") },
      real_rate: { infoKey: "real_rate", isCalc: true, label: t("Ex-Post Reel Faiz — Efektif (%)", "Ex-Post Real Rate — Effective (%)"), get: (c) => realRate(c), domain: [-3, 8.5], stops: PAL_GOOD_HIGH, fmt: (v) => `${signedFmt(v, 2)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`, tipExtra: (c) => `${t("Efektif", "Eff.")}: <b>%${fmt(effRate(c), 2)}</b>${Math.abs(effRate(c) - c.latest.policy_rate) >= 0.15 ? ` (${t("Manşet", "Head.")} %${fmt(c.latest.policy_rate, 2)})` : ""}<br>${t(c.latest.cpi_period_tr || "TÜFE", c.latest.cpi_period_en || "CPI")}: <b>%${fmt(c.latest.cpi, 2)}</b> · Ex-Ante: <b>${signedFmt(realRateExAnte(c), 2)}%</b>`, lowLbl: t("Gevşek (<%0)", "Loose"), highLbl: t("Sıkı (>%4,5)", "Tight") },
      cli: { infoKey: "cli", label: t("OECD Öncü Gösterge (CLI)", "OECD Leading Indicator (CLI)"), get: (c) => c.latest.cli, domain: [98.8, 101.4], stops: PAL_GOOD_HIGH, fmt: (v) => fmt(v, 1), shortFmt: (v) => fmt(v, 1), lowLbl: t("Trend Altı", "Below Trend"), highLbl: t("Genişleme", "Expanding") }
    };

    const mCfg = mapMetrics[state.mapMetric] || mapMetrics.debt_gdp;

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">
          <span>${t("BİRİNCİL KAYNAKLI G20 KAMU MALİYESİ & PORTFÖY GÖZLEMEVİ", "PRIMARY-SOURCE G20 PUBLIC FINANCE & PM OBSERVATORY")}</span>
          <span>·</span>
          <span>${t(`IMF FM · FRED/BIS · OECD 2026 · 20 HAZİNE · ${auditPassed()}/${auditChecks()} DENETİM`, `IMF FM · FRED/BIS · OECD 2026 · 20 TREASURIES · ${auditPassed()}/${auditChecks()} AUDITED`)}</span>
        </div>
        <h1 class="editorial-h1">${t(`2026 yıl sonu tahminlerine göre 20 ekonominin ${slippedCount}'sında bütçe açığının başlangıç hedefini aşması bekleniyor; 19 ülke ${avgMode === "median" ? "medyan" : avgMode === "gdp" ? "GSYH ağırlıklı" : "ort."} borcu %${fmt(statDebt, 1)}`, `2026 projections point to budget overshoots in ${slippedCount} of 20 G20 economies; 19-nation ${avgMode === "median" ? "median" : avgMode === "gdp" ? "GDP-weighted" : "avg"} debt hits ${fmt(statDebt, 1)}%`)}</h1>
        <p class="hero-lead">${t("IMF Fiscal Monitor, FRED/BIS (REER 10Y Z-Skor, 2024-Q4 Eş Dönem Toplam Kredi, 2019–2025 BIS Faizleri), HMB/TCMB ve 20 ulusal hazinenin yayımlarından derlenmiş kamu maliyesi, tahvil eğrisi, CDS adil değer (OLS) ve EM emsal platformu.", "Audited directly against IMF Fiscal Monitor, FRED/BIS (Oct 2026 Broad REER Z-Scores, same-period 2024-Q4 Total Credit, BIS historical rates), HMB/CBRT & 20 national Treasuries — uniting fiscal actuals with yield curves, OLS CDS fair value & EM peers.")}</p>
        <div class="meta-actions">
          <span>${t("Son veri güncellemesi", "Last data update")}: <strong>${t(DATA.meta.updated_label_tr, DATA.meta.updated_label_en)}</strong>${overdueItems().length ? ` · 🟠 ${t(`${overdueItems().length} kalem gecikti`, `${overdueItems().length} items overdue`)}` : ""}</span>
          <span>·</span>
          <button class="pill-btn red" id="btnGoActuals">${t("Bütçe, Gerçekleşme & Stres →", "Budgets, Actuals & Stress →")}</button>
          <button class="pill-btn teal" id="btnGoPortfolio">${t("Portföy Masası (Eğri · CDS · EM Emsal) →", "Portfolio Desk (Curves · CDS · EM Peers) →")}</button>
          <button class="pill-btn" id="btnDlAllCsv">↓ ${t("Tam Matris (CSV)", "Full Matrix (CSV)")}</button>
          <button class="pill-btn" id="btnDlJson">↓ JSON</button>
          <button type="button" class="pill-btn teal pdf-dl-btn" data-pdf-export>↓ ${t("PDF İndir", "Download PDF")}</button>
          <button type="button" class="pill-btn" data-pdf-print title="${t("Sonsuz yakınlaştırmalı vektörel PDF için tarayıcı yazdırma penceresinde 'PDF olarak kaydet' seçin", "Choose 'Save as PDF' in print dialog for infinite-zoom vector PDF")}">↓ ${t("Yazdır (Vektörel PDF)", "Print (Vector PDF)")}</button>
          <button class="pill-btn" id="btnCopyLink">${t("Linki kopyala", "Copy link")}</button>
        </div>
      </section>

      <!-- 60 Saniyede G20: 3 Executive Story Cards -->
      <div class="story-grid">
        <button type="button" class="story-card accent-red" id="story1">
          <div>
            <div class="story-kicker">${t("1 · FİNANSMAN & YENİDEN FİYATLAMA STRESİ", "1 · FINANCING & REPRICING STRESS")}</div>
            <h3 class="story-title">${t(`ABD net faizi $1 trilyonu aştı; Fed %4,00–4,25'e çıkarken 10Y–2Y eğrisi ${spreadBps(getCountry("USA")) >= 0 ? "+" : ""}${spreadBps(getCountry("USA"))} bp'ye düzleşti`, `US net interest tops $1T; Fed hiked to 4.00–4.25% as US 2s10s flattened to ${spreadBps(getCountry("USA")) >= 0 ? "+" : ""}${spreadBps(getCountry("USA"))} bps`)}</h3>
            <p class="story-body">${t("Brezilya (%31,8) ve ABD (%29,6) en yüksek tahmini GFN duvarında; Türkiye'de ort. vade 4,0 yıl ancak 12 ayda faizi yenilenecek iç borç oranı %67,7 (HMB Kas 26).", "Brazil (31.8%) & USA (29.6%) top estimated GFN rollover walls; Türkiye avg maturity is 4.0y with 67.7% 12M interest repricing (HMB Nov 26).")}</p>
          </div>
          <span class="story-cta">${t("Stres, GFN ve tahvil eğrisini aç →", "Open stress, GFN & curves →")}</span>
        </button>

        <button type="button" class="story-card" id="story2">
          <div>
            <div class="story-kicker">${t("2 · CDS ADİL DEĞER & BRÜT VS NET BORÇ", "2 · CDS FAIR VALUE & GROSS VS NET DEBT")}</div>
            <h3 class="story-title">${t(`${DATA.cds_model.n} ülkeli OLS CDS modeli (R²=${fmt(DATA.cds_model.r2, 3)}): ${cdsTop3Txt} primli`, `${DATA.cds_model.n}-country OLS CDS model (R²=${fmt(DATA.cds_model.r2, 3)}): ${cdsTop3Txt} screen cheap`)}</h3>
            <p class="story-body">${t(`Türkiye'nin piyasa CDS'i ${tur.pm.cds_5y_bp} bp, model adil değeri ${tur.pm.model_cds_bp} bp (fark ${signedFmt(tur.pm.cds_diff_bp, 0)} bp). En düşük net borç (IMF, GSYH'ye oran): ${netLow3Txt}.`, `Türkiye market CDS ${tur.pm.cds_5y_bp} bp vs model fair value ${tur.pm.model_cds_bp} bp (gap ${signedFmt(tur.pm.cds_diff_bp, 0)} bp). Lowest net debt (IMF, share of GDP): ${netLow3Txt}.`)}</p>
          </div>
          <span class="story-cta">${t("CDS Adil Değer & Portföy Masasını aç →", "Open CDS Fair Value & PM Desk →")}</span>
        </button>

        <button type="button" class="story-card accent-amber" id="story3">
          <div>
            <div class="story-kicker">${t("3 · TÜRKİYE'NİN G20'DEKİ İKİ YÜZÜ (DENETİMLİ)", "3 · TÜRKIYE'S TWO FISCAL FACES (AUDITED)")}</div>
            <h3 class="story-title">${t(`IMF brüt borç %${fmt(tur.latest.debt_gdp, 1)}, net %${fmt(tur.latest.net_debt_gdp, 1)}; genel devlette faiz/gelir %${fmt(tur.latest.interest_rev, 1)}, merkezi bütçede %${fmt(tur.latest.interest_rev_central, 1)}`, `IMF gross debt ${fmt(tur.latest.debt_gdp, 1)}%, net ${fmt(tur.latest.net_debt_gdp, 1)}%; general govt int/rev ${fmt(tur.latest.interest_rev, 1)}%, central budget ${fmt(tur.latest.interest_rev_central, 1)}%`)}</h3>
            <p class="story-body">${t(`HMB 31 Eki: vade 4,0 yıl, döviz borç %49,95 · TCMB 4 Ara brüt rezerv $140,25 mr (kalan vade KV borç %69,1) · BIS REER 110,3 (Z +0,51) · Ex-Ante reel +%12,0.`, `HMB Oct 31: mat 4.0y, FX debt 49.95% · CBRT Dec 4 gross res $140.25B (69.1% rem-mat ST debt) · BIS REER 110.3 (Z +0.51) · Ex-Ante real +12.0%.`)}</p>
          </div>
          <span class="story-cta">${t("Türkiye G20 karnesini aç →", "Open Türkiye G20 dossier →")}</span>
        </button>
      </div>

      <!-- 19-Sovereign Average Mode Toggle Bar (Strictly Excludes EU-27 Double Counting) -->
      <div class="avg-toggle-bar">
        <div class="avg-toggle-left">
          <strong style="color:var(--ink)">${t("19 Egemen G20 İstatistiği", "19 Sovereign G20 Metric")}:</strong>
          <div class="segmented" id="avgModeSeg">
            ${[
              ["equal", t("Eşit Ağırlıklı", "Equal-Weighted")],
              ["gdp", t("GSYH Ağırlıklı", "GDP-Weighted")],
              ["median", t("Medyan", "Median")]
            ].map(([k, lbl]) => `<button type="button" class="seg-btn ${avgMode === k ? "active" : ""}" data-am="${k}">${lbl}</button>`).join("")}
          </div>
          ${infoBadge("g20_averages")}
        </div>
        <span style="font-size:.72rem;color:var(--muted)">${t(DATA.meta.scope_note_tr, DATA.meta.scope_note_en)}</span>
      </div>

      <!-- 4 Core KPI Tiles (19 Sovereign Nations + EU-27 Shown Separately!) -->
      <div class="grid-4">
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("19 Ülke Toplam GSYH", "19-Nation Nominal GDP")}</span></div><div class="lead-tile-val">$${fmt(totalGdpT, 1)} ${t("tr", "T")}</div><div class="lead-tile-foot">${t(`AB-27 hariç (IMF AB-27 ayrı: $${fmt(euC.latest.gdp_usd_b / 1000, 1)} tr)`, `Excl. EU double-counting (EU-27 sep.: $${fmt(euC.latest.gdp_usd_b / 1000, 1)}T)`)}</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t(avgLabelTr, avgLabelEn)}: ${t("Bütçe", "Fiscal")} ${infoBadge("budget_dev")}</span></div><div class="lead-tile-val" style="color:var(--red)">${signedFmt(statFisc26, 2)}%</div><div class="lead-tile-foot">2025: <strong>${signedFmt(statFisc25, 1)}%</strong> · ${t("Euro Bölgesi", "Euro Area")}: <strong>${signedFmt(euC.latest.fiscal_bal, 1)}%</strong> · ${t("Sapma:", "Slip:")} <strong>${slippedCount}</strong>/${t("İyi:", "Beat:")} <strong>${beatCount}</strong></div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t(avgLabelTr, avgLabelEn)}: ${t("Borç & GFN*", "Debt & GFN*")} ${infoBadge("gfn", true)}</span></div><div class="lead-tile-val">%${fmt(statDebt, 1)}</div><div class="lead-tile-foot">${t("Tahmini GFN:", "Est. GFN:")} <strong>%${fmt(statGfn, 1)}</strong> · ${t("Euro Bölgesi Borç:", "Euro Area Debt:")} <strong>%${fmt(euC.latest.debt_gdp, 1)}</strong></div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t(avgLabelTr, avgLabelEn)}: ${t("Vergi", "Tax")} ${infoBadge("tax_gdp")}</span></div><div class="lead-tile-val" style="color:var(--teal)">%${fmt(statTax, 1)}</div><div class="lead-tile-foot">AB-27: <strong>%${fmt(euC.latest.tax_gdp, 1)}</strong> · OECD 2026: %34,2</div></div>
      </div>

      <!-- Natural Earth Choropleth World Map + Europe Zoom Inset -->
      <section class="card" id="mapCard">
        <div class="card-head">
          <div>
            <h2 class="card-title clickable-title" id="mapCardTitle" title="${t("Seçili göstergenin bilgi notunu açmak için tıklayın", "Click to view info note for the active indicator")}">${t("G20 Haritası:", "G20 Map:")} ${mCfg.label} ${infoBadge(mCfg.infoKey, !!mCfg.isCalc)}</h2>
            <p class="card-sub">${t("19 göstergeden birini seçin — başlığa veya (i) simgesine tıkladığınızda seçili göstergenin bilgi notu açılır. Karne için herhangi bir ülkeye tıklayın.", "Switch across 19 indicators — clicking the title or (i) badge opens the active indicator's info note. Click any country for its dossier.")}</p>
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
              <div class="map-inset-title"><span>${t("Avrupa & Türkiye Yakınlaştırma", "Europe & Türkiye Inset")}</span><span style="color:var(--red)">6 ${t("Üye", "Members")}</span></div>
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
          <div class="legend-scale"><span>${mCfg.lowLbl}</span>${mCfg.stops.map((col) => `<span class="legend-swatch" style="background:${col}"></span>`).join("")}<span>${mCfg.highLbl}</span></div>
          <span>${t("Birincil Kaynaklar: IMF FM & WEO (Eki 26), FRED/BIS (Eki–Ara 26), OECD 2026, NATO/SIPRI, 20 Hazine.", "Primary Sources: IMF FM & WEO (Oct 26), FRED/BIS (Oct–Dec 26), OECD 2026, NATO/SIPRI, 20 Treasuries.")}</span>
        </div>
      </section>

      <!-- Upcoming Global Fiscal & Central Bank Calendar (Auto-filtered >= TODAY) -->
      <section class="card" id="calCard">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Sıradaki G20 Kritik Hazine & Merkez Bankası Takvimi", "Upcoming G20 Fiscal & Central Bank Calendar")}</h2>
            <p class="card-sub">${t("Tarihi geçen bültenler otomatik gizlenir; ilgili ülkenin karnesine geçmek için herhangi bir karta tıklayın.", "Past dates are filtered automatically; click any upcoming release to inspect that country's dossier.")}</p>
          </div>
          <div class="card-tools">
            <div class="segmented" id="calFilterBar">
              ${[["ALL", t("Tümü", "All")], ["fiscal", t("Bütçe & Hazine", "Fiscal & Treasury")], ["monetary", t("Merkez Bankası", "Central Banks")]].map(([k, lbl]) => `<button type="button" class="seg-btn ${state.calFilter === k ? "active" : ""}" data-cf="${k}">${lbl}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="cal-grid" id="calGrid"></div>
      </section>

      <!-- Sister-Site Türkiye <-> G20 Bridge Banner -->
      <section class="bridge-card">
        <div>
          <h3 class="bridge-title">${flag("TUR", 20)} ${t("Türkiye G20 Kıyaslama Özeti — HMB, TCMB & Kamu Hesabı ile %100 Senkron", "Türkiye G20 Benchmark — 100% Synced with HMB, CBRT & Kamu Hesabı")}</h3>
          <p class="bridge-desc">${t(`IMF brüt borç %${fmt(tur.latest.debt_gdp, 1)} · IMF net %${fmt(tur.latest.net_debt_gdp, 1)} (HMB AB tanımlı %${fmt(tur.latest.hmb_eu_debt_gdp, 1)} · HMB kamu net %${fmt(tur.latest.hmb_net_debt_gdp, 1)}) · Oca–Kas 17,35 tr TL (%91,4) · Merkezi bütçe Faiz/Gelir %${fmt(tur.latest.interest_rev_central, 1)} (Faiz/Vergi %${fmt(tur.latest.interest_tax, 1)}) · HMB ort. vade 4,0y · Döviz borç %49,95 · TCMB 4 Ara brüt rezerv $${fmt(tur.latest.reserves_b, 2)} mr · BIS REER ${fmt(tur.latest.reer, 1)} (Z ${signedFmt(tur.latest.reer_z10, 2)}).`, `IMF gross debt ${fmt(tur.latest.debt_gdp, 1)}% · IMF net ${fmt(tur.latest.net_debt_gdp, 1)}% (HMB EU-def ${fmt(tur.latest.hmb_eu_debt_gdp, 1)}% · HMB public net ${fmt(tur.latest.hmb_net_debt_gdp, 1)}%) · 11M TRY 17.35T (91.4%) · Central budget Int/Rev ${fmt(tur.latest.interest_rev_central, 1)}% (Int/Tax ${fmt(tur.latest.interest_tax, 1)}%) · HMB mat 4.0y · FX debt 49.95% · CBRT Dec 4 res $${fmt(tur.latest.reserves_b, 2)}B · BIS REER ${fmt(tur.latest.reer, 1)} (Z ${signedFmt(tur.latest.reer_z10, 2)}).`)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="pill-btn red" data-jump="TUR">${t("Türkiye G20 Karnesi →", "Türkiye G20 Dossier →")}</button>
          <a href="${DATA.meta.kamu_hesabi_url}" target="_blank" rel="noopener" class="pill-btn teal">${t("Kamu Hesabı (64 Sayfa) ↗", "Kamu Hesabı (64 Pages) ↗")}</a>
        </div>
      </section>

      <!-- Master G20 Sortable Matrix -->
      <section class="card" id="matrixCard">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("G20 Kamu Maliyesi, Gerçekleşme ve Makro Matrisi", "G20 Public Finance, Realization & Macro Matrix")}</h2>
            <p class="card-sub">${t("Tüm sütunlar tıklanarak sıralanabilir (▲/▼); ülke satırına tıklayarak tam karneyi açın.", "Every column is click-sortable (▲/▼); click any row to inspect the full country dossier.")}</p>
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
          <span>${t("Herhangi bir sütun başlığına tıklayarak en yüksekten en düşüğe sıralayın. Kırmızı = yüksek mali baskı · Yeşil = güçlü tampon. Her terimin yanındaki (i) düğmesi sade açıklama açar.", "Click any column header to sort ascending/descending. Crimson = high fiscal pressure · Green = strong buffer. Click any (i) badge for plain-language explanations.")}</span>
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
            <div><h2 class="card-title">${t("Brüt Faiz Gideri / Toplam Kamu Geliri (%)", "Gross Interest Paid / Total Revenue (%)")} ${infoBadge("interest_rev")}</h2><p class="card-sub">${t(`20 ülkede de genel devlet kapsamı (IMF GFS / OECD). Türkiye merkezi bütçesinde aynı oran %${fmt(tur.latest.interest_rev_central, 1)}, vergiye oranı %${fmt(tur.latest.interest_tax, 1)} (${tur.latest.hmb_ytd.period_tr})`, `General government perimeter for all 20 (IMF GFS / OECD). Türkiye central budget: ${fmt(tur.latest.interest_rev_central, 1)}% of revenue, ${fmt(tur.latest.interest_tax, 1)}% of tax (${tur.latest.hmb_ytd.period_en})`)}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="rankIntHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>
      </div>
    `;

    document.querySelectorAll("#avgModeSeg button").forEach((b) => b.addEventListener("click", () => {
      if (state.avgMode === b.dataset.am) return;
      state.avgMode = b.dataset.am;
      renderApp({ preserveScroll: true, anchorSelector: "#avgModeSeg" });
    }));

    const mapSvg = C.renderG20Map(
      document.getElementById("g20MapHost"),
      document.getElementById("g20EuropeHost"),
      DATA.countries, mCfg, state.lang, (code) => navigate(`ulke/${code}`)
    );
    document.querySelector("#mapCard [data-act='png']").addEventListener("click", () =>
      C.exportSvgToPng(mapSvg, `g20-harita-${state.mapMetric}`, { title: `G20: ${mCfg.label}`, sub: t("Natural Earth Koroplet Haritası · IMF Fiscal Monitor & BIS 2026", "Natural Earth Choropleth Map · IMF Fiscal Monitor & BIS 2026") })
    );
    document.querySelectorAll("#mapMetricBar button").forEach((b) => b.addEventListener("click", () => {
      if (state.mapMetric === b.dataset.mkey) return;
      state.mapMetric = b.dataset.mkey;
      renderApp({ preserveScroll: true, anchorSelector: "#mapMetricBar" });
    }));

    // Calendar rendering (auto-filtered >= today ISO)
    const renderCalendar = () => {
      const todayIso = new Date().toISOString().slice(0, 10);
      const upcoming = (DATA.meta.calendar || [])
        .filter((ev) => ev.date >= todayIso)
        .filter((ev) => state.calFilter === "ALL" || ev.type === state.calFilter)
        .slice(0, 6);
      const grid = document.getElementById("calGrid");
      grid.innerHTML = upcoming.length ? upcoming.map((ev) => `
        <div class="cal-card ${ev.type === "monetary" ? "cal-mon" : ""}" data-jump="${ev.code}">
          <div class="cal-top">
            <span class="cal-date">${fmtCalDate(ev.date)}</span>
            <span class="status-pill ${ev.released ? "st-exp" : ev.type === "monetary" ? "st-con" : "st-rec"}">${ev.released ? t("✓ Açıklandı", "✓ Released") : ev.type === "monetary" ? t("Merkez Bankası", "Central Bank") : t("Maliye / Bütçe", "Fiscal")}</span>
          </div>
          <div class="cal-ev">${flag(ev.code, 15)} ${ev.inst}: ${t(ev.tr, ev.en)}</div>
          <div class="cal-note">${t(ev.note_tr, ev.note_en)}</div>
        </div>
      `).join("") : `<div style="color:var(--muted);font-size:.84rem">${t("Yaklaşan kayıt bulunamadı.", "No upcoming events.")}</div>`;
      grid.querySelectorAll("[data-jump]").forEach((el) => el.addEventListener("click", () => navigate(`ulke/${el.dataset.jump}`)));
    };
    renderCalendar();
    document.querySelectorAll("#calFilterBar button").forEach((b) => b.addEventListener("click", () => {
      state.calFilter = b.dataset.cf;
      document.querySelectorAll("#calFilterBar button").forEach((x) => x.classList.toggle("active", x === b));
      renderCalendar();
    }));

    document.getElementById("story1").addEventListener("click", () => { navigate("gerceklesme"); setTimeout(() => { const el = document.getElementById("secStress"); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 120); });
    document.getElementById("story2").addEventListener("click", () => { navigate("portfoy"); setTimeout(() => { const el = document.getElementById("pmCdsModel"); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 120); });
    document.getElementById("story3").addEventListener("click", () => navigate("ulke/TUR"));

    renderMatrixTable();
    document.querySelectorAll("#groupFilterBar button").forEach((b) => b.addEventListener("click", () => {
      state.tableGroup = b.dataset.grp;
      document.querySelectorAll("#groupFilterBar button").forEach((x) => x.classList.toggle("active", x === b));
      renderMatrixTable();
    }));
    document.getElementById("heroSearchInput").addEventListener("input", (e) => { state.tableQuery = e.target.value; renderMatrixTable(); });
    root.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => navigate(`ulke/${b.dataset.jump}`)));
    document.getElementById("btnGoActuals").addEventListener("click", () => navigate("gerceklesme"));
    document.getElementById("btnGoPortfolio").addEventListener("click", () => navigate("portfoy"));
    document.getElementById("btnDlJson").addEventListener("click", downloadFullJson);
    document.getElementById("btnDlAllCsv").addEventListener("click", downloadMatrixCsv);
    document.getElementById("btnCopyLink").addEventListener("click", copyCurrentLink);

    const debtItems = [...DATA.countries].sort((a, b) => b.latest.debt_gdp - a.latest.debt_gdp).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.latest.debt_gdp,
      sub: `${c.latest.net_debt_basis === "imf_cash_net" ? t("Nakit-net Borç", "Cash-Net Debt") : t("Net Borç", "Net Debt")}: ${c.latest.net_debt_gdp !== null ? "%" + fmt(c.latest.net_debt_gdp, 1) : "—"} · S&P: ${c.sovereign.sp}`
    }));
    const debtSvg = C.renderHorizontalBars(document.getElementById("rankDebtHost"), debtItems, { unit: "%", dec: 1, lang: state.lang, color: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("rankDebtCard"), () => debtSvg, () => ({ headers: [t("Ülke", "Country"), t("Brüt Borç (%)", "Gross Debt (%)")], rows: debtItems.map((x) => [x.label, x.value]) }), "g20-kamu-borcu", { title: t("G20 Brüt Kamu Borç Stoku (% GSYH, 2026)", "G20 Gross Public Debt (% GDP, 2026)") });

    const intItems = [...DATA.countries].sort((a, b) => b.latest.interest_rev - a.latest.interest_rev).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.latest.interest_rev,
      color: c.latest.interest_rev >= 15 ? "#c8102e" : c.latest.interest_rev >= 8 ? "#d97706" : "#0b5d63",
      sub: `10Y: %${fmt(c.latest.y10, 2)} · ${t("Faiz Dışı", "Primary")}: ${signedFmt(c.latest.primary_bal, 1)}%${typeof c.latest.net_interest_rev === "number" && Math.abs(c.latest.interest_rev - c.latest.net_interest_rev) >= 0.5 ? ` · ${t("Net Faiz/Gelir", "Net Int/Rev")}: %${fmt(c.latest.net_interest_rev, 1)}` : ""}${c.latest.interest_tax ? ` · ${t("Merkezi Faiz/Vergi", "Central Int/Tax")}: %${fmt(c.latest.interest_tax, 1)}` : ""}`
    }));
    const intSvg = C.renderHorizontalBars(document.getElementById("rankIntHost"), intItems, { unit: "%", dec: 1, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("rankIntCard"), () => intSvg, () => ({ headers: [t("Ülke", "Country"), t("Brüt Faiz / Toplam Gelir (%)", "Gross Interest / Total Rev (%)")], rows: intItems.map((x) => [x.label, x.value]) }), "g20-faiz-yuku", { title: t("G20 Brüt Faiz Gideri / Toplam Kamu Geliri (%)", "G20 Gross Interest Paid / Total Revenue (%)") });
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
    renderSortableTable(document.getElementById("matrixTableWrap"), {
      tableId: "matrix",
      rows: filteredCountries(),
      rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 17)} ${c.name[state.lang]}</strong> <span style="color:var(--muted);font-size:.73rem">${c.code}</span>` },
        { key: "rating", label: "S&P", num: false, sortVal: (c) => c.sovereign.rating_score, render: (c) => `<span class="rating-badge ${ratingClass(c.sovereign.rating_score)}">${c.sovereign.sp}</span>` },
        { key: "gdp_usd_b", label: t("GSYH ($mr)", "GDP ($B)"), num: true, sortVal: (c) => c.latest.gdp_usd_b, render: (c) => fmt(c.latest.gdp_usd_b, 0) },
        { key: "act25", label: t("25 Kesin", "25 Act."), num: true, sortVal: (c) => c.fiscal_actuals.y2025_act.bal, cellClass: (c) => (c.fiscal_actuals.y2025_act.bal < -5 ? "cell-neg" : c.fiscal_actuals.y2025_act.bal >= 0 ? "cell-pos" : ""), render: (c) => `${signedFmt(c.fiscal_actuals.y2025_act.bal, 1)}%` },
        { key: "fiscal_bal", label: t("26 Denge", "26 Bal."), num: true, sortVal: (c) => c.latest.fiscal_bal, cellClass: (c) => (c.latest.fiscal_bal < -5 ? "cell-neg" : c.latest.fiscal_bal >= 0 ? "cell-pos" : ""), render: (c) => `${signedFmt(c.latest.fiscal_bal, 1)}%` },
        { key: "capb", label: "CAPB", num: true, sortVal: (c) => c.latest.capb_gdp, cellClass: (c) => (c.latest.capb_gdp !== null && c.latest.capb_gdp < -3 ? "cell-neg" : c.latest.capb_gdp !== null && c.latest.capb_gdp > 0 ? "cell-pos" : ""), render: (c) => {
          if (c.latest.capb_gdp === null) return "—";
          const v = `${signedFmt(c.latest.capb_gdp, 1)}%`;
          if (c.latest.capb_basis === "non_oil_gdp") {
            const tip = t(c.latest.capb_note_tr || "IMF MCDREO petrol dışı mali denge (% petrol dışı GSYH)", c.latest.capb_note_en || "IMF MCDREO non-oil fiscal balance (% non-oil GDP)");
            return `<span title="${tip}"><strong>${v}</strong><br><span style="font-size:.64rem;color:var(--muted)">${t("Petrol dışı", "Non-oil")}</span></span>`;
          }
          return v;
        } },
        { key: "dev26", label: t("Sapma", "Dev."), num: true, sortVal: (c) => c.fiscal_actuals.y2026_dev_pp, cellClass: (c) => (c.fiscal_actuals.y2026_dev_pp < -0.25 ? "cell-neg" : c.fiscal_actuals.y2026_dev_pp >= 0 ? "cell-pos" : ""), render: (c) => signedFmt(c.fiscal_actuals.y2026_dev_pp, 1) },
        { key: "debt_gdp", label: t("Brüt Borç", "Gross Debt"), num: true, sortVal: (c) => c.latest.debt_gdp, cellClass: (c) => (c.latest.debt_gdp >= 100 ? "cell-neg" : c.latest.debt_gdp <= 45 ? "cell-pos" : ""), render: (c) => `${fmt(c.latest.debt_gdp, 1)}%` },
        { key: "net_debt", label: t("Net Borç", "Net Debt"), num: true, sortVal: (c) => c.latest.net_debt_gdp, cellClass: (c) => (c.latest.net_debt_gdp !== null && c.latest.net_debt_gdp >= 90 ? "cell-neg" : c.latest.net_debt_gdp !== null && c.latest.net_debt_gdp <= 35 ? "cell-pos" : ""), render: (c) => {
          if (c.latest.net_debt_gdp === null) return "—";
          const v = `${fmt(c.latest.net_debt_gdp, 1)}%`;
          if (c.latest.net_debt_basis === "imf_cash_net") {
            const tip = t(c.latest.net_debt_note_tr || "Nakit-net kamu borcu (IMF Brüt − Kamu Mevduatı)", c.latest.net_debt_note_en || "Cash-net debt (IMF Gross − Gov Deposits)");
            return `<span title="${tip}"><strong>${v}</strong><br><span style="font-size:.64rem;color:var(--muted)">${t("Nakit-net", "Cash-net")}</span></span>`;
          }
          return v;
        } },
        { key: "gfn", label: "GFN %", num: true, sortVal: (c) => c.latest.gfn_gdp, cellClass: (c) => (c.latest.gfn_gdp >= 20 ? "cell-neg" : c.latest.gfn_gdp <= 10 ? "cell-pos" : ""), render: (c) => `${fmt(c.latest.gfn_gdp, 1)}%` },
        { key: "tax_gdp", label: t("Vergi %", "Tax %"), num: true, sortVal: (c) => c.latest.tax_gdp, render: (c) => `${fmt(c.latest.tax_gdp, 1)}%` },
        { key: "defense_gdp", label: t("Savunma", "Defense"), num: true, sortVal: (c) => c.latest.defense_gdp, render: (c) => `${fmt(c.latest.defense_gdp, 2)}%` },
        { key: "policy_rate", label: t("Faiz (Ef.)", "Rate (Eff)"), num: true, sortVal: (c) => effRate(c), render: (c) => Math.abs(effRate(c) - c.latest.policy_rate) >= 0.15 ? `<strong>${fmt(effRate(c), 2)}%</strong><br><span style="font-size:.66rem;color:var(--muted)">${t("Manşet", "Head")} %${fmt(c.latest.policy_rate, 1)}</span>` : `${fmt(c.latest.policy_rate, 2)}%` },
        { key: "gdp_growth", label: t("Büyüme", "Growth"), num: true, sortVal: (c) => c.latest.gdp_growth, cellClass: (c) => (c.latest.gdp_growth >= 3 ? "cell-pos" : c.latest.gdp_growth < 1 ? "cell-warn" : ""), render: (c) => `${fmt(c.latest.gdp_growth, 1)}%` }
      ]
    });
  }

  /* =========================================================================
     VIEW 2: BÜTÇE & GERÇEKLEŞME + HARCAMA KALİTESİ + STRES ANALİZİ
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
          <span>${t("BÜTÇE HEDEFLERİ, FİİLÎ GERÇEKLEŞMELER, HARCAMA KALİTESİ & STRES", "BUDGETS, ACTUALS, SPENDING QUALITY & SOVEREIGN STRESS")}</span>
          <span>·</span>
          <span>${t("IMF FM · OECD 2026 · NATO/SIPRI · 20 ULUSAL HAZİNE", "IMF FM · OECD 2026 · NATO/SIPRI · 20 NATIONAL TREASURIES")}</span>
        </div>
        <h1 class="editorial-h1">${t(`Bütçeden gerçekleşmeye G20 mali bilançosu: 2026 sapması ${signedFmt(avgDev26, 2)} puan, ${tighteningNeeded} ülkede mali uyum gerekiyor`, `G20 fiscal balance sheet: ${signedFmt(avgDev26, 2)} pp average 2026 slippage, ${tighteningNeeded} economies require consolidation`)}</h1>
        <p class="hero-lead">${t("Başlangıç bütçe hedefleri, 2025 kesin / 2026 YTD hazine gerçekleşmeleri, Brüt vs Net borç, GFN, CAPB, OECD vergi yükü, NATO/SIPRI savunma & bütçe kalitesi ve +100 bp faiz / %20 kur şoku hassasiyeti tek raporda.", "Inspect initial budgets vs 2025 finals & 2026 YTD national Treasury actuals, Gross vs Net Debt, GFN, CAPB, OECD tax burden, NATO/SIPRI spending quality, and +100 bps rate / 20% FX shock sensitivities.")}</p>
        <div class="meta-actions">
          <button class="pill-btn teal" id="btnDlActCsv">↓ ${t("Tam Maliye, Gerçekleşme & Stres Raporu (CSV)", "Full Fiscal, Actuals & Stress Report (CSV)")}</button>
          <button type="button" class="pill-btn teal pdf-dl-btn" data-pdf-export>↓ ${t("PDF İndir", "Download PDF")}</button>
          <button type="button" class="pill-btn" data-pdf-print title="${t("Sonsuz yakınlaştırmalı vektörel PDF için tarayıcı yazdırma penceresinde 'PDF olarak kaydet' seçin", "Choose 'Save as PDF' in print dialog for infinite-zoom vector PDF")}">↓ ${t("Yazdır (Vektörel PDF)", "Print (Vector PDF)")}</button>
        </div>
      </section>

      <!-- In-Page Jump Strip for Effortless Navigation -->
      <nav class="jump-strip" aria-label="${t("Rapor bölümleri", "Report sections")}">
        <span class="context-label" style="margin-right:4px">${t("BÖLÜMLER:", "SECTIONS:")}</span>
        <a href="#actualsTableCard">${t("20 Ülke YTD Gerçekleşmeleri", "20-Country YTD Actuals")}</a>
        <a href="#secSeasonality">${t("5Y Mevsimsellik Sapması", "5Y Seasonality")}</a>
        <a href="#devChartCard">${t("Sapma & Net Borç", "Deviation & Net Debt")}</a>
        <a href="#gfnCard">${t("GFN & Mali Uyum", "GFN & Fiscal Gap")}</a>
        <a href="#taxCard">${t("Vergi & CAPB", "Tax & CAPB")}</a>
        <a href="#secSpending">${t("Harcama Kalitesi & Savunma", "Spending Quality & Defense")}</a>
        <a href="#secStress">${t("Faiz & Kur Stresi", "Rate & FX Stress")}</a>
        <a href="#secSovereign">${t("Kredi Notları", "Credit Ratings")}</a>
      </nav>

      <div class="grid-4">
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("2025 Kesinleşen (IMF FM)", "2025 Final Actual")} ${infoBadge("budget_dev")}</span></div><div class="lead-tile-val" style="color:var(--red)">${signedFmt(avg25Act, 2)}%</div><div class="lead-tile-foot">${t("İlk hedef:", "Initial plan:")} <strong>${signedFmt(avg25Bud, 2)}%</strong> (${signedFmt(avg25Act - avg25Bud, 2)} p)</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("2026 Hedef vs 2026T Patika", "2026 Plan vs 2026E Track")} ${infoBadge("y2026t")}</span></div><div class="lead-tile-val" style="color:${avgDev26 < 0 ? "var(--red)" : "var(--green)"}">${signedFmt(avgDev26, 2)} <span style="font-size:.92rem">${t("puan", "pp")}</span></div><div class="lead-tile-foot">${signedFmt(avg26Bud, 1)}% → <strong>${signedFmt(avg26Est, 1)}%</strong></div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("Tahmini GFN Duvarı (≥%20)", "Est. GFN Wall (≥20%)")} ${infoBadge("gfn", true)}</span></div><div class="lead-tile-val" style="color:var(--red)">${highGfnCount} <span style="font-size:.95rem;color:var(--muted)">/ 20</span></div><div class="lead-tile-foot">${t('Borç/Vade yaklaşımı: <span style="white-space:nowrap">BRA (%31,8)</span>, <span style="white-space:nowrap">USA (%29,6)</span>, <span style="white-space:nowrap">CHN (%23,4)</span>, <span style="white-space:nowrap">JPN (%23,1)</span>', 'Debt/Maturity proxy: <span style="white-space:nowrap">BRA (31.8%)</span>, <span style="white-space:nowrap">USA (29.6%)</span>, <span style="white-space:nowrap">CHN (23.4%)</span>, <span style="white-space:nowrap">JPN (23.1%)</span>')}</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("Mali Uyum Gerekenler", "Tightening Needed")} ${infoBadge("fiscal_gap", true)}</span></div><div class="lead-tile-val" style="color:var(--amber)">${tighteningNeeded} <span style="font-size:.95rem;color:var(--muted)">/ 20</span></div><div class="lead-tile-foot">${t("Borcu sabitlemek için pb* altında kalan ekonomiler", "Economies running below debt-stabilizing pb*")}</div></div>
      </div>

      <!-- 20-Country YTD Actuals (Cards + Sortable Analyst Table!) -->
      <section class="card" id="actualsTableCard">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("20 G20 Ekonomisi: Bütçe Hedefleri ve 2026 Fiilî Hazine Gerçekleşmeleri", "All 20 G20 Economies: Budget Plans & 2026 National Treasury Realizations")} ${infoBadge("ytd_exec")}</h2>
            <p class="card-sub">${t("Kart görünümünde yatay kaydırmadan okuyun veya Analist Tablosuna geçip tüm sütunları tıklayarak sıralayın.", "Read effortlessly in Cards View (with sort dropdown) or switch to Analyst Table for full click-to-sort columns.")}</p>
          </div>
          <div class="card-tools">
            <select id="cardSortSel" class="ui-select" style="padding:5px 9px;font-size:.75rem;display:${state.actualLayout === "cards" ? "inline-block" : "none"}">
              <option value="dev_asc" ${state.actualCardSort === "dev_asc" ? "selected" : ""}>${t("Sırala: En Büyük Sapma", "Sort: Largest Slippage")}</option>
              <option value="dev_desc" ${state.actualCardSort === "dev_desc" ? "selected" : ""}>${t("Sırala: En İyi Performans", "Sort: Best Beat")}</option>
              <option value="bal_asc" ${state.actualCardSort === "bal_asc" ? "selected" : ""}>${t("Sırala: En Geniş Açık", "Sort: Widest Deficit")}</option>
              <option value="exec_desc" ${state.actualCardSort === "exec_desc" ? "selected" : ""}>${t("Sırala: En Yüksek Gerçekleşme %", "Sort: Highest Exec %")}</option>
              <option value="name_asc" ${state.actualCardSort === "name_asc" ? "selected" : ""}>${t("Sırala: A → Z", "Sort: A → Z")}</option>
            </select>
            <div class="segmented" id="actualCcySeg" title="${t("20 ülkenin YTD bütçe tutarlarını Yerel Para Birimi ↔ USD (BIS YTD ort. kur) arasında çevirin", "Toggle all 20 countries' YTD budget figures between Local Currency ↔ USD (BIS YTD-avg FX)")}">
              <button type="button" class="seg-btn ${state.countryCcy === "local" ? "active" : ""}" data-accy="local">${t("Yerel", "Local")}</button>
              <button type="button" class="seg-btn ${state.countryCcy === "usd" ? "active" : ""}" data-accy="usd">USD ($)</button>
            </div>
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

      <!-- NEW v8 LAYER B: 5-YEAR MONTHLY BUDGET SEASONALITY & IMPLIED YEAR-END DEFICIT -->
      <section class="card" id="secSeasonality">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Bütçe Gerçekleşmelerinde 5 Yıllık Mevsimsellik Sapması & İma Edilen Yıl Sonu Dengesi", "5-Year Budget Seasonality Deviation & Seasonality-Implied Full-Year Balance")} ${infoBadge("budget_seasonality", true)}</h2>
            <p class="card-sub">${t("Düz takvim hızı (ör. 11/12 = %91,7) yerine 2021–2025 aynı dönem medyanıyla kıyaslama — Aralık harcama yığılmalarını arındıran gerçek mali tempo", "Benchmark actual YTD execution against each country's 2021–2025 same-period median instead of naive linear calendar pace (e.g. 11/12 = 91.7%)")}</p>
          </div>
          <div class="card-tools">
            <button class="pill-btn" id="btnPngSeas">↓ PNG</button>
            <button class="pill-btn" id="btnCsvSeas">↓ CSV</button>
          </div>
        </div>
        <div class="grid-2" style="margin-bottom:18px">
          <div>
            <div style="font-size:.82rem;font-weight:700;margin-bottom:6px">${t("2026 YTD Gerçekleşme Hızı − 5Y Aynı Dönem Medyanı (puan)", "2026 YTD Execution Pace minus 5Y Same-Period Median (pp)")}</div>
            <div class="svg-host" id="seasChartHost"></div>
          </div>
          <div>
            <div class="howto-bar" style="margin-bottom:8px"><span class="howto-tag">${t("Sıralanabilir", "Sortable")}</span><span>${t("Pozitif (+) sapma (kırmızı): 5Y mevsimsel normalden hızlı açık/harcama · İma Edilen 2026 sütunu mevsimsel yıl sonu açığını verir.", "Positive (+) deviation (red): running hotter than 5Y seasonal norm · Implied 2026 column projects full-year fiscal balance.")}</span></div>
            <div class="table-wrap compact-table" id="seasTableWrap" style="max-height:520px;overflow:auto"></div>
          </div>
        </div>

        <!-- Turkey Item-by-Item 5Y Seasonality Scorecard (HMB Muhasebat 2021–2025 vs YTD 2026) -->
        <div style="padding-top:16px;border-top:1px solid var(--border)" id="secTurSeasonality">
          <div class="card-head" style="margin-bottom:10px">
            <div>
              <h3 class="card-title" style="font-size:1.04rem">${flag("TUR", 18)} ${t(`Türkiye (HMB Muhasebat) Kalem Kalem 5 Yıllık Mevsimsellik Masası — ${(DATA.seasonality?.tur_summary?.months === 12) ? "2026 Tam Yıl" : "Ocak–Kasım 2026"} vs 2021–2025 Medyanı`, `Türkiye (HMB) Item-by-Item 5-Year Budget Seasonality — ${(DATA.seasonality?.tur_summary?.months === 12) ? "FY2026" : "Jan–Nov 2026"} vs 2021–2025 Median`)}</h3>
              <p class="card-sub">${t(`Neden düz %${fmt(DATA.seasonality?.tur_summary?.linear_pct || 91.7, 1)} yanıltıcı? Türkiye'de sermaye giderlerinin 5Y ${DATA.seasonality?.tur_summary?.months || 11} aylık medyanı yalnızca %69,2 iken faiz %94,1, personel %93,2'dir.`, `Why naive ${fmt(DATA.seasonality?.tur_summary?.linear_pct || 91.7, 1)}% misleads: Türkiye's 5Y ${DATA.seasonality?.tur_summary?.months || 11}M median is just 69.2% for capex vs 94.1% for interest and 93.2% for payroll.`)}</p>
            </div>
            <div class="card-tools">
              <a class="pill-btn teal" href="https://mfgyatirim.github.io/kamu-hesabi/butce-tahmini.html#kalibrasyon" target="_blank" rel="noopener">${t("Kasım Sapma & Aralık Tahmin Motoru ↗", "Nov Calibration & Dec Forecast ↗")}</a>
            </div>
          </div>
          <div class="grid-4" id="turSeasKpis" style="margin-bottom:12px"></div>
          <div class="table-wrap compact-table" id="turSeasTableWrap"></div>
          <div class="chart-footnote"><span>${t(`Kaynak: HMB Muhasebat 2021–2026 kesin gerçekleşmeleri (Ocak–Kasım 2026 dahil) ve 2026 Bütçe Kanunu. Ham 5Y 11A gider medyanı (%${fmt(DATA.seasonality?.tur_summary?.raw_med5_pct || 84.1, 1)}) 2023–2024 Aralık deprem sıçramalarını içerir; normal yıllar (2022/2025 medyanı %${fmt(DATA.seasonality?.tur_summary?.norm_med5_pct || 87.5, 1)}) baz alındığında mevsimsellik ima edilen 2026 açığı ${signedFmt(DATA.seasonality?.tur_summary?.implied_bal_norm_bn || -3008, 0)} mr TL (${signedFmt(DATA.seasonality?.tur_summary?.implied_bal_norm_gdp || -3.52, 2)}% GSYH; Kamu Hesabı kalibre modeli −%3,16, OVP −%3,10) patikasına yakınsar.`, `Source: HMB Muhasebat 2021–2026 actuals (incl. Jan–Nov 2026) & 2026 Budget Law. Raw 5Y 11M spending median (${fmt(DATA.seasonality?.tur_summary?.raw_med5_pct || 84.1, 1)}%) includes 2023–24 earthquake December surges; normal-year pace (${fmt(DATA.seasonality?.tur_summary?.norm_med5_pct || 87.5, 1)}%) implies ${signedFmt(DATA.seasonality?.tur_summary?.implied_bal_norm_bn || -3008, 0)}B TRY (${signedFmt(DATA.seasonality?.tur_summary?.implied_bal_norm_gdp || -3.52, 2)}% GDP; Kamu Hesabı calibrated model −3.16%, MTP −3.10%).`)}</span></div>
        </div>
      </section>

      <!-- Pair 1: Budget Deviation + Gross vs Net Debt -->
      <div class="grid-2">
        <section class="card" id="devChartCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Bütçe Hedefi vs Gerçekleşme Sapması (puan)", "Budget Target vs Realization Deviation (pp)")} ${infoBadge("budget_dev", true)}</h2><p class="card-sub">${t("Pozitif (+) = Hedeften iyi · Negatif (−) = Mali sapma / hedef aşımı", "Positive (+) = Beat plan · Negative (−) = Fiscal slippage")}</p></div>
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
            <div><h2 class="card-title">${t("Brüt Kamu Borcu vs Net Kamu Borcu (% GSYH)", "Gross Public Debt vs Net Public Debt (% GDP)")} ${infoBadge("net_debt")}</h2><p class="card-sub">${t("IMF Fiscal Monitor (Eki 2026) — Net borç verisi raporlanan G20 ekonomileri", "IMF Fiscal Monitor (Oct 2026) — G20 economies reporting net debt")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="chart-legend-bar"><span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> ${t("Brüt Borç", "Gross Debt")}</span><span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ${t("Net Borç", "Net Debt")}</span></div>
          <div class="svg-host" id="grossNetHost"></div><div class="chart-table-box" style="display:none"></div>
          <div class="chart-footnote"><span>${t("Kanada (%115,6 → %9,3), Japonya (%199,4 → %127,0) ve Güney Kore (%47,3 → %7,0) yüksek kamu varlık tamponlarıyla ayrışır.", "Canada (115.6% → 9.3%), Japan (199.4% → 127.0%) & Korea (47.3% → 7.0%) carry large public financial asset buffers.")}</span></div>
        </section>
      </div>

      <!-- Pair 2: GFN + Fiscal Adjustment Gap -->
      <div class="grid-2">
        <section class="card" id="gfnCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Tahmini Brüt Finansman İhtiyacı — GFN* (% GSYH)", "Estimated Gross Financing Needs — GFN* (% GDP)")} ${infoBadge("gfn", true)}</h2><p class="card-sub">${t("Yaklaşım: Bütçe Açığı + (Brüt Borç ÷ Ort. Vade) · Gerçek yıllık itfa takvimi yerine standart borç/vade tahminidir", "Proxy: Deficit + (Gross Debt ÷ Avg Maturity) · Standardized rollover estimate (not exact redemption schedule)")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="gfnHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="gapCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Mali Uyum Boşluğu: (pb − pb*, puan)", "Fiscal Adjustment Gap: (pb − pb*, pp)")} ${infoBadge("fiscal_gap", true)}</h2><p class="card-sub">${t("Negatif = Borç artışını durdurmak için gereken kalıcı sıkılaşma · Pozitif = Borç geriliyor", "Negative = Permanent consolidation needed to stop debt rise · Positive = Debt declining")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="gapHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>
      </div>

      <!-- Pair 3: OECD Tax-to-GDP + CAPB -->
      <div class="grid-2">
        <section class="card" id="taxCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Vergi Yükü / GSYH (OECD Revenue Statistics 2026)", "Tax-to-GDP Ratio (OECD Revenue Statistics 2026)")} ${infoBadge("tax_gdp")}</h2><p class="card-sub">${t("Sosyal güvenlik dahil toplam vergi tahsilatı / GSYH (OECD 2026 ort.: %34,2)", "Total tax revenue incl. social security / GDP (OECD 2026 avg: 34.2%)")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="taxHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="capbCard">
          <div class="card-head">
            <div><h2 class="card-title">${t("Yapısal Faiz Dışı Denge — CAPB (% Pot. GSYH)", "Cyclically Adjusted Primary Balance — CAPB")} ${infoBadge("capb")}</h2><p class="card-sub">${t("IMF Fiscal Monitor (Eki 2026) — Konjonktür ve faiz hariç kalıcı mali duruş", "IMF Fiscal Monitor (Oct 2026) — Underlying fiscal stance net of cycle & interest")}</p></div>
            <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
          </div>
          <div class="svg-host" id="capbHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>
      </div>

      <!-- NEW SECTION: SPENDING QUALITY & DEFENSE PRIORITIES -->
      <section class="card" id="secSpending">
        <div class="card-head">
          <div>
            <h2 class="card-title clickable-title" id="spendCardTitle">${t("Bütçe Kalitesi & Harcama Öncelikleri: Savunma (% GSYH)", "Budget Quality & Spending Priorities: Defense (% GDP)")} ${infoBadge("defense_nato")}</h2>
            <p class="card-sub">${t("NATO 2026 & SIPRI savunma harcamaları ile COFOG harcama kalitesi — seçtiğiniz sekmeye göre başlık ve (i) bilgi notu otomatik güncellenir.", "NATO 2026 & SIPRI defense outlays alongside COFOG spending quality — heading & (i) note update dynamically with the active tab.")}</p>
          </div>
          <div class="card-tools"><button class="pill-btn" data-act="png">↓ PNG</button></div>
        </div>
        <div class="segmented" style="margin-bottom:14px" id="spendMetricBar">
          ${[
            ["defense_gdp", t("Savunma (% GSYH · NATO/SIPRI)", "Defense (% GDP · NATO/SIPRI)")],
            ["rigid_share_pct", t("Kilitli Bütçe Payı (Faiz+Sosyal %)", "Rigid Share (Int+Social %)")],
            ["productive_share_pct", t("Üretken Pay (Altyapı+Eğt+Sağlık %)", "Productive Share (Infra+Edu+Health %)")],
            ["infra_gdp", t("Kamu Yatırımı & Altyapı (% GSYH)", "Public Capex & Infra (% GDP)")],
            ["social_gdp", t("Sosyal Koruma & Emeklilik (% GSYH)", "Social Protection (% GDP)")]
          ].map(([k, lbl]) => `<button type="button" class="seg-btn ${state.spendMetric === k ? "active" : ""}" data-sm="${k}">${lbl}</button>`).join("")}
        </div>
        <div class="grid-2" style="margin-bottom:0">
          <div><div class="svg-host" id="spendChartHost"></div></div>
          <div>
            <div class="howto-bar" style="margin-bottom:8px"><span class="howto-tag">${t("Sıralanabilir", "Sortable")}</span><span>${t("Sütun başlıklarına tıklayarak 20 ülkeyi savunma, yatırım veya kilitli bütçe payına göre sıralayın.", "Click any column header to sort all 20 economies by defense, capex, or rigid spending share.")}</span></div>
            <div class="table-wrap" id="spendingTableWrap" style="max-height:545px;overflow:auto"></div>
          </div>
        </div>
      </section>

      <!-- NEW SECTION: SOVEREIGN RATE & FX SHOCK STRESS ANALYSIS -->
      <section class="card" id="secStress">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Sovereign Stres Analizi: +100 bp Faiz Şoku ve %20 Kur Şoku Hassasiyeti", "Sovereign Stress Analysis: +100 bps Yield Shock & 20% FX Shock Sensitivity")} ${infoBadge("rate_shock", true)} ${infoBadge("fx_shock", true)}</h2>
            <p class="card-sub">${t("Her ülkenin gerçek ortalama borç vadesi ve döviz borç payı üzerinden şeffaf muhasebe hassasiyeti", "Transparent balance-sheet shock sensitivities derived from each country's actual debt maturity and FX debt share")}</p>
          </div>
        </div>
        <div class="grid-2">
          <div id="rateShockCard">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <strong style="font-size:.86rem">${t("+100 bp Faiz Şoku → 3. Yıl Ek Faiz Yükü (% GSYH)", "+100 bps Rate Shock → Year-3 Extra Interest (% GDP)")}</strong>
              <button class="pill-btn" data-act="png" style="padding:3px 8px;font-size:.71rem">PNG</button>
            </div>
            <div class="svg-host" id="rateShockHost"></div>
          </div>
          <div id="fxShockCard">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <strong style="font-size:.86rem">${t("%20 Kur Değer Kaybı → Anlık Borç/GSYH Artışı (puan)", "20% FX Depreciation → Immediate Debt/GDP Jump (pp)")}</strong>
              <button class="pill-btn" data-act="png" style="padding:3px 8px;font-size:.71rem">PNG</button>
            </div>
            <div class="svg-host" id="fxShockHost"></div>
          </div>
        </div>
        <div class="table-wrap" id="stressTableWrap" style="margin-top:12px"></div>
      </section>

      <!-- Debt Sustainability Scatter Matrix -->
      <section class="card" id="debtMatrixCard">
        <div class="card-head">
          <div><h2 class="card-title">${t("Borç Sürdürülebilirliği Matrisi: (r_eff − g) vs Faiz Dışı Denge", "Debt Sustainability Matrix: (r_eff − g) vs Primary Balance")} ${infoBadge("r_minus_g_matrix", true)}</h2><p class="card-sub">${t("Yatay eksen: Mevcut borç stokunun efektif faiz maliyeti − nominal büyüme (pb* denklemiyle birebir uyumlu; 10Y marjinal fark tooltip'te ayrıca gösterilir)", "X-axis: Existing debt stock effective interest minus nominal growth (exact pb* driver; marginal 10Y spread also shown on hover)")}</p></div>
          <div class="card-tools"><button class="pill-btn" data-act="png">↓ PNG</button></div>
        </div>
        <div class="svg-host" id="debtMatrixHost"></div>
      </section>

      <!-- Sortable Sovereign Credit Ratings & Debt Structure Table -->
      <section class="card" id="secSovereign">
        <div class="card-head">
          <div><h2 class="card-title">${t("Ülke Kredi Notları, Borç Yapısı, Mali Kurallar ve Birincil Kaynaklar", "Sovereign Credit Ratings, Debt Structure, Fiscal Rules & Primary Sources")} ${infoBadge("sovereign_rating")}</h2><p class="card-sub">${t("Tüm sütunlar tıklanarak sıralanabilir — Aralık 2026 S&P, Moody's ve Fitch notları + resmî hazine linkleri", "Click any header to sort — Dec 2026 S&P, Moody's & Fitch ratings + direct official Treasury links")}</p></div>
        </div>
        <div class="table-wrap" id="sovereignTableWrap"></div>
      </section>
    `;

    // Jump strip smooth scrolling
    root.querySelectorAll(".jump-strip a").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }));

    // 20-Country YTD Actuals (Cards with sort selector OR Full Sortable Analyst Table)
    const renderActualsContent = () => {
      let list = [...DATA.countries];
      if (state.actualFilter === "SLIP") list = list.filter((c) => c.fiscal_actuals.y2026_dev_pp < 0);
      else if (state.actualFilter === "BEAT") list = list.filter((c) => c.fiscal_actuals.y2026_dev_pp >= 0);
      else if (state.actualFilter === "FINAL") list = list.filter((c) => c.fiscal_actuals.ytd.status === "final");

      const host = document.getElementById("actualsHost");
      const sortSel = document.getElementById("cardSortSel");
      if (sortSel) sortSel.style.display = state.actualLayout === "cards" ? "inline-block" : "none";

      if (state.actualLayout === "cards") {
        list.sort((a, b) => {
          if (state.actualCardSort === "dev_desc") return b.fiscal_actuals.y2026_dev_pp - a.fiscal_actuals.y2026_dev_pp;
          if (state.actualCardSort === "bal_asc") return a.latest.fiscal_bal - b.latest.fiscal_bal;
          if (state.actualCardSort === "exec_desc") return b.fiscal_actuals.ytd.exec_pct - a.fiscal_actuals.ytd.exec_pct;
          if (state.actualCardSort === "name_asc") return a.name[state.lang].localeCompare(b.name[state.lang], state.lang);
          return a.fiscal_actuals.y2026_dev_pp - b.fiscal_actuals.y2026_dev_pp;
        });
        host.innerHTML = `<div class="ytd-cards-grid">${list.map((c) => {
          const fa = c.fiscal_actuals, ytd = fa.ytd;
          const execClamped = Math.min(100, Math.max(4, ytd.exec_pct));
          const paceClamped = Math.min(100, Math.max(0, ytd.pace_ref_pct));
          const overPace = ytd.exec_pct > ytd.pace_ref_pct + 4 && c.code !== "ARG";
          const fillCol = c.code === "ARG" ? "#0f766e" : overPace ? "#c8102e" : "#0b5d63";
          const devCls = fa.y2026_dev_pp < 0 ? "cell-neg" : fa.y2026_dev_pp > 0 ? "cell-pos" : "";
          const scopeHtml = fa.scope_note_tr ? `<div class="scope-note-pill"><strong>${t("Kapsam Notu:", "Scope Note:")}</strong> ${t(fa.scope_note_tr, fa.scope_note_en)}</div>` : "";
          const ytdFx = (c.fx && c.fx.ytd_avg) || (c.fx && c.fx.spot) || 1;
          const showUsd = state.countryCcy === "usd" && c.fx && c.fx.code !== "USD" && ytd.rev_local_b !== undefined;
          const balStr = showUsd ? fmtMoneyB(ytd.bal_local_b / ytdFx, null, true) : ytd.bal_local;
          const revStr = showUsd ? fmtMoneyB(ytd.rev_local_b / ytdFx) : ytd.rev_local;
          const expStr = showUsd ? fmtMoneyB(ytd.exp_local_b / ytdFx) : ytd.exp_local;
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
              <span><strong>${t("Fiilî Denge:", "Actual Bal:")}</strong> <strong style="color:${c.latest.fiscal_bal >= 0 ? "var(--green)" : "var(--red)"}">${balStr}</strong></span>
              <span style="color:var(--muted)">${t("Gelir:", "Rev:")} <b>${revStr}</b> · ${t("Gider:", "Exp:")} <b>${expStr}</b></span>
            </div>
            <div>
              <div class="exec-meter-head"><span>${t("Gerçekleşme Hızı:", "Execution:")} <strong>%${fmt(ytd.exec_pct, 1)}</strong></span><span>${t("Takvim Referansı:", "Calendar Pace:")} %${fmt(ytd.pace_ref_pct, 0)}</span></div>
              <div class="exec-meter"><div class="exec-fill" style="width:${execClamped}%;background:${fillCol}"></div><div class="exec-pace-mark" style="left:${paceClamped}%"></div></div>
            </div>
            ${scopeHtml}
            <p style="margin:0;font-size:.79rem;color:var(--ink-2);line-height:1.48">${t(ytd.note_tr, ytd.note_en)}</p>
            <div class="ytd-card-foot">
              <a href="${ytd.primary_url}" target="_blank" rel="noopener" class="source-badge">${t(ytd.source_tr, ytd.source_en)} ↗</a>
              <button type="button" class="pill-btn" data-code="${c.code}" style="padding:3px 9px;font-size:.72rem">${t("Tam Karne →", "Full Dossier →")}</button>
            </div>
          </article>`;
        }).join("")}</div>`;
        host.querySelectorAll("[data-code]").forEach((el) => el.addEventListener("click", () => navigate(`ulke/${el.dataset.code}`)));
      } else {
        host.innerHTML = `<div class="table-wrap" id="actualsTblInner"></div>`;
        renderSortableTable(document.getElementById("actualsTblInner"), {
          tableId: "actuals",
          rows: list,
          rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
          onRowClick: (code) => navigate(`ulke/${code}`),
          cols: [
            { key: "name", label: t("Ülke & Takvim", "Country & FY"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 17)} ${c.name[state.lang]}</strong><br><span style="font-size:.7rem;color:var(--muted)">${t(c.fiscal_actuals.fiscal_year_tr, c.fiscal_actuals.fiscal_year_en)}</span>` },
            { key: "y24", label: `2024 ${t("Kesin", "Act")}`, num: true, sortVal: (c) => c.fiscal_actuals.y2024_act.bal, render: (c) => `${signedFmt(c.fiscal_actuals.y2024_act.bal, 1)}%` },
            { key: "b25", label: `2025 ${t("Hedef", "Plan")}`, num: true, sortVal: (c) => c.fiscal_actuals.y2025_budget, render: (c) => `<span style="color:var(--muted)">${signedFmt(c.fiscal_actuals.y2025_budget, 1)}%</span>` },
            { key: "a25", label: `2025 ${t("Kesin", "Act")}`, num: true, sortVal: (c) => c.fiscal_actuals.y2025_act.bal, cellClass: (c) => (c.fiscal_actuals.y2025_act.bal < -5 ? "cell-neg" : c.fiscal_actuals.y2025_act.bal >= 0 ? "cell-pos" : ""), render: (c) => `${signedFmt(c.fiscal_actuals.y2025_act.bal, 1)}%` },
            { key: "b26", label: `2026 ${t("Hedef", "Plan")}`, num: true, sortVal: (c) => c.fiscal_actuals.y2026_budget, render: (c) => `<span style="color:var(--muted)">${signedFmt(c.fiscal_actuals.y2026_budget, 1)}%</span>` },
            { key: "e26", label: "2026T", num: true, sortVal: (c) => c.fiscal_actuals.y2026_est, cellClass: (c) => (c.fiscal_actuals.y2026_est < -5 ? "cell-neg" : c.fiscal_actuals.y2026_est >= 0 ? "cell-pos" : ""), render: (c) => `${signedFmt(c.fiscal_actuals.y2026_est, 1)}%` },
            { key: "dev26", label: t("Sapma (p)", "Dev (pp)"), num: true, sortVal: (c) => c.fiscal_actuals.y2026_dev_pp, cellClass: (c) => (c.fiscal_actuals.y2026_dev_pp < -0.25 ? "cell-neg" : c.fiscal_actuals.y2026_dev_pp >= 0 ? "cell-pos" : ""), render: (c) => signedFmt(c.fiscal_actuals.y2026_dev_pp, 1) },
            { key: "b27", label: "2027B", num: true, sortVal: (c) => c.fiscal_actuals.y2027_budget, render: (c) => `${signedFmt(c.fiscal_actuals.y2027_budget, 1)}%` },
            { key: "exec", label: t("Gerç. Hızı", "Exec %"), num: true, sortVal: (c) => c.fiscal_actuals.ytd.exec_pct, render: (c) => {
              const y = c.fiscal_actuals.ytd, fxY = (c.fx && c.fx.ytd_avg) || 1;
              const bTxt = state.countryCcy === "usd" && c.fx && c.fx.code !== "USD" && y.bal_local_b !== undefined ? fmtMoneyB(y.bal_local_b / fxY, null, true) : y.bal_local;
              return `<strong>%${fmt(y.exec_pct, 1)}</strong> <span style="font-size:.71rem;color:var(--muted)">(${bTxt})</span>`;
            } },
            { key: "src", label: t("Kaynak", "Source"), num: false, sortable: false, render: (c) => `<a href="${c.fiscal_actuals.ytd.primary_url}" target="_blank" rel="noopener" class="source-badge" onclick="event.stopPropagation()">${t("Resmî", "Official")} ↗</a>` }
          ]
        });
      }
      normalizeTrPct(host);
      if (window.G20ColTips) window.G20ColTips.attach(host, state.lang);
    };
    renderActualsContent();

    document.getElementById("cardSortSel").addEventListener("change", (e) => { state.actualCardSort = e.target.value; renderActualsContent(); });
    document.querySelectorAll("#actualCcySeg button").forEach((b) => b.addEventListener("click", () => {
      state.countryCcy = b.dataset.accy;
      localStorage.setItem("g20_ccy", state.countryCcy);
      document.querySelectorAll("#actualCcySeg button").forEach((x) => x.classList.toggle("active", x === b));
      renderActualsContent();
      showToast(state.countryCcy === "usd"
        ? t("20 ülke YTD gerçekleşmeleri BIS dönem ort. kurlarıyla USD ($) olarak gösteriliyor", "All 20 YTD actuals shown in USD ($) via BIS window-avg FX")
        : t("20 ülke YTD gerçekleşmeleri yerel para birimleriyle gösteriliyor", "All 20 YTD actuals shown in local currencies"));
    }));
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

    // 5-Year Monthly Budget Seasonality Desk (v8 Layer B)
    const seasRows = DATA.countries.map((c) => {
      const ytd = c.fiscal_actuals.ytd;
      const isGoodOver = c.code === "ARG";
      return {
        code: c.code, name: c.name, ytd, fa: c.fiscal_actuals,
        dev_med5: ytd.dev_vs_med5_pp,
        exec_pct: ytd.exec_pct,
        pace_ref: ytd.pace_ref_pct,
        med5: ytd.med5_pct,
        implied_bal: ytd.implied_fy_bal_gdp,
        isGoodOver
      };
    });
    const seasChartItems = [...seasRows].filter((r) => r.ytd.status !== "final").map((r) => ({
      code: r.code, label: `${r.code} · ${r.name[state.lang]}`, value: r.dev_med5,
      color: r.isGoodOver ? "#0f766e" : (r.dev_med5 > 3 ? "#c8102e" : r.dev_med5 < -2 ? "#0f766e" : "#d97706"),
      sub: `${t(r.ytd.period_tr, r.ytd.period_en)} · ${t("Fiilî", "Actual")}: <b>%${fmt(r.exec_pct, 1)}</b> vs 5Y Med: <b>%${fmt(r.med5, 1)}</b> (${t("Düz Takvim", "Linear")}: %${fmt(r.pace_ref, 1)})<br>${t("Mevsimsellik İma Edilen 2026:", "Seasonality-Implied 2026:")} <b>${signedFmt(r.implied_bal, 2)}%</b>`
    })).sort((a, b) => b.value - a.value);
    const seasSvg = C.renderHorizontalBars(document.getElementById("seasChartHost"), seasChartItems, { unit: t("p", "pp"), dec: 1, lang: state.lang, diverging: true, signed: true, posColor: "#c8102e", negColor: "#0f766e", onSelect: (code) => navigate(`ulke/${code}`) });
    document.getElementById("btnPngSeas").addEventListener("click", () => C.exportSvgToPng(seasSvg, "g20-5y-mevsimsellik-sapmasi", { title: t("G20 2026 YTD Gerçekleşme vs 5Y Aynı Dönem Medyanı (puan)", "G20 2026 YTD Execution vs 5-Year Same-Period Median (pp)") }));
    document.getElementById("btnCsvSeas").addEventListener("click", () => {
      C.downloadCsv(
        [t("Ülke", "Country"), t("Dönem", "Period"), t("Fiilî YTD %", "Actual %"), t("Düz Takvim %", "Linear %"), t("5Y Medyan %", "5Y Med %"), t("Sapma (p)", "Dev (pp)"), t("2026 Hedef %", "2026 Plan %"), t("İma 2026 %", "Implied 2026 %")],
        seasRows.map((r) => [r.name[state.lang], t(r.ytd.period_tr, r.ytd.period_en), r.exec_pct, r.pace_ref, r.med5, r.dev_med5, r.fa.y2026_budget, r.implied_bal]),
        "g20-butce-mevsimsellik-2026"
      );
      showToast(t("Mevsimsellik tablosu CSV indirildi", "Seasonality CSV downloaded"));
    });

    renderSortableTable(document.getElementById("seasTableWrap"), {
      tableId: "seasonality_g20",
      rows: seasRows,
      rowClass: (r) => (r.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (r) => r.name[state.lang], render: (r) => `<strong>${flag(r.code, 15)} ${r.code}</strong>` },
        { key: "exec_pct", label: t("Fiilî %", "Act %"), num: true, sortVal: (r) => r.exec_pct, render: (r) => `<strong>%${fmt(r.exec_pct, 1)}</strong>` },
        { key: "pace_ref", label: t("Düz %", "Lin %"), num: true, sortVal: (r) => r.pace_ref, render: (r) => `<span style="color:var(--muted)">%${fmt(r.pace_ref, 0)}</span>` },
        { key: "med5", label: t("5Y Med", "5Y Med"), num: true, sortVal: (r) => r.med5, render: (r) => `<strong>%${fmt(r.med5, 1)}</strong>` },
        { key: "dev_med5", label: t("Sapma", "Dev"), num: true, sortVal: (r) => r.dev_med5, cellClass: (r) => (r.isGoodOver ? "cell-pos" : r.dev_med5 >= 4 ? "cell-neg" : r.dev_med5 <= -2 ? "cell-pos" : ""), render: (r) => `${signedFmt(r.dev_med5, 1)}p` },
        { key: "bud26", label: t("Hedef", "Plan"), num: true, sortVal: (r) => r.fa.y2026_budget, render: (r) => `${signedFmt(r.fa.y2026_budget, 1)}%` },
        { key: "implied_bal", label: t("İma 26", "Imp 26"), num: true, sortVal: (r) => r.implied_bal, cellClass: (r) => (r.implied_bal < r.fa.y2026_budget - 0.5 ? "cell-neg" : r.implied_bal >= r.fa.y2026_budget ? "cell-pos" : ""), render: (r) => `<strong>${signedFmt(r.implied_bal, 2)}%</strong>` }
      ]
    });

    // Turkey 7-Item HMB Seasonality Scorecard
    if (DATA.seasonality) {
      const ts = DATA.seasonality.tur_summary;
      const mCnt = ts.months || 11;
      const linP = ts.linear_pct || 91.7;
      const actP = ts.actual_exp_pct || 91.4;
      const rawMed = ts.raw_med5_pct || 84.1;
      const normMed = ts.norm_med5_pct || 87.5;
      const linDiff = +(actP - linP).toFixed(1);
      const rawDiff = +(actP - rawMed).toFixed(1);
      const normDiff = +(actP - normMed).toFixed(1);
      document.getElementById("turSeasKpis").innerHTML = `
        <div class="lead-tile"><div class="lead-tile-top"><span>${t(`Düz ${mCnt}/12 Yanılsaması`, `Naive ${mCnt}/12 Illusion`)}</span></div><div class="lead-tile-val" style="font-size:1.35rem;color:var(--muted)">%${fmt(actP, 1)} <span style="font-size:.82rem">vs %${fmt(linP, 1)}</span></div><div class="lead-tile-foot">${t(`Doğrusal bakınca ${signedFmt(linDiff, 1)}p bütçe altı gibi görünür`, `Linear pace falsely suggests ${signedFmt(linDiff, 1)}pp underspend`)}</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("5Y Medyan Gerçeği (Gider)", "5Y Median Reality (Exp)")}</span></div><div class="lead-tile-val" style="font-size:1.35rem;color:var(--red)">${signedFmt(rawDiff, 1)} <span style="font-size:.85rem">${t("puan", "pp")}</span></div><div class="lead-tile-foot">${t(`Ham 5Y medyan %${fmt(rawMed, 1)} · Deprem hariç %${fmt(normMed, 1)} (${signedFmt(normDiff, 1)}p)`, `Raw 5Y median ${fmt(rawMed, 1)}% · Ex-quake ${fmt(normMed, 1)}% (${signedFmt(normDiff, 1)}pp)`)}</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("Ham 5Y İma 2026 Açığı", "Raw 5Y Implied Deficit")}</span></div><div class="lead-tile-val" style="font-size:1.35rem;color:var(--red)">${signedFmt(ts.implied_bal_raw_gdp, 2)}%</div><div class="lead-tile-foot">${signedFmt(ts.implied_bal_raw_bn, 0)} mr TL (${t("2023–24 Aralık şoku riski", "2023–24 Dec surge risk")})</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("Normal Yıl İma 2026 Açığı", "Ex-Quake Implied 2026")}</span></div><div class="lead-tile-val" style="font-size:1.35rem;color:var(--teal)">${signedFmt(ts.implied_bal_norm_gdp, 2)}%</div><div class="lead-tile-foot">${signedFmt(ts.implied_bal_norm_bn, 0)} mr TL · OVP: <strong>${signedFmt(ts.ovp_2026_bal_gdp, 2)}%</strong></div></div>
      `;
      document.getElementById("turSeasTableWrap").innerHTML = `
        <table class="g20-table">
          <thead>
            <tr>
              <th class="sticky-col">${t("Bütçe Kalemi (HMB)", "Budget Line (HMB)")}</th>
              <th class="num">${t(`${ts.period_short_tr || "Oca–Kas 26"} (mr TL)`, `${ts.period_short_en || "11M 2026"} (TRY B)`)}</th>
              <th class="num">${t("Gerç. (% Bütçe)", "Exec (% Budget)")}</th>
              <th class="num">${t(`Düz ${mCnt}/12`, `Linear ${mCnt}/12`)}</th>
              <th class="num">${t("5Y Medyan (21–25)", "5Y Median (21–25)")}</th>
              <th class="num">${t("Mevsim Sapması", "Seasonal Dev")}</th>
              <th class="num">${t("İma Edilen 2026 (mr TL)", "Implied FY26 (TRY B)")}</th>
              <th>${t("Mevsimsellik Analizi", "Seasonality Note")}</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.seasonality.tur_items.map((it) => {
              const isGood = it.side === "rev" ? it.dev_vs_med5_pp >= 0 : it.dev_vs_med5_pp <= 0;
              const rng = `${fmt(Math.min(...it.years_21_25), 1)}–${fmt(Math.max(...it.years_21_25), 1)}%`;
              return `<tr class="${it.key === "exp_tot" || it.key === "rev" ? "row-tur" : ""}">
                <td class="sticky-col"><strong>${t(it.name_tr, it.name_en)}</strong><br><span style="font-size:.68rem;color:var(--muted)">21–25: ${rng}</span></td>
                <td class="num">${fmt(it.actual_ytd_bn ?? it.actual_10m_bn, 1)}</td>
                <td class="num"><strong>%${fmt(it.actual_exec_pct, 1)}</strong></td>
                <td class="num" style="color:var(--muted)">%${fmt(it.linear_pct || linP, 1)}</td>
                <td class="num"><strong>%${fmt(it.med5_pct, 1)}</strong>${it.normal_ex_quake_pct ? `<br><span style="font-size:.67rem;color:var(--teal)">${t("norm:", "norm:")} %${fmt(it.normal_ex_quake_pct, 1)}</span>` : ""}</td>
                <td class="num ${isGood ? "cell-pos" : "cell-neg"}"><strong>${signedFmt(it.dev_vs_med5_pp, 1)} p</strong></td>
                <td class="num"><strong>${fmt(it.implied_fy_bn, 0)}</strong></td>
                <td style="white-space:normal;min-width:210px;font-size:.73rem;color:var(--ink-2)">${t(it.note_tr, it.note_en)}</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      `;
    }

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
    document.querySelectorAll("#devYearSeg button").forEach((b) => b.addEventListener("click", () => {
      if (state.devYear === b.dataset.dy) return;
      state.devYear = b.dataset.dy;
      renderApp({ preserveScroll: true, anchorSelector: "#devYearSeg" });
    }));

    // Gross vs Net Debt
    const netList = DATA.countries.filter((c) => c.latest.net_debt_gdp !== null).sort((a, b) => b.latest.debt_gdp - a.latest.debt_gdp).slice(0, 12);
    const gnSvg = C.renderGroupedBarChart(document.getElementById("grossNetHost"), {
      labels: netList.map((c) => c.code),
      series: [{ name: t("Brüt Borç", "Gross Debt"), color: "#c8102e", values: netList.map((c) => c.latest.debt_gdp) }, { name: t("Net Borç", "Net Debt"), color: "#0b5d63", values: netList.map((c) => c.latest.net_debt_gdp) }],
      unit: "%", dec: 1, lang: state.lang, height: 320
    });
    attachChartTools(document.getElementById("grossNetCard"), () => gnSvg, () => ({ headers: [t("Ülke", "Country"), t("Brüt Borç %", "Gross %"), t("Net Borç %", "Net %"), t("Varlık Farkı (p)", "Asset Buffer (pp)")], rows: netList.map((c) => [c.name[state.lang], c.latest.debt_gdp, c.latest.net_debt_gdp, +(c.latest.debt_gdp - c.latest.net_debt_gdp).toFixed(1)]) }), "g20-brut-net-borc", { title: t("G20 Brüt Kamu Borcu vs Net Kamu Borcu (% GSYH)", "G20 Gross vs Net Public Debt (% GDP)") });

    // GFN
    const gfnItems = [...DATA.countries].sort((a, b) => b.latest.gfn_gdp - a.latest.gfn_gdp).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.latest.gfn_gdp,
      color: c.latest.gfn_gdp >= 20 ? "#c8102e" : c.latest.gfn_gdp >= 12 ? "#d97706" : "#0b5d63",
      sub: `${t("Açık", "Deficit")}: ${signedFmt(c.latest.fiscal_bal, 1)}% · ${t("Ort. Vade", "Avg Mat")}: ${fmt(c.sovereign.avg_maturity_yr, 1)} ${t("yıl", "yr")}`
    }));
    const gfnSvg = C.renderHorizontalBars(document.getElementById("gfnHost"), gfnItems, { unit: "%", dec: 1, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("gfnCard"), () => gfnSvg, () => ({ headers: [t("Ülke", "Country"), "GFN (% GSYH)"], rows: gfnItems.map((x) => [x.label, x.value]) }), "g20-gfn", { title: t("G20 Brüt Finansman İhtiyacı — GFN (% GSYH)", "G20 Gross Financing Needs — GFN (% GDP)") });

    // Fiscal Adjustment Gap
    const gapItems = [...DATA.countries].map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`,
      value: Math.max(-8, Math.min(5, c.latest.fiscal_gap_pp)),
      valLabel: `${signedFmt(c.latest.fiscal_gap_pp, 1)} ${t("p", "pp")}`,
      rawGap: c.latest.fiscal_gap_pp,
      sub: `pb: ${signedFmt(c.latest.primary_bal, 1)}% · pb*: ${signedFmt(c.latest.pb_star, 1)}% · ${t("Gerçek Fark", "Exact Gap")}: ${signedFmt(c.latest.fiscal_gap_pp, 1)} p`
    })).sort((a, b) => a.rawGap - b.rawGap);
    const gapSvg = C.renderHorizontalBars(document.getElementById("gapHost"), gapItems, { unit: t("p", "pp"), dec: 1, lang: state.lang, diverging: true, signed: true, posColor: "#0f766e", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("gapCard"), () => gapSvg, () => ({ headers: [t("Ülke", "Country"), t("pb − pb* (puan)", "pb − pb* (pp)")], rows: gapItems.map((x) => [x.label, x.rawGap]) }), "g20-mali-uyum-boslugu", { title: t("G20 Borç Sabitleme Uyum Boşluğu (pb − pb*, puan)", "G20 Debt-Stabilizing Fiscal Gap (pb − pb*, pp)") });

    // Tax-to-GDP & CAPB
    const taxItems = [...DATA.countries].sort((a, b) => b.latest.tax_gdp - a.latest.tax_gdp).map((c) => ({ code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.latest.tax_gdp, color: c.latest.tax_gdp >= 34.2 ? "#1d4ed8" : "#0b5d63", sub: `${c.latest.tax_src} · ${t("Toplam Gelir", "Total Rev")}: %${fmt(c.latest.rev_gdp, 1)}` }));
    const taxSvg = C.renderHorizontalBars(document.getElementById("taxHost"), taxItems, { unit: "%", dec: 1, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("taxCard"), () => taxSvg, () => ({ headers: [t("Ülke", "Country"), t("Vergi / GSYH (%)", "Tax / GDP (%)")], rows: taxItems.map((x) => [x.label, x.value]) }), "g20-vergi-yuku", { title: t("G20 Vergi Yükü / GSYH (OECD 2026)", "G20 Tax-to-GDP Ratio (OECD 2026)") });

    const capbItems = DATA.countries.filter((c) => c.latest.capb_gdp !== null).map((c) => ({ code: c.code, label: `${c.code} · ${c.name[state.lang]}${c.latest.capb_basis === "non_oil_gdp" ? t(" (Petrol dışı)", " (Non-oil)") : ""}`, value: c.latest.capb_gdp, sub: `${c.latest.capb_basis === "non_oil_gdp" ? t("2025 Petrol dışı", "2025 Non-oil") : t("2025 CAPB", "2025 CAPB")}: ${c.latest.capb_2025 !== null ? signedFmt(c.latest.capb_2025, 1) + "%" : "—"} · ${t("Manşet", "Headline")}: ${signedFmt(c.latest.fiscal_bal, 1)}%` })).sort((a, b) => a.value - b.value);
    const capbSvg = C.renderHorizontalBars(document.getElementById("capbHost"), capbItems, { unit: "%", dec: 1, lang: state.lang, diverging: true, signed: true, posColor: "#0f766e", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("capbCard"), () => capbSvg, () => ({ headers: [t("Ülke", "Country"), "CAPB (% Pot. GSYH)"], rows: capbItems.map((x) => [x.label, x.value]) }), "g20-capb", { title: t("G20 Yapısal Faiz Dışı Denge — CAPB", "G20 Cyclically Adjusted Primary Balance — CAPB") });

    // Spending Quality & Defense Chart + Sortable Table
    let latestSpendSvg = null;
    const spendMetaMap = {
      defense_gdp: { info: "defense_nato", tr: "Bütçe Kalitesi: Savunma Harcaması (% GSYH · NATO/SIPRI)", en: "Spending Quality: Defense (% GDP · NATO/SIPRI)" },
      rigid_share_pct: { info: "rigid_share", tr: "Bütçe Kalitesi: Kilitli Bütçe Payı (Faiz + Sosyal %)", en: "Spending Quality: Rigid Share (Interest + Social %)" },
      productive_share_pct: { info: "productive_share", tr: "Bütçe Kalitesi: Üretken Harcama Payı (Altyapı + Eğt + Sağlık %)", en: "Spending Quality: Productive Share (Infra + Edu + Health %)" },
      infra_gdp: { info: "infra_gdp", tr: "Bütçe Kalitesi: Kamu Yatırımı & Altyapı (% GSYH)", en: "Spending Quality: Public Capex & Infra (% GDP)" },
      social_gdp: { info: "social_gdp", tr: "Bütçe Kalitesi: Sosyal Koruma & Emeklilik (% GSYH)", en: "Spending Quality: Social Protection (% GDP)" }
    };
    const renderSpendingChart = () => {
      const sm = state.spendMetric;
      const meta = spendMetaMap[sm] || spendMetaMap.defense_gdp;
      const stEl = document.getElementById("spendCardTitle");
      if (stEl) stEl.innerHTML = `${t(meta.tr, meta.en)} ${infoBadge(meta.info)}`;
      const colMap = { defense_gdp: "#475569", rigid_share_pct: "#c8102e", productive_share_pct: "#0b5d63", infra_gdp: "#7c3aed", social_gdp: "#1d4ed8" };
      const decMap = { defense_gdp: 2, rigid_share_pct: 0, productive_share_pct: 0, infra_gdp: 1, social_gdp: 1 };
      const items = [...DATA.countries].sort((a, b) => b.latest[sm] - a.latest[sm]).map((c) => ({
        code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.latest[sm],
        color: sm === "defense_gdp" && c.latest.defense_gdp >= 2.0 ? "#c8102e" : colMap[sm],
        sub: sm === "defense_gdp" ? `${c.latest.defense_src} (~$${fmt(c.latest.defense_usd_b, 0)} mr)` : `${t("Kilitli:", "Rigid:")} %${c.latest.rigid_share_pct} · ${t("Üretken:", "Productive:")} %${c.latest.productive_share_pct}`
      }));
      latestSpendSvg = C.renderHorizontalBars(document.getElementById("spendChartHost"), items, { unit: "%", dec: decMap[sm], lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`) });
    };
    renderSpendingChart();
    document.querySelectorAll("#spendMetricBar button").forEach((b) => b.addEventListener("click", () => {
      state.spendMetric = b.dataset.sm;
      document.querySelectorAll("#spendMetricBar button").forEach((x) => x.classList.toggle("active", x === b));
      renderSpendingChart();
    }));
    document.querySelector("#secSpending [data-act='png']").addEventListener("click", () => C.exportSvgToPng(latestSpendSvg, `g20-harcama-kalitesi-${state.spendMetric}`, { title: t("G20 Harcama Kalitesi & Savunma Öncelikleri", "G20 Spending Quality & Defense Priorities") }));

    renderSortableTable(document.getElementById("spendingTableWrap"), {
      tableId: "spending",
      rows: DATA.countries,
      rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 16)} ${c.name[state.lang]}</strong>` },
        { key: "defense_gdp", label: t("Savunma %", "Defense %"), num: true, sortVal: (c) => c.latest.defense_gdp, cellClass: (c) => (c.latest.defense_gdp >= 2.5 ? "cell-neg" : ""), render: (c) => `%${fmt(c.latest.defense_gdp, 2)}` },
        { key: "infra_gdp", label: t("Altyapı %", "Capex %"), num: true, sortVal: (c) => c.latest.infra_gdp, cellClass: (c) => (c.latest.infra_gdp >= 5 ? "cell-pos" : ""), render: (c) => `%${fmt(c.latest.infra_gdp, 1)}` },
        { key: "social_gdp", label: t("Sosyal %", "Social %"), num: true, sortVal: (c) => c.latest.social_gdp, render: (c) => `%${fmt(c.latest.social_gdp, 1)}` },
        { key: "rigid_share_pct", label: t("Kilitli Pay", "Rigid %"), num: true, sortVal: (c) => c.latest.rigid_share_pct, cellClass: (c) => (c.latest.rigid_share_pct >= 48 ? "cell-neg" : ""), render: (c) => `%${c.latest.rigid_share_pct}` },
        { key: "productive_share_pct", label: t("Üretken Pay", "Prod. %"), num: true, sortVal: (c) => c.latest.productive_share_pct, cellClass: (c) => (c.latest.productive_share_pct >= 44 ? "cell-pos" : ""), render: (c) => `%${c.latest.productive_share_pct}` }
      ]
    });

    // Sovereign Stress Charts + Sortable Table
    const rateItems = [...DATA.countries].sort((a, b) => b.stress.rate_shock_100bp_3y - a.stress.rate_shock_100bp_3y).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.stress.rate_shock_100bp_3y,
      color: c.stress.rate_shock_100bp_3y >= 0.5 ? "#c8102e" : c.stress.rate_shock_100bp_3y >= 0.3 ? "#d97706" : "#0b5d63",
      sub: `${t("Ort. Vade:", "Avg Mat:")} ${fmt(c.sovereign.avg_maturity_yr, 1)} ${t("yıl", "yr")} · ${t("3Y Yenilenen:", "3Y Rollover:")} %${c.stress.rollover_3y_pct}`
    }));
    const rateSvg = C.renderHorizontalBars(document.getElementById("rateShockHost"), rateItems, { unit: "%", dec: 2, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`) });
    document.querySelector("#rateShockCard [data-act='png']").addEventListener("click", () => C.exportSvgToPng(rateSvg, "g20-faiz-soku-100bp", { title: t("+100 bp Faiz Şoku → 3. Yıl Ek Faiz Yükü (% GSYH)", "+100 bps Rate Shock → Year-3 Extra Interest (% GDP)") }));

    const fxItems = [...DATA.countries].sort((a, b) => b.stress.fx_shock_20pct - a.stress.fx_shock_20pct).slice(0, 12).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.stress.fx_shock_20pct,
      color: c.stress.fx_shock_20pct >= 2.0 ? "#c8102e" : c.stress.fx_shock_20pct >= 0.5 ? "#d97706" : "#0b5d63",
      sub: `${t("Döviz Borç Payı:", "FX Debt Share:")} %${fmt(c.sovereign.fx_debt_pct, 1)} · ${t("Brüt Borç:", "Gross Debt:")} %${fmt(c.latest.debt_gdp, 1)}`
    }));
    const fxSvg = C.renderHorizontalBars(document.getElementById("fxShockHost"), fxItems, { unit: t("p", "pp"), dec: 2, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`) });
    document.querySelector("#fxShockCard [data-act='png']").addEventListener("click", () => C.exportSvgToPng(fxSvg, "g20-kur-soku-20pct", { title: t("%20 Kur Şoku → Anlık Borç/GSYH Etkisi (puan)", "20% FX Shock → Debt/GDP Impact (pp)") }));

    renderSortableTable(document.getElementById("stressTableWrap"), {
      tableId: "stress",
      rows: DATA.countries,
      rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 17)} ${c.name[state.lang]}</strong>` },
        { key: "debt", label: t("Brüt Borç", "Gross Debt"), num: true, sortVal: (c) => c.latest.debt_gdp, render: (c) => `%${fmt(c.latest.debt_gdp, 1)}` },
        { key: "mat", label: t("Ort. Vade", "Avg Mat."), num: true, sortVal: (c) => c.sovereign.avg_maturity_yr, render: (c) => `${fmt(c.sovereign.avg_maturity_yr, 1)} ${t("yıl", "yr")}` },
        { key: "reprice12", label: t("12A Fiyatlama", "12M Reprice"), num: true, sortVal: (c) => c.stress.repricing_12m_pct, cellClass: (c) => (c.stress.repricing_12m_pct >= 50 ? "cell-neg" : ""), render: (c) => `<strong>%${fmt(c.stress.repricing_12m_pct, 1)}</strong>` },
        { key: "roll", label: t("3Y Yenileme", "3Y Rollover"), num: true, sortVal: (c) => c.stress.rollover_3y_pct, render: (c) => `%${c.stress.rollover_3y_pct}` },
        { key: "rshock", label: t("+100bp Faiz (3Y)", "+100bp Rate (3Y)"), num: true, sortVal: (c) => c.stress.rate_shock_100bp_3y, cellClass: (c) => (c.stress.rate_shock_100bp_3y >= 0.5 ? "cell-neg" : ""), render: (c) => `+${fmt(c.stress.rate_shock_100bp_3y, 2)}%` },
        { key: "fxpct", label: t("Döviz Borç %", "FX Debt %"), num: true, sortVal: (c) => c.sovereign.fx_debt_pct, cellClass: (c) => (c.sovereign.fx_debt_pct >= 30 ? "cell-neg" : c.sovereign.fx_debt_pct === 0 ? "cell-pos" : ""), render: (c) => `%${fmt(c.sovereign.fx_debt_pct, 1)}` },
        { key: "fxshock", label: t("%20 Kur Şoku", "20% FX Shock"), num: true, sortVal: (c) => c.stress.fx_shock_20pct, cellClass: (c) => (c.stress.fx_shock_20pct >= 2 ? "cell-neg" : ""), render: (c) => `+${fmt(c.stress.fx_shock_20pct, 2)} p` },
        { key: "score", label: t("Stres Düzeyi", "Stress Tier"), num: true, sortVal: (c) => c.stress.score, render: (c) => `${stressTierPill(c.stress.tier)} <span style="font-size:.72rem;color:var(--muted)">(${c.stress.score})</span>` }
      ]
    });

    // Debt Sustainability Scatter Matrix
    const dmSvg = C.renderDebtMatrix(document.getElementById("debtMatrixHost"), DATA.countries, state.lang, (code) => navigate(`ulke/${code}`));
    document.querySelector("#debtMatrixCard [data-act='png']").addEventListener("click", () => C.exportSvgToPng(dmSvg, "g20-borc-surdurulebilirligi-rg", { title: t("G20 Borç Sürdürülebilirliği Matrisi (r − g vs Faiz Dışı Denge)", "G20 Debt Sustainability Matrix (r − g vs Primary Balance)") }));

    // Full Sortable Sovereign Ratings Table
    renderSortableTable(document.getElementById("sovereignTableWrap"), {
      tableId: "sovereign",
      rows: DATA.countries,
      rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 17)} ${c.name[state.lang]}</strong>` },
        { key: "rating", label: "S&P / Moody's / Fitch", num: false, sortVal: (c) => c.sovereign.rating_score, render: (c) => `<span class="rating-badge ${ratingClass(c.sovereign.rating_score)}">${c.sovereign.sp}</span> <span style="font-size:.73rem;color:var(--muted)">${c.sovereign.moodys} · ${c.sovereign.fitch}</span>` },
        { key: "outlook", label: t("Görünüm", "Outlook"), num: false, sortVal: (c) => c.sovereign.outlook, render: (c) => `<span class="status-pill ${c.sovereign.outlook === "Negative" ? "st-con" : c.sovereign.outlook === "Positive" ? "st-exp" : "st-rec"}">${c.sovereign.outlook}</span>` },
        { key: "gross", label: t("Brüt Borç", "Gross Debt"), num: true, sortVal: (c) => c.latest.debt_gdp, render: (c) => `<strong>%${fmt(c.latest.debt_gdp, 1)}</strong>` },
        { key: "net", label: t("Net Borç", "Net Debt"), num: true, sortVal: (c) => c.latest.net_debt_gdp, render: (c) => (c.latest.net_debt_gdp !== null ? `%${fmt(c.latest.net_debt_gdp, 1)}` : "—") },
        { key: "gfn", label: "GFN %", num: true, sortVal: (c) => c.latest.gfn_gdp, cellClass: (c) => (c.latest.gfn_gdp >= 20 ? "cell-neg" : ""), render: (c) => `%${fmt(c.latest.gfn_gdp, 1)}` },
        { key: "capb", label: "CAPB", num: true, sortVal: (c) => c.latest.capb_gdp, cellClass: (c) => (c.latest.capb_gdp !== null && c.latest.capb_gdp < -3 ? "cell-neg" : c.latest.capb_gdp !== null && c.latest.capb_gdp > 0 ? "cell-pos" : ""), render: (c) => (c.latest.capb_gdp !== null ? `${signedFmt(c.latest.capb_gdp, 1)}%` : "—") },
        { key: "tax", label: t("Vergi %", "Tax %"), num: true, sortVal: (c) => c.latest.tax_gdp, render: (c) => `%${fmt(c.latest.tax_gdp, 1)}` },
        { key: "mat", label: t("Vade", "Mat."), num: true, sortVal: (c) => c.sovereign.avg_maturity_yr, render: (c) => `${fmt(c.sovereign.avg_maturity_yr, 1)} ${t("yıl", "yr")}` },
        { key: "fx", label: t("Döviz %", "FX %"), num: true, sortVal: (c) => c.sovereign.fx_debt_pct, cellClass: (c) => (c.sovereign.fx_debt_pct >= 30 ? "cell-neg" : c.sovereign.fx_debt_pct === 0 ? "cell-pos" : ""), render: (c) => `%${fmt(c.sovereign.fx_debt_pct, 1)}` },
        { key: "src", label: t("Kaynak", "Source"), num: false, sortable: false, render: (c) => `<a href="${c.fiscal_actuals.ytd.primary_url}" target="_blank" rel="noopener" class="source-badge" onclick="event.stopPropagation()">${t("Resmî", "Official")} ↗</a>` }
      ]
    });

    document.getElementById("btnDlActCsv").addEventListener("click", downloadActualsCsv);
  }

  /* =========================================================================
     VIEW 2B: PORTFÖY MASASI (INSTITUTIONAL PM WORKSTATION — 8 ALPHA DESKS)
     ========================================================================= */
  function renderPortfolioDesk(root) {
    const investableList = DATA.countries.filter((c) => c.pm.investable);
    const topPm = [...investableList].sort((a, b) => b.pm.pm_score - a.pm.pm_score).slice(0, 2);
    const topReal10 = [...investableList].sort((a, b) => b.pm.real_10y_lt - a.pm.real_10y_lt).slice(0, 3);
    const worstTwin = [...DATA.countries].sort((a, b) => a.pm.twin_bal_gdp - b.pm.twin_bal_gdp).slice(0, 3);
    const byTotDebt = [...DATA.countries].sort((a, b) => b.pm.total_econ_debt_gdp - a.pm.total_econ_debt_gdp);
    const cdsM = DATA.cds_model;
    const cheapTop = [...cdsM.rows].sort((a, b) => b.diff_bp - a.diff_bp).slice(0, 2);

    const filterCounts = {
      ALL: DATA.countries.length,
      carry: DATA.countries.filter((c) => c.pm.tags.includes("carry")).length,
      duration: DATA.countries.filter((c) => c.pm.tags.includes("duration")).length,
      defensive: DATA.countries.filter((c) => c.pm.tags.includes("defensive")).length,
      watch: DATA.countries.filter((c) => c.pm.tags.includes("watch")).length
    };

    const regimeGroups = { goldilocks: [], reflation: [], disinfl_slowdown: [], stagflation: [] };
    DATA.countries.forEach((c) => regimeGroups[c.pm.regime].push(c));

    const curvePresets = {
      em_carry: { label: t("Türkiye vs EM Carry", "Türkiye vs EM Carry"), codes: ["TUR", "BRA", "MEX", "ZAF"] },
      g7: { label: t("G7 Eğrileri", "G7 Curves"), codes: ["USA", "GBR", "DEU", "JPN"] },
      europe: { label: t("Avrupa Çekirdek vs Çevre", "Europe Core vs Periph"), codes: ["DEU", "FRA", "ITA", "GBR"] },
      asia: { label: t("Asya & Emtia", "Asia & Comm."), codes: ["IND", "IDN", "AUS", "KOR"] }
    };
    const g4 = DATA.g4_liquidity;
    const cdsImp = DATA.cds_implied;
    const usaL = getCountry("USA").latest;
    const oilNow = Math.round(g4.brent_live);
    const brentDate = DATA.meta.api_watermarks.brent ? `, ${fmtCalDate(DATA.meta.api_watermarks.brent)}` : "";

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">
          <span>${t("KURUMSAL PORTFÖY YÖNETİCİSİ MASASI · v9 TAM PAKET", "INSTITUTIONAL PORTFOLIO MANAGER WORKSTATION · v9 FULL SUITE")}</span>
          <span>·</span>
          <span>${t("GETİRİ EĞRİSİ · CDS-NOT · G4 LİKİDİTE · PETROL/DXY · 10Y İTFA DUVARI · POZİSYONLANMA", "YIELD CURVES · CDS-IMPLIED · G4 LIQUIDITY · OIL/DXY · 10Y MATURITY WALL · POSITIONING")}</span>
        </div>
        <h1 class="editorial-h1">${t("Küresel Tahvil Değerleme, CDS Göreli Değer, G4 Likidite, Petrol/Dolar Şokları ve 10 Yıllık İtfa Duvarı Masası", "Global Yield Curves, CDS Relative Value, G4 Liquidity, Oil/USD Shocks & 10-Year Maturity Wall Workstation")}</h1>
        <p class="hero-lead">${t("Sabit getiri, kur ve çoklu varlık portföy yöneticileri için 11 kurumsal karar masası: serbest 4'lü getiri eğrisi & vade primi, OLS CDS + CDS-ima edilen not radarı, canlı FRED G4 bilançosu, Petrol & DXY şok matrisi, 2027–2036 10 yıllık ülke borç itfa duvarı (canlı 465 CUSIP ABD + HMB/AFT/MEF/MoF/STN), yabancı pozisyonlanma (WGBI/GBI-EM) ve 14 ülkeli EM Emsal Gözlemevi.", "Eleven institutional desks for Fixed Income, FX & Multi-Asset PMs: interactive 4-country yield curves & term premium, OLS CDS + CDS-implied rating radar, live FRED G4 balance sheet, Oil & DXY shock simulator, 2027–2036 10-year sovereign maturity wall (live 465-CUSIP USA + HMB/AFT/MEF/MoF/STN), foreign positioning (WGBI/GBI-EM), and 14-nation EM Peer Monitor.")}</p>
        <div class="meta-actions">
          <button class="pill-btn teal" id="btnDlPmCsv">↓ ${t("Portföy Masası Matrisi (CSV)", "Portfolio Desk Matrix (CSV)")}</button>
          <button type="button" class="pill-btn teal pdf-dl-btn" data-pdf-export>↓ ${t("PDF İndir", "Download PDF")}</button>
          <button type="button" class="pill-btn" data-pdf-print title="${t("Sonsuz yakınlaştırmalı vektörel PDF için tarayıcı yazdırma penceresinde 'PDF olarak kaydet' seçin", "Choose 'Save as PDF' in print dialog for infinite-zoom vector PDF")}">↓ ${t("Yazdır (Vektörel PDF)", "Print (Vector PDF)")}</button>
          <button class="pill-btn" id="btnCopyPmLink">${t("Linki kopyala", "Copy link")}</button>
        </div>
      </section>

      <!-- In-Page Jump Strip (11 Institutional Desks) -->
      <nav class="jump-strip" aria-label="${t("Portföy masası bölümleri", "Portfolio desk sections")}">
        <span class="context-label" style="margin-right:4px">${t("MASALAR:", "DESKS:")}</span>
        <a href="#pmScreener">${t("1. PM Karar", "1. Screener")}</a>
        <a href="#pmYieldCurve">${t("2. Eğri & Vade Primi", "2. Yield Curves")}</a>
        <a href="#pmCdsModel">${t("3. CDS OLS & Not Radarı", "3. CDS & Implied Rtg")}</a>
        <a href="#pmLiquidity">${t("4. G4 Likidite", "4. G4 Liquidity")}</a>
        <a href="#pmMacroShocks">${t("5. Petrol & DXY Şoku", "5. Oil & DXY Shocks")}</a>
        <a href="#pmExternal">${t("6. İkiz Açık & REER Z", "6. Twin & REER Z")}</a>
        <a href="#pmImpulse">${t("7. Mali Dürtü & İz", "7. Fiscal Impulse")}</a>
        <a href="#pmTotalDebt">${t("8. BIS Borç & Pozisyon", "8. BIS & Positioning")}</a>
        <a href="#pmMaturityWall">${t("9. 10Y İtfa Duvarı", "9. 10Y Maturity Wall")}</a>
        <a href="#pmEmPeers">${t("10. EM Emsal (14)", "10. EM Peers (14)")}</a>
        <a href="#pmRegime">${t("11. Rejim & Seçim", "11. Regimes")}</a>
      </nav>

      <!-- 4 Executive PM KPIs -->
      <div class="grid-4">
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("En Yüksek PM Skoru", "Top PM Composite Score")} ${infoBadge("pm_score", true)}</span></div>
          <div class="lead-tile-val" style="color:var(--green)">${topPm[0].code} &amp; ${topPm[1].code} <span style="font-size:1rem">(${topPm[0].pm.pm_score})</span></div>
          <div class="lead-tile-foot">${t("4 sütunlu dengeli kurumsal skor · TUR:", "4-pillar balanced institutional score · TUR:")} <strong>${getCountry("TUR").pm.pm_score}/100</strong></div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("En Yüksek 10Y Reel (Uzun Vade)", "Highest 10Y Real (Long-Term)")} ${infoBadge("real_10y", true)}</span></div>
          <div class="lead-tile-val" style="color:var(--teal)">${topReal10[0].code} ${signedFmt(topReal10[0].pm.real_10y_lt, 1)}%</div>
          <div class="lead-tile-foot">${topReal10.slice(1).map((x) => `${x.code} ${signedFmt(x.pm.real_10y_lt, 1)}%`).join(" · ")} · ${t("ABD 10Y TIPS:", "US 10Y TIPS:")} ${signedFmt(getCountry("USA").pm.real_10y_lt, 2)}%</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("OLS CDS Modeli (n=25)", "OLS CDS Model (n=25)")} ${infoBadge("cds_fair_value", true)}</span></div>
          <div class="lead-tile-val" style="color:var(--teal)">R² = ${fmt(cdsM.r2, 3)}</div>
          <div class="lead-tile-foot">${t("En primli:", "Cheapest:")} <strong>${cheapTop[0].code} +${cheapTop[0].diff_bp}bp</strong> · ${cheapTop[1].code} +${cheapTop[1].diff_bp}bp · TUR ${getCountry("TUR").pm.cds_diff_bp}bp</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("2024-Q4 Toplam Borç (BIS)", "2024-Q4 Total Debt (BIS)")} ${infoBadge("total_econ_debt")}</span></div>
          <div class="lead-tile-val">%${fmt(byTotDebt[0].pm.total_econ_debt_gdp, 0)} <span style="font-size:.92rem;color:var(--green)">vs %${fmt(byTotDebt[byTotDebt.length - 1].pm.total_econ_debt_gdp, 1)}</span></div>
          <div class="lead-tile-foot">${byTotDebt[0].code} (${t("Zirve", "Peak")}) vs <strong>${byTotDebt[byTotDebt.length - 1].code}</strong> (${t("En Düşük", "Lowest")}) · ${t("Eş dönem", "Same-period")}</div>
        </div>
      </div>

      <!-- DESK 1: PM SCREENER & 4-PILLAR DECISION MATRIX -->
      <section class="card" id="pmScreener">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("1 · Portföy Yöneticisi Tarama & 4 Sütunlu Karar Matrisi", "1 · Portfolio Manager Screener & 4-Pillar Decision Matrix")} ${infoBadge("pm_score", true)}</h2>
            <p class="card-sub">${t("Ağırlıklar: %30 Mali Sağlık · %25 Dış Denge & CDS · %25 Parasal & Reel Getiri · %20 Büyüme & Özel Sektör Borç Alanı. Stratejiye göre filtreleyin veya sütunlara tıklayıp sıralayın.", "Weights: 30% Fiscal Health · 25% External & CDS · 25% Monetary & Real Yield · 20% Growth & Private Debt Room. Filter by PM strategy or click any header to sort.")}</p>
          </div>
          <div class="card-tools">
            <div class="segmented" id="pmFilterBar">
              ${[
                ["ALL", t(`Tümü (${filterCounts.ALL})`, `All (${filterCounts.ALL})`)],
                ["carry", t(`Cazip Reel Carry (${filterCounts.carry})`, `Real Carry (${filterCounts.carry})`)],
                ["duration", t(`Duration Fırsatı (${filterCounts.duration})`, `Duration (${filterCounts.duration})`)],
                ["defensive", t(`Defansif Bilanço (${filterCounts.defensive})`, `Defensive (${filterCounts.defensive})`)],
                ["watch", t(`İkiz Açık / İzleme (${filterCounts.watch})`, `Twin / Watchlist (${filterCounts.watch})`)]
              ].map(([k, lbl]) => `<button type="button" class="seg-btn ${state.pmFilter === k ? "active" : ""}" data-pf="${k}">${lbl}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="howto-bar">
          <span class="howto-tag">${t("Nasıl Okunur?", "How to Use")}</span>
          <span>${t("Ülke satırına tıklayarak o ülkenin Yatırım Komitesi (IC) 1 Sayfalık Karnesini açabilirsiniz. 10Y Reel sütunu uzun vadeli enflasyon beklentisiyle arındırılmıştır; 2024-Q4 eş dönem BIS toplam borç ve OLS CDS farkı aynı tabloda birleştirilmiştir.", "Click any country row to open its 1-Page IC Brief. 10Y Real uses long-term inflation expectations; same-period 2024-Q4 BIS leverage and OLS CDS valuation gap are unified side-by-side.")}</span>
        </div>
        <div class="table-wrap" id="pmScreenerWrap"></div>
      </section>

      <!-- DESK 2: GLOBAL YIELD CURVE & HISTORICAL BOND VALUATION -->
      <section class="card" id="pmYieldCurve">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("2 · Küresel Tahvil Eğrisi & 10Y Tarihsel Değerleme Ekranı (Eff → 30Y)", "2 · Global Yield Curve & 10Y Historical Bond Valuation Desk (Eff → 30Y)")} ${infoBadge("yield_curve", true)} ${infoBadge("curve_pricing", true)}</h2>
            <p class="card-sub">${t(`ABD FRED kapanışı, ${fmtCalDate(DATA.meta.api_watermarks.usa_yields)} (EFFR %${fmt(usaL.effective_rate, 2)} · 2Y %${fmt(usaL.y2, 2)} · 10Y %${fmt(usaL.y10, 2)} · 30Y %${fmt(usaL.y30, 2)} · 10Y başa baş %${fmt(usaL.lt_cpi_exp, 2)}) dahil tüm G20 getiri eğrileri, 10Y Z-skoru ve 4 ayrı reel faiz sütunu. Diğer ülkelerin kaynağı ve tarihi Yöntem sayfasındaki ülke tablosundadır.`, `Full G20 yield curves with US FRED closes of ${fmtCalDate(DATA.meta.api_watermarks.usa_yields)} (EFFR ${fmt(usaL.effective_rate, 2)}%, 2Y ${fmt(usaL.y2, 2)}%, 10Y ${fmt(usaL.y10, 2)}%, 30Y ${fmt(usaL.y30, 2)}%, T10YIE ${fmt(usaL.lt_cpi_exp, 2)}%), 10Y historical Z-scores & 4 distinct real-yield columns. Source and date for every other country are in the country table on the Methodology page.`)}</p>
          </div>
          <div class="card-tools">
            <button class="pill-btn" data-act="png" id="btnPngCurve">↓ ${t("Eğri PNG", "Curve PNG")}</button>
          </div>
        </div>
        <div class="curve-sel-row">
          <div class="segmented" id="curvePresetBar">
            ${Object.entries(curvePresets).map(([k, p]) => `<button type="button" class="seg-btn ${state.curvePreset === k ? "active" : ""}" data-cp="${k}">${p.label}</button>`).join("")}
          </div>
          <span style="font-size:.73rem;color:var(--muted);font-weight:700">${t("Serbest 4 Ülke Seç:", "Custom 4-Country Picker:")}</span>
          ${[0, 1, 2, 3].map((idx) => {
            const cols = ["#c8102e", "#0b5d63", "#1d4ed8", "#d97706"];
            return `<select class="ui-select pm-curve-sel" data-cslot="${idx}" style="border-left:4px solid ${cols[idx]}">${DATA.countries.map((x) => `<option value="${x.code}" ${state.curveCodes[idx] === x.code ? "selected" : ""}>${x.code} — ${x.name[state.lang]}</option>`).join("")}</select>`;
          }).join("")}
        </div>
        <div class="grid-2" style="margin-bottom:14px">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <strong style="font-size:.85rem">${t("Seçili 4 Ülke Getiri Eğrisi & Vade Primi (Efektif → 2Y → 5Y → 10Y → 30Y)", "Selected 4-Country Yield Curve & Term Premium (Eff → 2Y → 5Y → 10Y → 30Y)")}</strong>
            </div>
            <div class="svg-host" id="pmCurveHost"></div>
            <div class="curve-meta-strip" id="pmCurveMeta"></div>
          </div>
          <div id="pmPricingCard">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <strong style="font-size:.85rem">${t("Piyasa Merkez Bankası Fiyatlaması: (2Y − Efektif Fonlama, bp)", "Market Central Bank Pricing: (2Y − Effective Funding, bps)")}</strong>
              <button class="pill-btn" data-act="png" style="padding:3px 8px;font-size:.71rem">PNG</button>
            </div>
            <div class="svg-host" id="pmPricingHost"></div>
          </div>
        </div>
        <div class="howto-bar" style="margin-bottom:8px">
          <span class="howto-tag">${t("4 Reel Faiz Ayrımı", "4 Real-Rate Pillars")}</span>
          <span>${t("Ex-Ante 2Y (12A Beklenti) · 10Y Reel Uzun Vade (Başa Baş / OVP Uzun Vade Beklentisi) · 10Y Reel Ex-Post (Gerçekleşen TÜFE) ayrı sütunlarda sunulur; 10Y Z-Skoru (FRED 10 yıllık pencere) yüksek değerlerde tahvilin tarihsel olarak ucuz (yüksek faizli) olduğunu gösterir.", "2Y Ex-Ante (12M Exp.), 10Y Long-Term Real (Breakeven / LT Exp.), and 10Y Ex-Post (Trailing CPI) are cleanly separated; a high 10Y Z-Score signals historically cheap/high yields.")}</span>
        </div>
        <div class="table-wrap compact-table" id="pmRatesTableWrap"></div>
      </section>

      <!-- DESK 3: SOVEREIGN CDS FAIR VALUE MODEL (25-COUNTRY CROSS-SECTIONAL OLS) -->
      <section class="card" id="pmCdsModel">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("3 · Ülke CDS Adil Değer Modeli (25 Egemen Ülke Yatay Kesit OLS Regresyonu)", "3 · Sovereign CDS Fair Value Model (25-Sovereign Cross-Sectional OLS)")} ${infoBadge("cds_fair_value", true)}</h2>
            <p class="card-sub">${t("19 aktif G20 (Rusya hariç) + 6 EM emsal ülke (POL, HUN, COL, CHL, PHL, EGY) üzerinde makro temellere göre adil 5Y CDS tahmini", "Log-linear fair 5Y CDS pricing across 19 active G20 (excl. RUS) + 6 EM peers (POL, HUN, COL, CHL, PHL, EGY) from live macro fundamentals")}</p>
          </div>
          <div class="card-tools">
            <button class="pill-btn" data-act="png" id="btnPngCdsFv">↓ PNG</button>
          </div>
        </div>
        <div class="model-stats-strip">
          <span class="model-stat-chip hi">n = ${cdsM.n} ${t("Ülke", "Sovereigns")}</span>
          <span class="model-stat-chip hi">R² = ${fmt(cdsM.r2, 3)}</span>
          <span class="model-stat-chip">Adj R² = ${fmt(cdsM.adj_r2, 3)}</span>
          <span class="model-formula">${t(cdsM.formula_tr, cdsM.formula_en)}</span>
          <span class="model-stat-chip">β(Borç) ${signedFmt(cdsM.betas.debt_100, 2)}</span>
          <span class="model-stat-chip">β(Cari) ${signedFmt(cdsM.betas.ca_10, 2)}</span>
          <span class="model-stat-chip">β(TÜFE) ${signedFmt(cdsM.betas.ln_cpi, 2)}</span>
          <span class="model-stat-chip">β(Döviz) ${signedFmt(cdsM.betas.fx_debt_100, 2)}</span>
          <span class="model-stat-chip">β(RezPara) ${signedFmt(cdsM.betas.reserve_ccy, 2)}</span>
        </div>
        <div class="grid-2" style="margin-bottom:0">
          <div>
            <div style="font-size:.84rem;font-weight:700;margin-bottom:6px">${t("Piyasa CDS − Model Adil CDS Farkı (bp · Yeşil = Primli/Ucuz · Kırmızı = Sıkı/Pahalı)", "Market CDS minus Model Fair CDS (bps · Teal = Wide/Cheap · Red = Tight/Rich)")}</div>
            <div class="svg-host" id="pmCdsFvHost"></div>
          </div>
          <div>
            <div class="table-wrap compact-table" id="pmCdsFvTableWrap" style="max-height:700px;overflow:auto"></div>
          </div>
        </div>

        <!-- 3B: CDS-IMPLIED RATING VS OFFICIAL RATING RELATIVE-VALUE RADAR -->
        <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border)" id="pmCdsImpliedSub">
          <div class="card-head" style="margin-bottom:10px">
            <div>
              <h3 class="card-title" style="font-size:1.02rem">${t("3B · CDS-İma Edilen Kredi Notu vs Resmî Not (Göreli Değer / Ucuz–Pahalı Radarı)", "3B · CDS-Implied Rating vs Official Rating (Relative Value Notch Radar)")} ${infoBadge("cds_implied", true)}</h3>
              <p class="card-sub">${t(cdsImp.scale_note_tr, cdsImp.scale_note_en)}</p>
            </div>
            <div class="card-tools"><button class="pill-btn" id="btnPngCdsImp">↓ PNG</button></div>
          </div>
          <div class="grid-2" style="margin-bottom:0">
            <div><div class="svg-host" id="pmCdsImpHost"></div></div>
            <div><div class="table-wrap compact-table" id="pmCdsImpTableWrap" style="max-height:690px;overflow:auto"></div></div>
          </div>
        </div>
      </section>

      <!-- DESK 4: GLOBAL LIQUIDITY & G4 CENTRAL BANK BALANCE SHEETS (LIVE FRED) -->
      <section class="card" id="pmLiquidity">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("4 · Küresel Likidite & G4 Merkez Bankası Bilançosu (Fed + ECB + BoJ + PBoC)", "4 · Global Liquidity & G4 Central Bank Balance Sheets (Fed + ECB + BoJ + PBoC)")} ${infoBadge("g4_liquidity")}</h2>
            <p class="card-sub">${t(g4.as_of_tr, g4.as_of_en)} · ${t(g4.regime_tr, g4.regime_en)}</p>
          </div>
          <div class="card-tools"><button class="pill-btn" id="btnPngG4">↓ PNG</button></div>
        </div>
        <div class="grid-4" style="margin-bottom:14px">
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("G4 Toplam Bilanço", "G4 Combined Assets")}</span></div><div class="lead-tile-val">$${fmt(g4.latest.total, 2)} ${t("tr", "T")}</div><div class="lead-tile-foot">${t("Zirve (2021-Q4):", "Peak (2021-Q4):")} $${fmt(g4.peak.total, 2)}T (${signedFmt(g4.vs_peak_pct, 1)}%)</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Yıllık Likidite İvmesi (YoY)", "YoY Liquidity Impulse")}</span></div><div class="lead-tile-val" style="color:${g4.latest.yoy_pct < 0 ? "var(--amber)" : "var(--green)"}">${signedFmt(g4.latest.yoy_pct, 1)}%</div><div class="lead-tile-foot">${signedFmt(g4.latest.yoy_usd_t, 2)}T · ${t("ECB QT vs PBoC Genişleme", "ECB QT vs PBoC Expansion")}</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>Fed &amp; ECB (USD)</span></div><div class="lead-tile-val" style="font-size:1.3rem">$${fmt(g4.latest.fed, 2)}T · $${fmt(g4.latest.ecb, 2)}T</div><div class="lead-tile-foot">YoY: Fed ${signedFmt(g4.yoy_by_cb.fed, 2)}T · ECB <strong style="color:var(--red)">${signedFmt(g4.yoy_by_cb.ecb, 2)}T</strong></div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>BoJ &amp; PBoC (USD)</span></div><div class="lead-tile-val" style="font-size:1.3rem">$${fmt(g4.latest.boj, 2)}T · $${fmt(g4.latest.pboc, 2)}T</div><div class="lead-tile-foot">YoY: BoJ ${signedFmt(g4.yoy_by_cb.boj, 2)}T · PBoC <strong style="color:var(--green)">${signedFmt(g4.yoy_by_cb.pboc, 2)}T</strong></div></div>
        </div>
        <div class="chart-legend-bar" style="margin-bottom:8px">
          <span class="lg-item"><span class="lg-dot" style="background:#1d4ed8"></span> Fed (WALCL)</span>
          <span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ECB (USD)</span>
          <span class="lg-item"><span class="lg-dot" style="background:#d97706"></span> BoJ (USD)</span>
          <span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> PBoC (USD)</span>
        </div>
        <div class="grid-2" style="margin-bottom:0">
          <div><div class="svg-host" id="pmG4Host"></div></div>
          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:12px">
            <div class="editorial-note" style="margin:0">
              <strong>${t("Küresel Akım & EM Tahvil Rüzgâr Sinyali:", "Global Flow & EM Bond Wind Signal:")}</strong><br>
              ${t(g4.em_signal_tr, g4.em_signal_en)}
            </div>
            <div class="table-wrap compact-table" id="pmG4TableWrap"></div>
          </div>
        </div>
      </section>

      <!-- DESK 5: OIL ($60 / $85 / $110) & USD (DXY ±10%) MACRO SHOCK MATRIX -->
      <section class="card" id="pmMacroShocks">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("5 · Petrol ($60 / $85 / $110) & Dolar (DXY ±%10) Şoku Etki Matrisi", "5 · Oil ($60 / $85 / $110) & USD (DXY ±10%) Macro Shock Impact Matrix")} ${infoBadge("macro_shocks", true)}</h2>
            <p class="card-sub">${t(`FRED Brent kapanışı $${fmt(g4.brent_live, 1)}/varil${brentDate} baz alınarak WB/IEA net enerji ticaret dengesi, enflasyon geçişkenliği ve döviz borç yapısıyla canlı senaryo simülasyonu`, `Live scenario simulation anchored on FRED Brent $${fmt(g4.brent_live, 1)}/bbl${brentDate} via WB/IEA net energy trade balance, CPI pass-through & FX debt share`)}</p>
          </div>
          <div class="card-tools"><button class="pill-btn" id="btnPngShocks">↓ PNG</button></div>
        </div>
        <div class="shock-toolbar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <strong style="font-size:.76rem">${t("Brent Petrol Senaryosu:", "Brent Oil Scenario:")}</strong>
            <div class="segmented" id="shockOilBar">
              ${[...new Set([60, 85, oilNow, 110, 125])].sort((a, b) => a - b).map((v) => [v, v === oilNow ? `$${v} (${t("Son Kapanış", "Last Close")})` : `$${v} (${v > oilNow ? "+" : "−"}$${Math.abs(v - oilNow)})`]).map(([v, lbl]) => `<button type="button" class="seg-btn ${state.shockOil === v ? "active" : ""}" data-oil="${v}">${lbl}</button>`).join("")}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <strong style="font-size:.76rem">${t("Dolar Endeksi (DXY):", "US Dollar (DXY):")}</strong>
            <div class="segmented" id="shockDxyBar">
              ${[[-10, "DXY −%10"], [0, t("Baz (%0)", "Base (0%)")], [10, "DXY +%10"]].map(([v, lbl]) => `<button type="button" class="seg-btn ${state.shockDxy === v ? "active" : ""}" data-dxy="${v}">${lbl}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="grid-2" style="margin-bottom:0">
          <div>
            <div style="font-size:.84rem;font-weight:700;margin-bottom:6px" id="shockChartTitle"></div>
            <div class="svg-host" id="pmShocksHost"></div>
          </div>
          <div><div class="table-wrap compact-table" id="pmShocksTableWrap" style="max-height:575px;overflow:auto"></div></div>
        </div>
      </section>

      <!-- DESK 4: EXTERNAL BALANCE, TWIN DEFICIT & BIS REER 10Y Z-SCORE FX CARRY -->
      <section class="card" id="pmExternal">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("6 · Dış Denge, İkiz Açık & BIS REER 10Y Z-Skor Kur Carry Matrisi", "6 · External Buffers, Twin Deficits & BIS REER 10Y Z-Score FX Carry Matrix")} ${infoBadge("twin_deficit", true)} ${infoBadge("reer_carry", true)}</h2>
            <p class="card-sub">${t("100 baz yılı yanılgısı kaldırıldı: Her para birimi kendi 10 yıllık BIS Geniş REER ortalamasından sapmasına (Z-Skoru) ve 5 yıllık medyanına göre değerlendirilir", "Base-year 100 fallacy removed: every currency is valued by its 10-year BIS Broad REER Z-Score (FRED Oct 2026) and 5-year median deviation")}</p>
          </div>
        </div>
        <div class="grid-2">
          <div id="pmTwinCard">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <strong style="font-size:.86rem">${t("İkiz Denge: Bütçe Dengesi + Cari Denge (% GSYH)", "Twin Balance: Fiscal + Current Account (% GDP)")}</strong>
              <button class="pill-btn" data-act="png" style="padding:3px 8px;font-size:.71rem">PNG</button>
            </div>
            <div class="svg-host" id="pmTwinHost"></div>
          </div>
          <div id="pmFxCard">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
              <strong style="font-size:.86rem">${t("BIS REER 10Y Z-Skoru × Reel Fonlama Faizi", "BIS REER 10Y Z-Score × Real Funding Rate")} ${infoBadge("real_rate_exante", true)}</strong>
              <div style="display:flex;align-items:center;gap:6px">
                <div class="segmented" id="pmFxRateSeg">
                  <button type="button" class="seg-btn ${state.realRateMode === "exante" ? "active" : ""}" data-rrm="exante" style="padding:3px 7px;font-size:.7rem">${t("Ex-Ante (12A)", "Ex-Ante (12M)")}</button>
                  <button type="button" class="seg-btn ${state.realRateMode === "expost" ? "active" : ""}" data-rrm="expost" style="padding:3px 7px;font-size:.7rem">${t("Ex-Post (Gerç.)", "Ex-Post (Real.)")}</button>
                </div>
                <button class="pill-btn" data-act="png" style="padding:3px 8px;font-size:.71rem">PNG</button>
              </div>
            </div>
            <div class="svg-host" id="pmFxHost"></div>
            <div class="chart-footnote" id="pmFxFoot"><span>${t(`Sol-üst (REER Z < 0 & Yüksek Reel Faiz): Tarihsel Ucuz Kur + Güçlü Carry — Endonezya (Z ${signedFmt(getCountry("IDN").latest.reer_z10, 2)} · +${fmt(realRateExAnte(getCountry("IDN")), 1)}%) öne çıkar. Türkiye (BIS REER ${fmt(getCountry("TUR").latest.reer, 1)} · Z ${signedFmt(getCountry("TUR").latest.reer_z10, 2)} · +${fmt(realRateExAnte(getCountry("TUR")), 1)}%) ve Brezilya (Z ${signedFmt(getCountry("BRA").latest.reer_z10, 2)} · +${fmt(realRateExAnte(getCountry("BRA")), 1)}%) sağ-üst kadranda (Yüksek Carry · Tarihsel Değerli Kur) konumlanır.`, `Top-left (REER Z < 0 & High Real Rate): Historically Cheap FX + Carry — Indonesia (Z ${signedFmt(getCountry("IDN").latest.reer_z10, 2)}, +${fmt(realRateExAnte(getCountry("IDN")), 1)}%) stands out. Türkiye (BIS REER ${fmt(getCountry("TUR").latest.reer, 1)}, Z ${signedFmt(getCountry("TUR").latest.reer_z10, 2)}, +${fmt(realRateExAnte(getCountry("TUR")), 1)}%) & Brazil (Z ${signedFmt(getCountry("BRA").latest.reer_z10, 2)}, +${fmt(realRateExAnte(getCountry("BRA")), 1)}%) sit Top-Right (High Carry · Above-Mean Real FX).`)}</span></div>
          </div>
        </div>
        <div class="table-wrap compact-table" id="pmExternalTableWrap" style="margin-top:14px"></div>
      </section>

      <!-- DESK 5: FISCAL IMPULSE, 4-QUADRANT POLICY MIX TRAILS & IMF REVISIONS -->
      <section class="card" id="pmImpulse">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("7 · Mali Dürtü (Fiscal Impulse), 12A İzli Maliye–Para Matrisi & IMF Revizyonları", "7 · Fiscal Impulse, 12M-Trail Fiscal–Monetary Matrix & IMF WEO Revisions")} ${infoBadge("fiscal_impulse", true)} ${infoBadge("imf_revisions")}</h2>
            <p class="card-sub">${t("İçi boş nokta = 2025 politika bileşimi → Ok ucu = 2026 politika bileşimi. Mali Dürtü = CAPB(t−1) − CAPB(t) (Pozitif = genişletici maliye, Negatif = sıkılaştırıcı maliye).", "Hollow circle = 2025 policy mix → Arrowhead = 2026 policy mix. Fiscal Impulse = CAPB(t−1) − CAPB(t) (Positive = fiscal expansion, Negative = tightening).")}</p>
          </div>
          <div class="card-tools"><button class="pill-btn" data-act="png" id="btnPngImpulse">↓ PNG</button></div>
        </div>
        <div class="grid-2" style="margin-bottom:0">
          <div><div class="svg-host" id="pmImpulseHost"></div></div>
          <div><div class="table-wrap compact-table" id="pmImpulseTableWrap" style="max-height:465px;overflow:auto"></div></div>
        </div>
      </section>

      <!-- DESK 6: SAME-PERIOD 2024-Q4 TOTAL ECONOMY LEVERAGE & SOVEREIGN INVESTOR BASE -->
      <section class="card" id="pmTotalDebt">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("8 · 2024-Q4 Eş Dönem Toplam Borçluluk (BIS) & Yabancı Pozisyonlanma", "8 · Same-Period 2024-Q4 Total Economy Leverage (BIS) & Foreign Positioning")} ${infoBadge("total_econ_debt")} ${infoBadge("investor_base")}</h2>
            <p class="card-sub">${t("Dönem uyuşmazlığı giderildi: Tüm bileşenler 2024-Q4 eş dönemidir (IMF 2024 Kamu Borcu + BIS WS_TC 2024-Q4 Hanehalkı & Şirket Kredileri) + kamu borcunun kimde olduğu", "Zero period mismatch: all 3 layers aligned to 2024-Q4 (IMF 2024 Public Debt + BIS WS_TC 2024-Q4 Household & Corporate Credit) plus sovereign debt ownership breakdown")}</p>
          </div>
          <div class="card-tools"><button class="pill-btn" data-act="png">↓ PNG</button></div>
        </div>
        <div class="chart-legend-bar" style="margin-bottom:10px">
          <span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> ${t("Kamu (IMF 2024)", "Public (IMF 2024)")}</span>
          <span class="lg-item"><span class="lg-dot" style="background:#1d4ed8"></span> ${t("Hanehalkı (BIS 2024-Q4)", "Household (BIS 2024-Q4)")}</span>
          <span class="lg-item"><span class="lg-dot" style="background:#d97706"></span> ${t("Şirket (BIS 2024-Q4)", "Corp. (BIS 2024-Q4)")}</span>
          <span style="color:var(--border-strong)">|</span>
          <span class="lg-item"><span class="lg-dot" style="background:#64748b"></span> ${t("Sahiplik: MB", "Holders: CB")}</span>
          <span class="lg-item"><span class="lg-dot" style="background:#1d4ed8"></span> ${t("Yerli Bnk", "Dom Bnk")}</span>
          <span class="lg-item"><span class="lg-dot" style="background:#0f766e"></span> ${t("Yerli Kur.", "Dom NB")}</span>
          <span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> ${t("Yabancı", "Foreign")}</span>
        </div>
        <div class="editorial-note" style="margin-bottom:14px">
          <strong>${t("Portföy İçgörüsü (2024-Q4 Eş Dönem + Yatırımcı Tabanı):", "PM Balance-Sheet Insight (2024-Q4 Same-Period + Ownership):")}</strong>
          ${(() => {
            const jpn = getCountry("JPN"), kor = getCountry("KOR"), aus = getCountry("AUS"), turC = getCountry("TUR");
            return t(
              `Japonya (%${fmt(jpn.pm.total_econ_debt_gdp, 1)} toplam borç) yüksek kamu borcunu %${100 - jpn.pm.investor_base.foreign} yerli yatırımcı ve BoJ tabanıyla taşırken; Güney Kore (%${fmt(kor.pm.total_econ_debt_gdp, 1)}) ve Avustralya (%${fmt(aus.pm.total_econ_debt_gdp, 1)}) ağır özel sektör kaldıracına sahiptir. Türkiye (%${fmt(turC.pm.pub_debt_2024, 1)} kamu + %${fmt(turC.pm.hh_debt_gdp, 1)} hanehalkı + %${fmt(turC.pm.corp_debt_gdp, 1)} şirket = %${fmt(turC.pm.total_econ_debt_gdp, 1)}) G20’nin en düşük toplam borçlu ekonomisidir (kamu borcu %${turC.pm.investor_base.dom_bank} yerli banka · %${turC.pm.investor_base.foreign} yabancı).`,
              `Japan (${fmt(jpn.pm.total_econ_debt_gdp, 1)}% total) anchors its public debt with ${100 - jpn.pm.investor_base.foreign}% domestic/BoJ ownership; Korea (${fmt(kor.pm.total_econ_debt_gdp, 1)}%) & Australia (${fmt(aus.pm.total_econ_debt_gdp, 1)}%) carry heavy private leverage. Türkiye (${fmt(turC.pm.pub_debt_2024, 1)}% public + ${fmt(turC.pm.hh_debt_gdp, 1)}% HH + ${fmt(turC.pm.corp_debt_gdp, 1)}% corp = ${fmt(turC.pm.total_econ_debt_gdp, 1)}%) has the cleanest total balance sheet in the G20 (${turC.pm.investor_base.dom_bank}% local banks · ${turC.pm.investor_base.foreign}% foreign).`
            );
          })()}
        </div>
        <div class="grid-2" style="margin-bottom:0">
          <div><div class="svg-host" id="pmStackedHost"></div></div>
          <div><div class="table-wrap compact-table" id="pmTotalDebtWrap" style="max-height:575px;overflow:auto"></div></div>
        </div>

        <!-- B5: FOREIGN BOND POSITIONING & GLOBAL BOND INDEX FLOWS (WGBI / GBI-EM / EMBI) -->
        <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border)" id="pmPositioning">
          <div class="card-head" style="margin-bottom:10px">
            <div>
              <h3 class="card-title" style="font-size:1.02rem">${t("Yabancı Tahvil Pozisyonlanması (Güncel vs 10Y Medyan) & Küresel Endeks Akımları (WGBI / GBI-EM)", "Foreign Bond Positioning (Current vs 10Y Median) & Global Index Flows (WGBI / GBI-EM)")} ${infoBadge("foreign_positioning")}</h3>
              <p class="card-sub">${t("Yeşil (Negatif fark) = Yabancı payı 10 yıllık medyanın altında (giriş potansiyeli / düşük stop-out riski) · Kırmızı (Pozitif) = Kalabalık yabancı pozisyonu (yüksek beta)", "Teal (Negative diff) = Underowned vs 10Y median (inflow upside / low stop-out risk) · Crimson (Positive) = Crowded foreign ownership (high sell-off beta)")}</p>
            </div>
            <div class="card-tools"><button class="pill-btn" id="btnPngPos">↓ PNG</button></div>
          </div>
          <div class="grid-2" style="margin-bottom:0">
            <div><div class="svg-host" id="pmPosHost"></div></div>
            <div><div class="table-wrap compact-table" id="pmPosTableWrap" style="max-height:575px;overflow:auto"></div></div>
          </div>
        </div>
      </section>

      <!-- DESK 9 (v8 LAYER A): 10-YEAR SOVEREIGN DEBT MATURITY WALL (2027–2036) -->
      <section class="card" id="pmMaturityWall">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("9 · 10 Yıllık Ülke Borç İtfa Duvarı Takvimi (2027–2036)", "9 · 10-Year Sovereign Debt Maturity Wall Schedule (2027–2036)")} ${infoBadge("maturity_wall_10y", true)}</h2>
            <p class="card-sub">${t("Anapara itfaları (yurtiçi + döviz), faiz ödemeleri, bütçe açığından doğan net tahvil arzı ve brüt yeni borçlanma ihtiyacı — ABD (canlı 465 CUSIP), Türkiye (HMB), Fransa (AFT), İtalya (MEF), Japonya (MoF), Brezilya (STN) resmî takvimleriyle", "Annual principal redemptions (local + FX), interest bills, net bond supply from deficits, and gross borrowing needs — anchored to official Treasury schedules for USA (live 465 CUSIPs), Türkiye, France, Italy, Japan & Brazil")}</p>
          </div>
          <div class="card-tools">
            <button class="pill-btn" id="btnPngWall">↓ PNG</button>
            <button class="pill-btn" id="btnCsvWall">↓ CSV</button>
          </div>
        </div>
        <div class="shock-toolbar" style="margin-bottom:12px">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="context-label">${t("ODAK ÜLKELER (RESMÎ TAKVİM):", "FOCUS TREASURIES (OFFICIAL):")}</span>
            <div class="segmented" id="wallFocusBar">
              ${["TUR", "USA", "JPN", "FRA", "ITA", "BRA"].map((code) => `<button type="button" class="seg-btn ${state.wallCountry === code ? "active" : ""}" data-wc="${code}">${flag(code, 14)} ${code}</button>`).join("")}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <span class="context-label">${t("TÜM G20:", "ALL G20:")}</span>
            <select id="wallCountrySel" class="ui-select" aria-label="${t("Ülke seç", "Select country")}" style="padding:5px 9px;font-size:.77rem">
              ${DATA.countries.map((c) => `<option value="${c.code}" ${c.code === state.wallCountry ? "selected" : ""}>${c.code} — ${c.name[state.lang]}${c.maturity_wall.source_type === "official_schedule" ? " ★" : ""}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="pm-dossier-grid" id="pmWallKpis" style="margin-bottom:14px"></div>
        <div class="grid-2" style="margin-bottom:0">
          <div>
            <div class="chart-legend-bar" style="margin-bottom:8px">
              <span class="lg-item"><span class="lg-dot" style="background:#1d4ed8"></span> ${t("Yurtiçi Anapara", "Local Principal")}</span>
              <span class="lg-item"><span class="lg-dot" style="background:#d97706"></span> ${t("Döviz Anapara", "FX Principal")}</span>
              <span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> ${t("Faiz Ödemesi", "Interest Bill")}</span>
              <span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ${t("Brüt Yeni Borçlanma (Kesikli)", "Gross Borrowing (Dashed)")}</span>
            </div>
            <div class="svg-host" id="pmWallChartHost"></div>
            <div class="editorial-note" id="pmWallNote" style="margin-top:10px;font-size:.78rem"></div>
          </div>
          <div>
            <div class="howto-bar" style="margin-bottom:8px"><span class="howto-tag">${t("Tıkla → Grafiği Yükle", "Click Row → Load Wall")}</span><span>${t("20 G20 ekonomisinin 2027 itfa duvarı, 3Y yenileme oranı, net tahvil arzı ve döviz itfa payı (★ Resmî Hazine Takvimi).", "Compare 2027 maturity walls, 3Y rollover shares, net bond supply & FX share across all 20 economies (★ Official Schedule).")}</span></div>
            <div class="table-wrap compact-table" id="pmWallTableWrap" style="max-height:420px;overflow:auto"></div>
          </div>
        </div>
      </section>

      <!-- DESK 10: EM PEER MONITOR (14 EMERGING ECONOMIES — TÜRKIYE'S REAL PEERS) -->
      <section class="card" id="pmEmPeers">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("10 · EM Emsal Ülkeler Gözlemevi (Türkiye + 13 Yatırım Yapılabilir Gelişmekte Olan Ülke)", "10 · EM Peer Monitor (Türkiye + 13 Investable Emerging Market Peers)")} ${infoBadge("em_peers")}</h2>
            <p class="card-sub">${t("G20 sınırlarının ötesinde Polonya, Macaristan, Romanya, Kolombiya, Şili, Filipinler ve Mısır ile doğrudan CDS, Ex-Ante reel faiz, REER Z-skoru ve ikiz açık kıyaslaması", "Benchmark Türkiye beyond G20 against Poland, Hungary, Romania, Colombia, Chile, Philippines & Egypt across CDS, Ex-Ante real rates, REER Z-scores & twin balances")}</p>
          </div>
          <div class="card-tools">
            <div class="segmented" id="emPeerFilterBar">
              ${[
                ["ALL", t("Tümü (14)", "All (14)")],
                ["ceemea", t("Avrupa EM / CEEMEA", "CEEMEA")],
                ["carry", t("Yüksek Carry", "High Carry")],
                ["credit", t("Benzer Kredi Riski", "Similar Credit")],
                ["energy_imp", t("Enerji İthalatçısı", "Energy Imp.")],
                ["fragile", t("Kırılgan Dış Fin.", "Fragile Ext.")]
              ].map(([k, lbl]) => `<button type="button" class="seg-btn ${state.emPeerGroup === k ? "active" : ""}" data-emg="${k}">${lbl}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="table-wrap compact-table" id="pmEmPeersWrap"></div>
      </section>

      <!-- DESK 11: MACRO REGIME & ASSET ALLOCATION COMPASS -->
      <section class="card" id="pmRegime">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("11 · Makro Rejim & Varlık Sınıfı Pusulası (4 Rejim)", "11 · Macro Regime & Asset Class Allocation Compass (4 Regimes)")} ${infoBadge("macro_regime", true)}</h2>
            <p class="card-sub">${t("Yatay eksen: OECD CLI Büyüme Seviyesi (100 = Trend) · Dikey eksen: TÜFE − Merkez Bankası Hedefi (puan farkı; uç değerler üst sınırda ↑ ile işaretlenir)", "X-axis: OECD CLI Growth Level (100 = Trend) · Y-axis: CPI minus Central Bank Target (pp; extreme outliers pinned at top edge with ↑)")}</p>
          </div>
          <div class="card-tools"><button class="pill-btn" data-act="png">↓ PNG</button></div>
        </div>
        <div class="svg-host" id="pmRegimeHost"></div>
        <div class="grid-4" style="margin-top:14px;margin-bottom:0">
          ${[
            { k: "goldilocks", cls: "rg-goldilocks", pill: "st-exp", title: t("Goldilocks (Dengeli Genişleme)", "Goldilocks"), bias: t("Öne Çıkan: Hisse & Kurumsal Kredi", "Bias: Equities & Corp. Credit"), rule: t("CLI ≥ 100 · TÜFE−Hedef ≤ +1,2p", "CLI ≥ 100 · CPI−Target ≤ +1.2pp") },
            { k: "reflation", cls: "rg-reflation", pill: "st-slo", title: t("Reflasyon / Isınma", "Reflation"), bias: t("Öne Çıkan: Kısa Vade, Emtia & Carry", "Bias: Short Duration & Commodities"), rule: t("CLI ≥ 100 · TÜFE−Hedef > +1,2p", "CLI ≥ 100 · CPI−Target > +1.2pp") },
            { k: "disinfl_slowdown", cls: "rg-disinfl", pill: "st-rec", title: t("Dezenflasyonist Yavaşlama", "Disinfl. Slowdown"), bias: t("Öne Çıkan: Uzun Vade Tahvil (Duration)", "Bias: Long-Duration Bonds"), rule: t("CLI < 100 · TÜFE−Hedef ≤ +1,2p", "CLI < 100 · CPI−Target ≤ +1.2pp") },
            { k: "stagflation", cls: "rg-stagfl", pill: "st-con", title: t("Stagflasyon / Sıkılaşma", "Stagflation Pressure"), bias: t("Öne Çıkan: Defansif, Nakit & Yüksek Carry", "Bias: Defensive, Cash & High Carry"), rule: t("CLI < 100 · TÜFE−Hedef > +1,2p", "CLI < 100 · CPI−Target > +1.2pp") }
          ].map((rg) => `
            <div class="regime-card ${rg.cls}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><span class="status-pill ${rg.pill}">${rg.title}</span><strong class="num">${regimeGroups[rg.k].length}</strong></div>
              <div class="regime-bias">${rg.bias}</div>
              <div style="font-size:.72rem;color:var(--muted)">${rg.rule}</div>
              <div style="display:flex;flex-wrap:wrap;gap:5px">${regimeGroups[rg.k].map((c) => `<button type="button" class="quick-chip" data-jump="${c.code}">${flag(c.code, 14)} ${c.code}</button>`).join("")}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- DESK 8B: POLITICAL CYCLE, 2026-2028 ELECTIONS & FISCAL CREDIBILITY -->
      <section class="card" id="pmPolitics">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Siyasi Döngü, 2026–2028 Seçim Takvimi & Mali Kredibilite", "Political Cycle, 2026–2028 Elections & Fiscal Credibility")} ${infoBadge("fiscal_credibility", true)}</h2>
            <p class="card-sub">${t("2025/2026 bütçe sapmalarından türetilen mali kredibilite skoru ve önümüzdeki kritik ulusal seçimler / bütçe risk takvimi", "Fiscal credibility score derived from 2025/2026 budget discipline alongside upcoming national elections and policy catalysts")}</p>
          </div>
        </div>
        <div class="table-wrap" id="pmPoliticsWrap"></div>
      </section>
    `;

    // Jump strip smooth scroll
    root.querySelectorAll(".jump-strip a").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }));

    // 1. Render PM Screener Table
    const renderPmScreenerTable = () => {
      const list = state.pmFilter === "ALL" ? DATA.countries : DATA.countries.filter((c) => c.pm.tags.includes(state.pmFilter));
      renderSortableTable(document.getElementById("pmScreenerWrap"), {
        tableId: "pm_screener",
        rows: list,
        rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
        onRowClick: (code) => navigate(`ulke/${code}`),
        cols: [
          { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 17)} ${c.name[state.lang]}</strong> <span style="color:var(--muted);font-size:.72rem">${c.code}</span>` },
          { key: "pm_score", label: t("PM Skor", "PM Score"), num: true, sortVal: (c) => c.pm.pm_score, render: (c) => pmScoreBadge(c) },
          { key: "fiscal_sub", label: t("Mali 30%", "Fisc 30%"), num: true, sortVal: (c) => c.pm.fiscal_sub, render: (c) => c.pm.fiscal_sub },
          { key: "external_sub", label: t("Dış 25%", "Ext 25%"), num: true, sortVal: (c) => c.pm.external_sub, render: (c) => c.pm.external_sub },
          { key: "monetary_sub", label: t("Para 25%", "Mon 25%"), num: true, sortVal: (c) => c.pm.monetary_sub, render: (c) => c.pm.monetary_sub },
          { key: "growth_sub", label: t("Büy/Öz 20%", "Gro 20%"), num: true, sortVal: (c) => c.pm.growth_priv_sub, render: (c) => c.pm.growth_priv_sub },
          { key: "cds", label: "5Y CDS (Model)", num: true, sortVal: (c) => c.pm.cds_5y_bp, cellClass: (c) => (c.pm.cds_5y_bp >= 140 ? "cell-neg" : c.pm.cds_5y_bp !== null && c.pm.cds_5y_bp <= 35 ? "cell-pos" : ""), render: (c) => (c.pm.cds_5y_bp !== null ? `<strong>${c.pm.cds_5y_bp}</strong> <span style="font-size:.69rem;color:${c.pm.cds_diff_bp >= 20 ? "var(--green)" : c.pm.cds_diff_bp <= -20 ? "var(--red)" : "var(--muted)"}">(${c.pm.cds_diff_bp >= 0 ? "+" : ""}${c.pm.cds_diff_bp})</span>` : `<span style="color:var(--red)">NR</span>`) },
          { key: "real10y", label: t("10Y Reel (UV)", "10Y Real (LT)"), num: true, sortVal: (c) => c.pm.real_10y_lt, cellClass: (c) => (c.pm.real_10y_lt >= 3 ? "cell-pos" : c.pm.real_10y_lt < 0.5 ? "cell-warn" : ""), render: (c) => `${signedFmt(c.pm.real_10y_lt, 1)}%` },
          { key: "reerz", label: "REER Z10", num: true, sortVal: (c) => c.latest.reer_z10, cellClass: (c) => (c.latest.reer_z10 <= -0.8 ? "cell-pos" : c.latest.reer_z10 >= 1.0 ? "cell-warn" : ""), render: (c) => `${signedFmt(c.latest.reer_z10, 2)}σ` },
          { key: "twin", label: t("İkiz Denge", "Twin Bal"), num: true, sortVal: (c) => c.pm.twin_bal_gdp, cellClass: (c) => (c.pm.twin_bal_gdp <= -6 ? "cell-neg" : c.pm.twin_bal_gdp >= 0 ? "cell-pos" : ""), render: (c) => `${signedFmt(c.pm.twin_bal_gdp, 1)}%` },
          { key: "regime", label: t("Makro Rejim", "Regime"), num: false, sortVal: (c) => c.pm.regime, render: (c) => regimePill(c.pm) },
          { key: "tags", label: t("Strateji", "Tags"), num: false, sortable: false, render: (c) => pmTagsHtml(c.pm.tags) }
        ]
      });
    };
    renderPmScreenerTable();
    document.querySelectorAll("#pmFilterBar button").forEach((b) => b.addEventListener("click", () => {
      state.pmFilter = b.dataset.pf;
      document.querySelectorAll("#pmFilterBar button").forEach((x) => x.classList.toggle("active", x === b));
      renderPmScreenerTable();
    }));

    // 2. Yield Curve Overlay (Free 4-Country Picker + Presets + Term Premium Cards) + 2Y-Eff Pricing + Full Bond Valuation Table
    const curvePalette = ["#c8102e", "#0b5d63", "#1d4ed8", "#d97706"];
    let curveSvg = null;
    const renderActiveCurves = () => {
      const codes = state.curveCodes.filter(Boolean);
      const items = codes.map((code, i) => {
        const c = getCountry(code);
        return { code: c.code, name: c.name[state.lang], color: curvePalette[i % curvePalette.length], curve: c.pm.curve };
      });
      curveSvg = C.renderYieldCurves(document.getElementById("pmCurveHost"), items, state.lang, (code) => navigate(`ulke/${code}`));
      const metaBox = document.getElementById("pmCurveMeta");
      if (metaBox) {
        metaBox.innerHTML = items.map((it) => {
          const cv = it.curve;
          return `
            <div class="curve-meta-card" style="border-top:3px solid ${it.color}">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong>${flag(it.code, 13)} ${it.code}</strong>
                <span style="font-weight:700;color:${cv.s2s10_bp < 0 ? "var(--red)" : "var(--teal)"}">2s10s ${cv.s2s10_bp >= 0 ? "+" : ""}${cv.s2s10_bp}bp</span>
              </div>
              <div style="color:var(--muted);margin-top:2px">10s30s: <b>${cv.s10s30_bp !== null ? (cv.s10s30_bp >= 0 ? "+" : "") + cv.s10s30_bp + "bp" : "—"}</b> · 10Y Z: <b>${cv.y10_z10 !== null ? signedFmt(cv.y10_z10, 1) + "σ" : "—"}</b></div>
              <div style="font-size:.68rem;color:var(--ink-2);margin-top:2px">${t(cv.term_prem_signal_tr, cv.term_prem_signal_en)}</div>
            </div>`;
        }).join("");
      }
    };
    renderActiveCurves();
    document.querySelectorAll("#curvePresetBar button").forEach((b) => b.addEventListener("click", () => {
      state.curvePreset = b.dataset.cp;
      const preset = curvePresets[state.curvePreset];
      if (preset) {
        state.curveCodes = [...preset.codes];
        document.querySelectorAll(".pm-curve-sel").forEach((sel, idx) => { if (state.curveCodes[idx]) sel.value = state.curveCodes[idx]; });
      }
      document.querySelectorAll("#curvePresetBar button").forEach((x) => x.classList.toggle("active", x === b));
      renderActiveCurves();
    }));
    document.querySelectorAll(".pm-curve-sel").forEach((sel) => sel.addEventListener("change", () => {
      state.curveCodes[Number(sel.dataset.cslot)] = sel.value;
      state.curvePreset = "custom";
      document.querySelectorAll("#curvePresetBar button").forEach((x) => x.classList.remove("active"));
      renderActiveCurves();
    }));
    document.getElementById("btnPngCurve").addEventListener("click", () => C.exportSvgToPng(curveSvg, `g20-getiri-egrisi-${state.curveCodes.join("-")}`, { title: t("Küresel Devlet Tahvili Getiri Eğrileri (Efektif → 30Y)", "Global Sovereign Yield Curves (Eff → 30Y)") }));

    const prItems = DATA.countries.filter((c) => c.pm.curve_2y_policy_bp !== null).sort((a, b) => b.pm.curve_2y_policy_bp - a.pm.curve_2y_policy_bp).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.pm.curve_2y_policy_bp,
      sub: `2Y: %${fmt(c.latest.y2, 2)} vs ${t("Efektif Fonlama", "Eff. Funding")}: %${fmt(effRate(c), 2)} (${t(c.latest.effective_rate_note_tr, c.latest.effective_rate_note_en)})`
    }));
    const prSvg = C.renderHorizontalBars(document.getElementById("pmPricingHost"), prItems, { unit: "bp", dec: 0, lang: state.lang, diverging: true, signed: true, posColor: "#c8102e", negColor: "#0b5d63", onSelect: (code) => navigate(`ulke/${code}`) });
    document.querySelector("#pmPricingCard [data-act='png']").addEventListener("click", () => C.exportSvgToPng(prSvg, "g20-mb-fiyatlama-2y-efektif", { title: t("Piyasa Merkez Bankası Fiyatlaması (2Y − Efektif Fonlama, bp)", "Market Central Bank Pricing (2Y − Effective Funding, bps)") }));

    renderSortableTable(document.getElementById("pmRatesTableWrap"), {
      tableId: "pm_rates",
      rows: DATA.countries,
      rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 15)} ${c.code}</strong> <span style="font-size:.71rem;color:var(--muted)">${c.sovereign.sp}</span>` },
        { key: "eff", label: t("Efektif", "Eff."), num: true, sortVal: (c) => effRate(c), render: (c) => `%${fmt(effRate(c), 2)}` },
        { key: "y2", label: "2Y", num: true, sortVal: (c) => c.latest.y2, render: (c) => `%${fmt(c.latest.y2, 2)}` },
        { key: "y5", label: "5Y", num: true, sortVal: (c) => c.pm.curve.y5, render: (c) => c.pm.curve.y5 !== null ? `%${fmt(c.pm.curve.y5, 2)}` : "—" },
        { key: "y10", label: "10Y", num: true, sortVal: (c) => c.latest.y10, render: (c) => `<strong>%${fmt(c.latest.y10, 2)}</strong>` },
        { key: "y30", label: "30Y", num: true, sortVal: (c) => c.pm.curve.y30, render: (c) => c.pm.curve.y30 !== null ? `%${fmt(c.pm.curve.y30, 2)}` : "—" },
        { key: "s210", label: "2s10s", num: true, sortVal: (c) => c.pm.curve.s2s10_bp, cellClass: (c) => (c.pm.curve.s2s10_bp < 0 ? "cell-neg" : "cell-pos"), render: (c) => `${c.pm.curve.s2s10_bp >= 0 ? "+" : ""}${c.pm.curve.s2s10_bp}` },
        { key: "s1030", label: "10s30s", num: true, sortVal: (c) => c.pm.curve.s10s30_bp, render: (c) => c.pm.curve.s10s30_bp !== null ? `${c.pm.curve.s10s30_bp >= 0 ? "+" : ""}${c.pm.curve.s10s30_bp}` : "—" },
        { key: "pr2y", label: t("2Y−Ef", "2Y−Eff"), num: true, sortVal: (c) => c.pm.curve_2y_policy_bp, cellClass: (c) => (c.pm.curve_2y_policy_bp < -15 ? "cell-pos" : c.pm.curve_2y_policy_bp > 50 ? "cell-neg" : ""), render: (c) => c.pm.curve_2y_policy_bp !== null ? `${c.pm.curve_2y_policy_bp >= 0 ? "+" : ""}${c.pm.curve_2y_policy_bp}` : "—" },
        { key: "y10med", label: t("10Y 5YMed", "10Y 5YM"), num: true, sortVal: (c) => c.pm.curve.y10_med5, render: (c) => c.pm.curve.y10_med5 !== null ? `%${fmt(c.pm.curve.y10_med5, 2)}` : "—" },
        { key: "y10_z10", label: "10Y Z10", num: true, sortVal: (c) => c.pm.curve.y10_z10, cellClass: (c) => (c.pm.curve.y10_z10 >= 1.2 ? "cell-pos" : c.pm.curve.y10_z10 <= -0.8 ? "cell-warn" : ""), render: (c) => c.pm.curve.y10_z10 !== null ? `<strong>${signedFmt(c.pm.curve.y10_z10, 2)}σ</strong>` : "—" },
        { key: "y10pct", label: t("10Y %Dilim", "10Y Pct"), num: true, sortVal: (c) => c.pm.curve.y10_pct10, render: (c) => c.pm.curve.y10_pct10 !== null ? `%${c.pm.curve.y10_pct10}` : "—" },
        { key: "r2ea", label: t("2Y Reel EA", "2Y Real EA"), num: true, sortVal: (c) => c.pm.real_2y_exante, render: (c) => `${signedFmt(c.pm.real_2y_exante, 1)}%` },
        { key: "r10lt", label: t("10Y Reel UV", "10Y Real LT"), num: true, sortVal: (c) => c.pm.real_10y_lt, cellClass: (c) => (c.pm.real_10y_lt >= 2.5 ? "cell-pos" : ""), render: (c) => `<strong>${signedFmt(c.pm.real_10y_lt, 1)}%</strong>` },
        { key: "r10ep", label: t("10Y Ex-Post", "10Y Ex-Post"), num: true, sortVal: (c) => c.pm.real_10y_expost, render: (c) => `${signedFmt(c.pm.real_10y_expost, 1)}%` }
      ]
    });

    // 3. CDS Fair Value Model (Chart + 25-Sovereign Sortable Table)
    const cdsFvSvg = C.renderCdsFairValue(document.getElementById("pmCdsFvHost"), cdsM.rows, state.lang, (code) => navigate(`ulke/${code}`));
    document.getElementById("btnPngCdsFv").addEventListener("click", () => C.exportSvgToPng(cdsFvSvg, "g20-cds-adil-deger-ols", { title: t("Ülke CDS Adil Değer Modeli (Piyasa − Model Farkı, bp)", "Sovereign CDS Fair Value Model (Market − Model Gap, bps)"), sub: `25 Egemen Ülke OLS · R² = ${cdsM.r2} · Adj R² = ${cdsM.adj_r2}` }));

    renderSortableTable(document.getElementById("pmCdsFvTableWrap"), {
      tableId: "pm_cds_fv",
      rows: cdsM.rows,
      rowClass: (r) => (r.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => { if (DATA.countries.some((c) => c.code === code)) navigate(`ulke/${code}`); },
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (r) => r.name[state.lang], render: (r) => `<strong>${flag(r.code, 15)} ${r.name[state.lang]}</strong>${r.isG20 ? "" : `<span class="peer-badge">EM</span>`}` },
        { key: "sp", label: "S&P", num: false, sortVal: (r) => r.sp, render: (r) => `<span style="font-weight:700;font-size:.73rem">${r.sp}</span>` },
        { key: "mkt", label: t("Piyasa CDS", "Mkt CDS"), num: true, sortVal: (r) => r.market_cds, render: (r) => `<strong>${r.market_cds} bp</strong>` },
        { key: "mod", label: t("Model Adil", "Model Fair"), num: true, sortVal: (r) => r.model_cds, render: (r) => `${r.model_cds} bp` },
        { key: "diff_bp", label: t("Fark (bp)", "Gap (bps)"), num: true, sortVal: (r) => r.diff_bp, cellClass: (r) => (r.signal === "cheap" ? "cell-pos" : r.signal === "rich" ? "cell-neg" : ""), render: (r) => `<strong>${r.diff_bp >= 0 ? "+" : ""}${r.diff_bp}</strong>` },
        { key: "sig", label: t("Sinyal", "Signal"), num: false, sortVal: (r) => r.diff_bp, render: (r) => cdsSignalPill(r.signal) }
      ]
    });

    // 3B. CDS-Implied Rating vs Official Rating Relative-Value Radar
    const impBarItems = cdsImp.rows.map((r) => ({
      code: r.isG20 ? r.code : null,
      label: `${r.code} · ${r.name[state.lang]}${r.isG20 ? "" : " [EM]"}`,
      value: r.notch_gap,
      color: r.notch_gap >= 2 ? "#0f766e" : r.notch_gap <= -2 ? "#c8102e" : "#64748b",
      sub: `${t("Resmî S&P:", "Official S&P:")} <b>${r.official_sp}</b> → ${t("CDS İma Edilen:", "CDS-Implied:")} <b>${r.implied_rating}</b> (${r.cds_5y_bp} bp)<br>${r.notch_gap >= 2 ? t("Ucuz / Primli (Piyasa daha düşük not fiyatlıyor)", "Cheap / Wide (Market implies lower rating)") : r.notch_gap <= -2 ? t("Pahalı / Sıkı (Piyasa daha iyi not fiyatlıyor)", "Rich / Tight (Market implies higher rating)") : t("Resmî notla uyumlu fiyatlama", "Aligned with official rating")}`
    }));
    const cdsImpSvg = C.renderHorizontalBars(document.getElementById("pmCdsImpHost"), impBarItems, { unit: t("kad.", "ntch"), dec: 0, lang: state.lang, diverging: true, signed: true, posColor: "#0f766e", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    document.getElementById("btnPngCdsImp").addEventListener("click", () => C.exportSvgToPng(cdsImpSvg, "g20-cds-ima-edilen-not-radari", { title: t("CDS-İma Edilen Kredi Notu vs Resmî S&P Notu (Kademe Farkı)", "CDS-Implied Rating vs Official S&P Rating (Notch Gap)") }));

    renderSortableTable(document.getElementById("pmCdsImpTableWrap"), {
      tableId: "pm_cds_imp",
      rows: cdsImp.rows,
      rowClass: (r) => (r.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => { if (DATA.countries.some((c) => c.code === code)) navigate(`ulke/${code}`); },
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (r) => r.name[state.lang], render: (r) => `<strong>${flag(r.code, 15)} ${r.name[state.lang]}</strong>${r.isG20 ? "" : `<span class="peer-badge">EM</span>`}` },
        { key: "off", label: t("Resmî S&P", "Official S&P"), num: false, sortVal: (r) => r.official_score, render: (r) => `<span class="rating-badge ${ratingClass(r.official_score)}">${r.official_sp}</span>` },
        { key: "cds", label: "5Y CDS", num: true, sortVal: (r) => r.cds_5y_bp, render: (r) => `${r.cds_5y_bp} bp` },
        { key: "imp", label: t("CDS-İma Not", "CDS-Implied"), num: false, sortVal: (r) => r.implied_score, render: (r) => `<span class="rating-badge ${ratingClass(r.implied_score)}">${r.implied_rating}</span>` },
        { key: "notch_gap", label: t("Kademe Farkı", "Notch Gap"), num: true, sortVal: (r) => r.notch_gap, cellClass: (r) => (r.notch_gap >= 2 ? "cell-pos" : r.notch_gap <= -2 ? "cell-neg" : ""), render: (r) => `<strong>${r.notch_gap > 0 ? "+" : ""}${r.notch_gap}</strong>` },
        { key: "sig", label: t("Göreli Değer", "Rel. Value"), num: false, sortVal: (r) => r.notch_gap, render: (r) => cdsSignalPill(r.signal) }
      ]
    });

    // 4. Global Liquidity & G4 Central Bank Balance Sheets (FRED Live)
    const g4Svg = C.renderG4Liquidity(document.getElementById("pmG4Host"), g4.series, state.lang);
    document.getElementById("btnPngG4").addEventListener("click", () => C.exportSvgToPng(g4Svg, "g4-merkez-bankasi-bilancosu-likidite", { title: t("Küresel Likidite: G4 Merkez Bankası Bilançosu ($ Trilyon)", "Global Liquidity: G4 Central Bank Balance Sheets ($ Trillions)"), sub: t(g4.as_of_tr, g4.as_of_en) }));
    const g4Recent = g4.series.slice(-6).reverse();
    document.getElementById("pmG4TableWrap").innerHTML = `
      <table class="g20-table">
        <thead><tr>
          <th class="sticky-col">${t("Dönem", "Period")}</th>
          <th class="num">Fed ($T)</th>
          <th class="num">ECB ($T)</th>
          <th class="num">BoJ ($T)</th>
          <th class="num">PBoC ($T)</th>
          <th class="num">${t("Toplam", "Total")}</th>
          <th class="num">YoY %</th>
        </tr></thead>
        <tbody>${g4Recent.map((r, i) => `
          <tr class="${i === 0 ? "row-tur" : ""}">
            <td class="sticky-col"><strong>${r.period}</strong></td>
            <td class="num">$${fmt(r.fed, 2)}</td>
            <td class="num">$${fmt(r.ecb, 2)}</td>
            <td class="num">$${fmt(r.boj, 2)}</td>
            <td class="num">$${fmt(r.pboc, 2)}</td>
            <td class="num"><strong>$${fmt(r.total, 2)}</strong></td>
            <td class="num ${r.yoy_pct < 0 ? "cell-neg" : "cell-pos"}"><strong>${r.yoy_pct !== null ? signedFmt(r.yoy_pct, 1) + "%" : "—"}</strong></td>
          </tr>`).join("")}
        </tbody>
      </table>`;

    // 5. Oil ($60/$85/$101/$110/$125) & DXY (±10%) Macro Shock Simulator
    let shockSvg = null;
    const renderMacroShocks = () => {
      const baseOil = g4.brent_live; // 101.4 live FRED Brent
      const dOil20 = (state.shockOil - baseOil) / 20; // in units of +$20/bbl
      const dDxy10 = state.shockDxy / 10;             // in units of +10% USD
      const titleEl = document.getElementById("shockChartTitle");
      if (titleEl) {
        titleEl.textContent = t(
          `Net Makro Etki Skoru (Cari + Bütçe − TÜFE/Borç Baskısı · Brent $${state.shockOil} vs $${fmt(baseOil, 1)} · DXY ${state.shockDxy >= 0 ? "+" : ""}${state.shockDxy}%)`,
          `Net Macro Impact Score (CA + Fiscal − CPI/FX Debt Drag · Brent $${state.shockOil} vs $${fmt(baseOil, 1)} · DXY ${state.shockDxy >= 0 ? "+" : ""}${state.shockDxy}%)`
        );
      }
      const rows = DATA.countries.map((c) => {
        const ms = c.pm.macro_shocks;
        const caChg = +(ms.ca_per_20oil_pp * dOil20).toFixed(2);
        const cpiChg = +(ms.cpi_per_20oil_pp * dOil20 + (c.pm.reserve_ccy ? 0 : 0.45 * dDxy10)).toFixed(2);
        const fiscChg = +(ms.fisc_per_20oil_pp * dOil20).toFixed(2);
        const debtChg = +(ms.debt_per_10dxy_pp * dDxy10).toFixed(2);
        // Composite Net Macro Impact: CA (+) + Fiscal (+) - 0.5*CPI (-) - 0.35*DebtJump (-)
        const net = +(caChg + fiscChg - 0.5 * cpiChg - 0.35 * debtChg).toFixed(2);
        return { c, code: c.code, name: c.name, ms, caChg, cpiChg, fiscChg, debtChg, net };
      });
      const barItems = [...rows].sort((a, b) => b.net - a.net).map((r) => ({
        code: r.code, label: `${r.code} · ${r.name[state.lang]}`, value: r.net,
        sub: `${t(r.ms.role_tr, r.ms.role_en)} (${t("Net Enerji:", "Net Energy:")} ${signedFmt(r.ms.energy_net_gdp, 1)}% GSYH)<br>${t("Cari:", "CA:")} <b>${signedFmt(r.caChg, 2)}p</b> · ${t("Bütçe:", "Fisc:")} <b>${signedFmt(r.fiscChg, 2)}p</b> · ${t("TÜFE:", "CPI:")} <b>${signedFmt(r.cpiChg, 2)}p</b> · ${t("Kur Borç:", "FX Debt:")} <b>${signedFmt(r.debtChg, 2)}p</b>`
      }));
      shockSvg = C.renderHorizontalBars(document.getElementById("pmShocksHost"), barItems, { unit: "p", dec: 2, lang: state.lang, diverging: true, signed: true, posColor: "#0f766e", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });

      renderSortableTable(document.getElementById("pmShocksTableWrap"), {
        tableId: "pm_shocks",
        rows,
        rowClass: (r) => (r.code === "TUR" ? "row-tur" : ""),
        onRowClick: (code) => navigate(`ulke/${code}`),
        cols: [
          { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (r) => r.name[state.lang], render: (r) => `<strong>${flag(r.code, 15)} ${r.code}</strong>` },
          { key: "en", label: t("Net Enj.", "Net En."), num: true, sortVal: (r) => r.ms.energy_net_gdp, cellClass: (r) => (r.ms.energy_net_gdp > 1 ? "cell-pos" : r.ms.energy_net_gdp < -2.5 ? "cell-neg" : ""), render: (r) => `${signedFmt(r.ms.energy_net_gdp, 1)}%` },
          { key: "ca", label: t("Cari Δ", "CA Δ"), num: true, sortVal: (r) => r.caChg, cellClass: (r) => (r.caChg > 0.2 ? "cell-pos" : r.caChg < -0.2 ? "cell-neg" : ""), render: (r) => `${signedFmt(r.caChg, 2)}p` },
          { key: "cpi", label: t("TÜFE Δ", "CPI Δ"), num: true, sortVal: (r) => r.cpiChg, cellClass: (r) => (r.cpiChg > 0.4 ? "cell-neg" : r.cpiChg < -0.4 ? "cell-pos" : ""), render: (r) => `${signedFmt(r.cpiChg, 2)}p` },
          { key: "fisc", label: t("Bütçe Δ", "Fisc Δ"), num: true, sortVal: (r) => r.fiscChg, cellClass: (r) => (r.fiscChg > 0.15 ? "cell-pos" : r.fiscChg < -0.15 ? "cell-neg" : ""), render: (r) => `${signedFmt(r.fiscChg, 2)}p` },
          { key: "debt", label: t("Kur Borç Δ", "FX Debt Δ"), num: true, sortVal: (r) => r.debtChg, cellClass: (r) => (r.debtChg > 0.5 ? "cell-neg" : r.debtChg < -0.5 ? "cell-pos" : ""), render: (r) => `${signedFmt(r.debtChg, 2)}p` },
          { key: "net_impact", label: t("Net Etki", "Net Impact"), num: true, sortVal: (r) => r.net, cellClass: (r) => (r.net > 0.3 ? "cell-pos" : r.net < -0.3 ? "cell-neg" : ""), render: (r) => `<strong>${signedFmt(r.net, 2)}p</strong>` }
        ]
      });
    };
    renderMacroShocks();
    document.querySelectorAll("#shockOilBar button").forEach((b) => b.addEventListener("click", () => {
      state.shockOil = Number(b.dataset.oil);
      document.querySelectorAll("#shockOilBar button").forEach((x) => x.classList.toggle("active", x === b));
      renderMacroShocks();
    }));
    document.querySelectorAll("#shockDxyBar button").forEach((b) => b.addEventListener("click", () => {
      state.shockDxy = Number(b.dataset.dxy);
      document.querySelectorAll("#shockDxyBar button").forEach((x) => x.classList.toggle("active", x === b));
      renderMacroShocks();
    }));
    document.getElementById("btnPngShocks").addEventListener("click", () => C.exportSvgToPng(shockSvg, `g20-petrol-${state.shockOil}-dxy-${state.shockDxy}`, { title: t(`G20 Petrol ($${state.shockOil}) & Dolar (DXY ${state.shockDxy >= 0 ? "+" : ""}${state.shockDxy}%) Şoku Etki Matrisi`, `G20 Oil ($${state.shockOil}) & USD (DXY ${state.shockDxy >= 0 ? "+" : ""}${state.shockDxy}%) Shock Matrix`) }));

    // 4. External Balance, Twin Deficit & BIS REER 10Y Z-Score FX Carry Scatter
    const twinItems = [...DATA.countries].map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`,
      value: Math.max(-13, Math.min(8, c.pm.twin_bal_gdp)),
      valLabel: `${signedFmt(c.pm.twin_bal_gdp, 1)}%`,
      rawTwin: c.pm.twin_bal_gdp,
      sub: `${t("Bütçe", "Fiscal")}: ${signedFmt(c.latest.fiscal_bal, 1)}% + ${t("Cari", "CA")}: ${signedFmt(c.latest.ca_gdp, 1)}% = ${signedFmt(c.pm.twin_bal_gdp, 1)}%`
    })).sort((a, b) => a.rawTwin - b.rawTwin);
    const twinSvg = C.renderHorizontalBars(document.getElementById("pmTwinHost"), twinItems, { unit: "%", dec: 1, lang: state.lang, diverging: true, signed: true, posColor: "#0f766e", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    document.querySelector("#pmTwinCard [data-act='png']").addEventListener("click", () => C.exportSvgToPng(twinSvg, "g20-ikiz-denge", { title: t("G20 İkiz Denge: Bütçe + Cari İşlemler (% GSYH)", "G20 Twin Balance: Fiscal + Current Account (% GDP)") }));

    let fxSvg = null;
    const renderFxScatter = () => {
      const isEA = state.realRateMode === "exante";
      const fxItems = DATA.countries.map((c) => {
        const rr = isEA ? realRateExAnte(c) : realRate(c);
        const z = c.latest.reer_z10;
        const col = z < 0 && rr >= 1.5 ? "#0f766e" : (z >= 0 && rr >= 1.5 ? "#1d4ed8" : (z >= 0 ? "#c8102e" : "#d97706"));
        return {
          code: c.code, name: c.name[state.lang], xVal: z, yVal: rr,
          r: Math.max(6.5, Math.min(15, 5.5 + Math.sqrt(c.pm.import_cover_mo * 4.5))),
          color: col, highlight: c.code === "TUR",
          tipHtml: `<strong>${c.name[state.lang]} (${c.code})</strong><br>BIS REER (Eki 26): <b>${fmt(c.latest.reer, 1)}</b> · 10Y Z-Skor: <b>${signedFmt(z, 2)}σ</b> (5Y Med: ${signedFmt(c.latest.reer_dev5_pct, 1)}%)<br>${t("Efektif Fonlama", "Eff. Funding")}: <b>%${fmt(effRate(c), 2)}</b><br>Ex-Ante (12A %${fmt(c.latest.cpi_exp_12m, 1)}): <b>${signedFmt(realRateExAnte(c), 2)}%</b> · Ex-Post: <b>${signedFmt(realRate(c), 2)}%</b>`
        };
      });
      fxSvg = C.renderScatter2D(document.getElementById("pmFxHost"), fxItems, {
        minX: -3.2, maxX: 2.3,
        minY: isEA ? -2.5 : -3.8, maxY: isEA ? 14.8 : 10.6,
        pivotX: 0.0, pivotY: 1.5,
        xTicks: [-3, -2, -1, 0, 1, 2],
        yTicks: isEA ? [-2, 0, 1.5, 4, 6, 8, 10, 12, 14] : [-3, -1, 0, 1.5, 4, 6, 8, 10],
        xFmt: (v) => signedFmt(v, 0) + "σ", yFmt: (v) => signedFmt(v, 0) + "%",
        xLabel: t("BIS Geniş REER 10 Yıllık Z-Skoru (−σ Tarihsel Ucuz Kur · +σ Tarihsel Değerli Kur)", "BIS Broad REER 10-Year Z-Score (−σ Hist. Cheap FX · +σ Hist. Rich FX)"),
        yLabel: isEA ? t("Ex-Ante Reel Faiz — Efektif / 12A Beklenen TÜFE (%)", "Ex-Ante Real Rate — Effective / 12M Expected CPI (%)") : t("Ex-Post Reel Faiz — Efektif / Gerçekleşen TÜFE (%)", "Ex-Post Real Rate — Effective / Realized CPI (%)"),
        height: 410, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`),
        quads: [
          { pos: "tl", title: t("TARİHSEL UCUZ KUR & GÜÇLÜ CARRY", "HIST. CHEAP FX & HIGH CARRY"), fillLight: "rgba(15,118,110,0.08)", fillDark: "rgba(52,211,153,0.10)", textCol: "#0f766e", textColDark: "#34d399" },
          { pos: "tr", title: t("YÜKSEK CARRY · DEĞERLİ REEL KUR", "HIGH CARRY · RICH REAL FX"), fillLight: "rgba(29,78,216,0.06)", fillDark: "rgba(96,165,250,0.09)", textCol: "#1d4ed8", textColDark: "#60a5fa" },
          { pos: "bl", title: t("UCUZ REEL KUR · DÜŞÜK REEL FAİZ", "CHEAP REAL FX · LOW REAL RATE"), fillLight: "rgba(180,83,9,0.06)", fillDark: "rgba(251,191,36,0.08)", textCol: "#b45309", textColDark: "#fbbf24" },
          { pos: "br", title: t("DEĞERLİ KUR · DÜŞÜK REEL FAİZ", "RICH REAL FX · LOW REAL RATE"), fillLight: "rgba(200,16,46,0.07)", fillDark: "rgba(239,68,86,0.11)", textCol: "#c8102e", textColDark: "#f87171" }
        ]
      });
    };
    renderFxScatter();
    document.querySelectorAll("#pmFxRateSeg button").forEach((b) => b.addEventListener("click", () => {
      state.realRateMode = b.dataset.rrm;
      document.querySelectorAll("#pmFxRateSeg button").forEach((x) => x.classList.toggle("active", x === b));
      renderFxScatter();
    }));
    document.querySelector("#pmFxCard [data-act='png']").addEventListener("click", () => C.exportSvgToPng(fxSvg, `g20-reer-z10-carry-${state.realRateMode}`, { title: t(`G20 BIS REER 10Y Z-Skoru × ${state.realRateMode === "exante" ? "Ex-Ante (12A)" : "Ex-Post"} Reel Fonlama Faizi`, `G20 BIS REER 10Y Z-Score × ${state.realRateMode === "exante" ? "Ex-Ante (12M)" : "Ex-Post"} Real Funding Rate`) }));

    renderSortableTable(document.getElementById("pmExternalTableWrap"), {
      tableId: "pm_external",
      rows: DATA.countries,
      rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 15)} ${c.name[state.lang]}</strong>` },
        { key: "fisc", label: t("Bütçe %", "Fiscal %"), num: true, sortVal: (c) => c.latest.fiscal_bal, render: (c) => `${signedFmt(c.latest.fiscal_bal, 1)}%` },
        { key: "ca", label: t("Cari %", "CA %"), num: true, sortVal: (c) => c.latest.ca_gdp, cellClass: (c) => (c.latest.ca_gdp <= -3 ? "cell-neg" : c.latest.ca_gdp >= 3 ? "cell-pos" : ""), render: (c) => `${signedFmt(c.latest.ca_gdp, 1)}%` },
        { key: "twin_bal", label: t("İkiz Denge", "Twin Bal"), num: true, sortVal: (c) => c.pm.twin_bal_gdp, cellClass: (c) => (c.pm.twin_bal_gdp <= -6 ? "cell-neg" : c.pm.twin_bal_gdp >= 0 ? "cell-pos" : ""), render: (c) => `<strong>${signedFmt(c.pm.twin_bal_gdp, 1)}%</strong>` },
        { key: "reer", label: "BIS REER", num: true, sortVal: (c) => c.latest.reer, render: (c) => fmt(c.latest.reer, 1) },
        { key: "reer_z10", label: "10Y Z-Skor", num: true, sortVal: (c) => c.latest.reer_z10, cellClass: (c) => (c.latest.reer_z10 <= -0.8 ? "cell-pos" : c.latest.reer_z10 >= 1.0 ? "cell-warn" : ""), render: (c) => `<strong>${signedFmt(c.latest.reer_z10, 2)}σ</strong>` },
        { key: "reer_d5", label: t("5Y Med Sap.", "5Y Med Dev"), num: true, sortVal: (c) => c.latest.reer_dev5_pct, render: (c) => `${signedFmt(c.latest.reer_dev5_pct, 1)}%` },
        { key: "impcov", label: t("İthalat", "Import Cov."), num: true, sortVal: (c) => c.pm.import_cover_mo, cellClass: (c) => (!c.pm.reserve_ccy && c.pm.import_cover_mo < 4.5 ? "cell-warn" : c.pm.import_cover_mo >= 8 ? "cell-pos" : ""), render: (c) => `${fmt(c.pm.import_cover_mo, 1)} ${t("ay", "mo")}` },
        { key: "resst", label: t("Rez / KV", "Res / ST"), num: true, sortVal: (c) => c.pm.reserve_ccy ? 9999 : c.pm.res_st_debt_pct, cellClass: (c) => (!c.pm.reserve_ccy && c.pm.res_st_debt_pct !== null && c.pm.res_st_debt_pct < 100 ? "cell-neg" : ""), render: (c) => (c.pm.reserve_ccy ? `<span class="status-pill st-exp">${t("Rezerv Para", "Res. Ccy")}</span>` : (c.pm.res_st_debt_pct !== null ? `<strong>%${fmt(c.pm.res_st_debt_pct, 1)}</strong>` : "—")) },
        { key: "rrea", label: t("Ex-Ante (12A)", "Ex-Ante (12M)"), num: true, sortVal: (c) => realRateExAnte(c), cellClass: (c) => (realRateExAnte(c) >= 2.5 ? "cell-pos" : realRateExAnte(c) < 0 ? "cell-neg" : ""), render: (c) => `<strong>${signedFmt(realRateExAnte(c), 1)}%</strong>` }
      ]
    });

    // 5. Fiscal Impulse & 4-Quadrant Policy Trail Matrix (2025 -> 2026) + IMF Apr->Oct Revisions
    const trailItems = DATA.countries.map((c) => {
      const f25 = c.pm.fiscal_impulse_2025 || 0;
      const f26 = c.pm.fiscal_impulse_2026 || 0;
      const m25 = c.pm.mon_chg_2025 || 0;
      const m26 = c.pm.mon_chg_2026 || 0;
      const col = f26 >= 0 && m26 >= 0 ? "#c8102e" : (f26 < 0 && m26 < 0 ? "#0f766e" : (f26 >= 0 ? "#d97706" : "#1d4ed8"));
      return {
        code: c.code, name: c.name[state.lang],
        x25: f25, y25: m25, x26: f26, y26: m26,
        r: Math.max(6.5, Math.min(13.5, 5.5 + Math.sqrt(c.latest.gdp_usd_b / 260))),
        color: col, highlight: c.code === "TUR",
        tipHtml:
          `<strong>${c.name[state.lang]} (${c.code})</strong><br>` +
          `${t("Mali Dürtü", "Fiscal Impulse")}: 2025 <b>${signedFmt(f25, 2)}p</b> → 2026 <b>${signedFmt(f26, 2)}p</b><br>` +
          `${t("Politika Faizi Değ.", "Policy Rate Chg")}: 2025 <b>${signedFmt(m25, 2)}p</b> → 2026 <b>${signedFmt(m26, 2)}p</b><br>` +
          `${t("IMF Rev. (Nis→Eki 26)", "IMF Rev (Apr→Oct)")}: ${t("Büyüme", "Growth")} <b>${signedFmt(c.pm.imf_rev.gr_chg, 1)}p</b> · ${t("Bütçe", "Fiscal")} <b>${signedFmt(c.pm.imf_rev.fb_chg, 1)}p</b>`
      };
    });
    const impSvg = C.renderTrailMatrix(document.getElementById("pmImpulseHost"), trailItems, {
      minX: -2.4, maxX: 2.2, minY: -2.6, maxY: 2.8,
      xTicks: [-2, -1, 0, 1, 2], yTicks: [-2, -1, 0, 1, 2],
      xLabel: t("Mali Dürtü: CAPB(t−1) − CAPB(t) (puan · + Mali Genişleme / − Mali Sıkılaşma)", "Fiscal Impulse: CAPB(t−1) − CAPB(t) (pp · + Expansion / − Tightening)"),
      yLabel: t("Yıllık Politika Faizi Değişimi (puan · + Sıkılaşma / − Gevşeme)", "Annual Policy Rate Change (pp · + Tightening / − Easing)"),
      height: 435, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`),
      quads: [
        { pos: "tr", title: t("MALİ GENİŞLEME · PARASAL SIKILAŞMA — Enflasyon & Uzun Faiz", "FISCAL EXP. · MON. TIGHT — Inflation & Long Rates"), fillLight: "rgba(200,16,46,0.07)", fillDark: "rgba(239,68,86,0.11)", textCol: "#c8102e", textColDark: "#f87171" },
        { pos: "tl", title: t("ÇİFTE SIKILAŞMA — Büyüme & Kredi Riski", "DUAL TIGHTENING — Growth & Credit Risk"), fillLight: "rgba(29,78,216,0.06)", fillDark: "rgba(96,165,250,0.09)", textCol: "#1d4ed8", textColDark: "#60a5fa" },
        { pos: "br", title: t("ÇİFTE GENİŞLEME — Büyüme & Risk İştahı", "DUAL EXPANSION — Growth & Risk-On"), fillLight: "rgba(180,83,9,0.07)", fillDark: "rgba(251,191,36,0.09)", textCol: "#b45309", textColDark: "#fbbf24" },
        { pos: "bl", title: t("MALİ SIKILAŞMA · PARASAL GEVŞEME — Dezenflasyon & Tahvil", "FISCAL TIGHT · MON. EASE — Disinfl. & Bonds"), fillLight: "rgba(15,118,110,0.08)", fillDark: "rgba(52,211,153,0.10)", textCol: "#0f766e", textColDark: "#34d399" }
      ]
    });
    document.getElementById("btnPngImpulse").addEventListener("click", () => C.exportSvgToPng(impSvg, "g20-mali-durtu-politika-izi", { title: t("G20 Maliye–Para Politikası Matrisi (2025 → 2026 İzli)", "G20 Fiscal–Monetary Policy Mix Matrix (2025 → 2026 Trails)") }));

    renderSortableTable(document.getElementById("pmImpulseTableWrap"), {
      tableId: "pm_impulse",
      rows: DATA.countries,
      rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 15)} ${c.code}</strong>` },
        { key: "imp25", label: t("25 Dürtü", "25 Imp."), num: true, sortVal: (c) => c.pm.fiscal_impulse_2025, render: (c) => `${signedFmt(c.pm.fiscal_impulse_2025, 2)}p` },
        { key: "imp26", label: t("26 Dürtü", "26 Imp."), num: true, sortVal: (c) => c.pm.fiscal_impulse_2026, cellClass: (c) => (c.pm.fiscal_impulse_2026 >= 0.4 ? "cell-neg" : c.pm.fiscal_impulse_2026 <= -0.4 ? "cell-pos" : ""), render: (c) => `<strong>${signedFmt(c.pm.fiscal_impulse_2026, 2)}p</strong>` },
        { key: "mon26", label: t("26 Faiz Δ", "26 Rate Δ"), num: true, sortVal: (c) => c.pm.mon_chg_2026, cellClass: (c) => (c.pm.mon_chg_2026 > 0 ? "cell-warn" : c.pm.mon_chg_2026 < 0 ? "cell-pos" : ""), render: (c) => `${signedFmt(c.pm.mon_chg_2026, 2)}p` },
        { key: "grrev", label: t("IMF Büy Rev", "IMF Gr Rev"), num: true, sortVal: (c) => c.pm.imf_rev.gr_chg, cellClass: (c) => (c.pm.imf_rev.gr_chg > 0 ? "cell-pos" : c.pm.imf_rev.gr_chg < 0 ? "cell-neg" : ""), render: (c) => `${signedFmt(c.pm.imf_rev.gr_chg, 1)}p` },
        { key: "fbrev", label: t("IMF Büt Rev", "IMF Fb Rev"), num: true, sortVal: (c) => c.pm.imf_rev.fb_chg, cellClass: (c) => (c.pm.imf_rev.fb_chg > 0 ? "cell-pos" : c.pm.imf_rev.fb_chg < 0 ? "cell-neg" : ""), render: (c) => `${signedFmt(c.pm.imf_rev.fb_chg, 1)}p` }
      ]
    });

    // 6. Same-Period 2024-Q4 Stacked Total Economy Debt Chart + Investor Base Table
    const stackSvg = C.renderStackedTotalDebt(document.getElementById("pmStackedHost"), DATA.countries, state.lang, (code) => navigate(`ulke/${code}`));
    document.querySelector("#pmTotalDebt [data-act='png']").addEventListener("click", () => C.exportSvgToPng(stackSvg, "g20-toplam-borc-bis-2024q4", { title: t("G20 2024-Q4 Eş Dönem Toplam Ekonomi Borcu (% GSYH)", "G20 Same-Period 2024-Q4 Total Economy Leverage (% GDP)"), sub: "IMF 2024 Kamu Borcu + BIS Total Credit (WS_TC 2024-Q4)" }));

    renderSortableTable(document.getElementById("pmTotalDebtWrap"), {
      tableId: "pm_totaldebt",
      rows: DATA.countries,
      rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 15)} ${c.code}</strong>` },
        { key: "pub", label: t("Kamu 24", "Pub 24"), num: true, sortVal: (c) => c.pm.pub_debt_2024, render: (c) => `%${fmt(c.pm.pub_debt_2024, 1)}` },
        { key: "hh", label: "HH 24", num: true, sortVal: (c) => c.pm.hh_debt_gdp, cellClass: (c) => (c.pm.hh_debt_gdp >= 85 ? "cell-neg" : ""), render: (c) => `%${fmt(c.pm.hh_debt_gdp, 1)}` },
        { key: "corp", label: t("Şrk 24", "Crp 24"), num: true, sortVal: (c) => c.pm.corp_debt_gdp, cellClass: (c) => (c.pm.corp_debt_gdp >= 115 ? "cell-neg" : ""), render: (c) => `%${fmt(c.pm.corp_debt_gdp, 1)}` },
        { key: "total", label: t("Toplam 24", "Tot 24"), num: true, sortVal: (c) => c.pm.total_econ_debt_gdp, cellClass: (c) => (c.pm.total_econ_debt_gdp >= 280 ? "cell-neg" : c.pm.total_econ_debt_gdp <= 110 ? "cell-pos" : ""), render: (c) => `<strong>%${fmt(c.pm.total_econ_debt_gdp, 1)}</strong>` },
        { key: "foreign", label: t("Kamu Borcu Sahipliği", "Debt Investor Base"), num: false, sortVal: (c) => c.pm.investor_base ? c.pm.investor_base.foreign : 0, render: (c) => investorBarHtml(c.pm.investor_base, false) }
      ]
    });

    // B5. Foreign Positioning vs 10Y Median & Global Bond Indices (WGBI / GBI-EM / EMBI)
    const posItems = [...DATA.countries].filter((c) => c.code !== "RUS").sort((a, b) => a.pm.positioning.diff_vs_med10_pp - b.pm.positioning.diff_vs_med10_pp).map((c) => {
      const ps = c.pm.positioning;
      return {
        code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: ps.diff_vs_med10_pp,
        color: ps.crowd_key === "underowned" ? "#0f766e" : ps.crowd_key === "crowded" ? "#c8102e" : "#64748b",
        sub: `${t("Güncel Yabancı:", "Current Foreign:")} <b>%${fmt(ps.foreign_cur_pct, 1)}</b> vs 10Y Med: <b>%${fmt(ps.foreign_med10_pct, 1)}</b> (${signedFmt(ps.diff_vs_med10_pp, 1)}p · Z ${signedFmt(ps.pos_z10, 2)}σ)<br>${t("Endeks:", "Index:")} ${ps.index_membership}`
      };
    });
    const posSvg = C.renderHorizontalBars(document.getElementById("pmPosHost"), posItems, { unit: "p", dec: 1, lang: state.lang, diverging: true, signed: true, posColor: "#c8102e", negColor: "#0f766e", onSelect: (code) => navigate(`ulke/${code}`) });
    document.getElementById("btnPngPos").addEventListener("click", () => C.exportSvgToPng(posSvg, "g20-yabanci-pozisyonlanma-wgbi-gbiem", { title: t("G20 Yabancı Tahvil Pozisyonlanması (Güncel − 10Y Medyan, puan)", "G20 Foreign Bond Positioning (Current − 10Y Median, pp)") }));

    renderSortableTable(document.getElementById("pmPosTableWrap"), {
      tableId: "pm_positioning",
      rows: DATA.countries,
      rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 15)} ${c.code}</strong>` },
        { key: "cur", label: t("Yabancı %", "Foreign %"), num: true, sortVal: (c) => c.pm.positioning.foreign_cur_pct, render: (c) => `<strong>%${fmt(c.pm.positioning.foreign_cur_pct, 1)}</strong>` },
        { key: "med", label: t("10Y Med", "10Y Med"), num: true, sortVal: (c) => c.pm.positioning.foreign_med10_pct, render: (c) => `%${fmt(c.pm.positioning.foreign_med10_pct, 1)}` },
        { key: "diff", label: t("Fark", "Diff"), num: true, sortVal: (c) => c.pm.positioning.diff_vs_med10_pp, cellClass: (c) => (c.pm.positioning.diff_vs_med10_pp <= -4 ? "cell-pos" : c.pm.positioning.diff_vs_med10_pp >= 3 ? "cell-neg" : ""), render: (c) => `${signedFmt(c.pm.positioning.diff_vs_med10_pp, 1)}p` },
        { key: "pos_z10", label: "Z10", num: true, sortVal: (c) => c.pm.positioning.pos_z10, render: (c) => `${signedFmt(c.pm.positioning.pos_z10, 2)}σ` },
        { key: "crowd", label: t("Durum", "Status"), num: false, sortVal: (c) => c.pm.positioning.pos_z10, render: (c) => `<span class="status-pill ${c.pm.positioning.crowd_key === "underowned" ? "st-exp" : c.pm.positioning.crowd_key === "crowded" ? "st-con" : "st-rec"}">${c.pm.positioning.crowd_key === "underowned" ? t("Dipte (Giriş)", "Underowned") : c.pm.positioning.crowd_key === "crowded" ? t("Kalabalık", "Crowded") : t("Nötr", "Neutral")}</span>` },
        { key: "idx", label: t("Endeks & Ağırlık", "Index & Weight"), num: false, sortVal: (c) => c.pm.positioning.index_membership, render: (c) => `<span style="white-space:normal;display:block;max-width:155px;line-height:1.25;font-size:.7rem;color:var(--ink-2)">${c.pm.positioning.index_membership}</span>` }
      ]
    });

    // DESK 9 (v8 LAYER A): 10-YEAR SOVEREIGN DEBT MATURITY WALL INTERACTIVE CONTROLLER
    let latestWallSvg = null;
    const renderMaturityWallDesk = () => {
      const selC = getCountry(state.wallCountry) || getCountry("TUR");
      const mw = selC.maturity_wall;
      const isOff = mw.source_type === "official_schedule";
      const fUsd = (v) => Math.abs(v) >= 1000 ? `${v < 0 ? "−" : ""}$${fmt(Math.abs(v) / 1000, 2)} tr` : `${v < 0 ? "−" : ""}$${fmt(Math.abs(v), 1)} mr`;
      document.getElementById("pmWallKpis").innerHTML = `
        <div class="pm-mini"><div class="pm-mini-k">${t("2027 Anapara İtfası", "2027 Principal Wall")}</div><div class="pm-mini-v" style="color:var(--blue)">${fUsd(mw.wall_2027_b)}</div><div class="pm-mini-s">%${fmt(mw.wall_2027_gdp_pct, 1)} GSYH · ${t("Faiz:", "Int:")} ${fUsd(mw.schedule[0].interest_b)}</div></div>
        <div class="pm-mini"><div class="pm-mini-k">${t("3Y (27–29) İtfa Duvarı", "3Y (27–29) Wall")}</div><div class="pm-mini-v" style="color:${mw.wall_3y_debt_pct >= 35 ? "var(--red)" : "var(--ink)"}">${fUsd(mw.wall_3y_b)}</div><div class="pm-mini-s">${t("Mevcut borcun", "Of debt stock:")} <strong>%${fmt(mw.wall_3y_debt_pct, 1)}</strong></div></div>
        <div class="pm-mini"><div class="pm-mini-k">${t("2027 Brüt Borçlanma", "2027 Gross Borr.")}</div><div class="pm-mini-v">${fUsd(mw.gross_borr_2027_b)}</div><div class="pm-mini-s">%${fmt(mw.gross_borr_2027_gdp_pct, 1)} GSYH (${t("İtfa + Açık", "Roll + Def.")})</div></div>
        <div class="pm-mini"><div class="pm-mini-k">${t("2027 Net Tahvil Arzı", "2027 Net Supply")}</div><div class="pm-mini-v" style="color:${mw.net_supply_2027_gdp_pct >= 5 ? "var(--red)" : mw.net_supply_2027_gdp_pct <= 0 ? "var(--green)" : "var(--ink)"}">${signedFmt(mw.net_supply_2027_b, 0)} mr $</div><div class="pm-mini-s">${signedFmt(mw.net_supply_2027_gdp_pct, 1)}% GSYH (${mw.net_supply_2027_b > 0 ? t("Net arz", "Net issuance") : t("Net itfa/fazla", "Net paydown")})</div></div>
        <div class="pm-mini"><div class="pm-mini-k">${t("Döviz İtfa (2027)", "FX Redemp. (2027)")}</div><div class="pm-mini-v" style="color:${mw.fx_share_pct >= 30 ? "var(--amber)" : "var(--teal)"}">${fUsd(mw.fx_redemption_2027_b)}</div><div class="pm-mini-s">${t("Stokta döviz payı:", "FX debt share:")} <strong>%${fmt(mw.fx_share_pct, 1)}</strong></div></div>
        <div class="pm-mini"><div class="pm-mini-k">${t("Yurtiçi / Yurtdışı Fin.", "Dom. / Ext. Funding")}</div><div class="pm-mini-v">%${fmt(mw.dom_fin_share_pct, 0)} <span style="font-size:.82rem;color:var(--muted)">/ %${fmt(mw.ext_fin_share_pct, 0)}</span></div><div class="pm-mini-s"><span class="status-pill ${isOff ? "st-exp" : "st-rec"}" style="padding:1px 6px;font-size:.63rem">${isOff ? t("★ Resmî Takvim", "★ Official Sched.") : t("OECD/IMF Profili", "OECD/IMF Profile")}</span></div></div>
      `;
      latestWallSvg = C.renderMaturityWall10Y(document.getElementById("pmWallChartHost"), selC, state.lang);
      document.getElementById("pmWallNote").innerHTML = `<strong>${flag(selC.code, 15)} ${selC.name[state.lang]} (${t(mw.source_tr, mw.source_en)}):</strong> ${t(mw.note_tr, mw.note_en)}`;
      document.querySelectorAll("#wallFocusBar button").forEach((b) => b.classList.toggle("active", b.dataset.wc === selC.code));
      const wSel = document.getElementById("wallCountrySel");
      if (wSel) wSel.value = selC.code;

      renderSortableTable(document.getElementById("pmWallTableWrap"), {
        tableId: "pm_wall",
        rows: DATA.countries,
        rowClass: (c) => (c.code === selC.code ? "row-tur" : ""),
        onRowClick: (code) => { state.wallCountry = code; renderMaturityWallDesk(); },
        cols: [
          { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 15)} ${c.code}</strong>${c.maturity_wall.source_type === "official_schedule" ? ' <span style="color:var(--teal);font-size:.7rem" title="Resmî Hazine Takvimi">★</span>' : ""}` },
          { key: "wall_27_b", label: "2027 $mr", num: true, sortVal: (c) => c.maturity_wall.wall_2027_b, render: (c) => fmt(c.maturity_wall.wall_2027_b, 0) },
          { key: "wall_27_gdp", label: "27 %GSYH", num: true, sortVal: (c) => c.maturity_wall.wall_2027_gdp_pct, cellClass: (c) => (c.maturity_wall.wall_2027_gdp_pct >= 18 ? "cell-neg" : ""), render: (c) => `<strong>%${fmt(c.maturity_wall.wall_2027_gdp_pct, 1)}</strong>` },
          { key: "wall_3y", label: t("3Y %Borç", "3Y %Debt"), num: true, sortVal: (c) => c.maturity_wall.wall_3y_debt_pct, cellClass: (c) => (c.maturity_wall.wall_3y_debt_pct >= 38 ? "cell-neg" : ""), render: (c) => `%${fmt(c.maturity_wall.wall_3y_debt_pct, 1)}` },
          { key: "net_sup", label: t("Net Arz", "Net Sup"), num: true, sortVal: (c) => c.maturity_wall.net_supply_2027_gdp_pct, cellClass: (c) => (c.maturity_wall.net_supply_2027_gdp_pct >= 5 ? "cell-neg" : c.maturity_wall.net_supply_2027_gdp_pct <= 0 ? "cell-pos" : ""), render: (c) => `${signedFmt(c.maturity_wall.net_supply_2027_gdp_pct, 1)}%` },
          { key: "fx_sh", label: t("Döviz %", "FX %"), num: true, sortVal: (c) => c.maturity_wall.fx_share_pct, cellClass: (c) => (c.maturity_wall.fx_share_pct >= 30 ? "cell-warn" : ""), render: (c) => `%${fmt(c.maturity_wall.fx_share_pct, 1)}` }
        ]
      });
    };
    renderMaturityWallDesk();
    document.querySelectorAll("#wallFocusBar button").forEach((b) => b.addEventListener("click", () => {
      state.wallCountry = b.dataset.wc;
      renderMaturityWallDesk();
    }));
    document.getElementById("wallCountrySel").addEventListener("change", (e) => {
      state.wallCountry = e.target.value;
      renderMaturityWallDesk();
    });
    document.getElementById("btnPngWall").addEventListener("click", () => {
      const selC = getCountry(state.wallCountry);
      C.exportSvgToPng(latestWallSvg, `g20-10y-itfa-duvari-${selC.code.toLowerCase()}`, { title: `${selC.name[state.lang]}: ${t("10 Yıllık Borç İtfa Duvarı (2027–2036)", "10-Year Sovereign Maturity Wall (2027–2036)")}`, sub: t(selC.maturity_wall.source_tr, selC.maturity_wall.source_en) });
    });
    document.getElementById("btnCsvWall").addEventListener("click", () => {
      const selC = getCountry(state.wallCountry);
      C.downloadCsv(
        [t("Yıl", "Year"), t("Yurtiçi Anapara ($mr)", "Local Principal ($B)"), t("Döviz Anapara ($mr)", "FX Principal ($B)"), t("Toplam Anapara ($mr)", "Total Principal ($B)"), t("Faiz ($mr)", "Interest ($B)"), t("Net Tahvil Arzı ($mr)", "Net Supply ($B)"), t("Brüt Borçlanma ($mr)", "Gross Borrowing ($B)")],
        selC.maturity_wall.schedule.map((r) => [r.year, r.principal_dom_b, r.principal_fx_b, r.principal_b, r.interest_b, r.net_supply_b, r.gross_borrowing_b]),
        `g20-itfa-duvari-${selC.code.toLowerCase()}-2027-2036`
      );
      showToast(t("10 yıllık itfa takvimi CSV indirildi", "10Y maturity schedule CSV downloaded"));
    });

    // 7. EM Peer Monitor (14 Emerging Economies — Türkiye + 6 G20 EMs + 7 Non-G20 EM Peers)
    const cdsDiffByCode = Object.fromEntries(cdsM.rows.map((r) => [r.code, r.diff_bp]));
    const g20EmGroups = {
      TUR: ["ceemea", "carry", "credit", "energy_imp", "fragile"],
      BRA: ["carry", "credit"],
      MEX: ["carry"],
      ZAF: ["carry", "credit"],
      IDN: ["carry"],
      IND: ["energy_imp"],
      ARG: ["fragile"]
    };
    const allEmRows = [
      ...Object.keys(g20EmGroups).map((code) => {
        const c = getCountry(code);
        return {
          code: c.code, name: c.name, isG20: true, sp: c.sovereign.sp, rating_score: c.sovereign.rating_score,
          cds_5y_bp: c.pm.cds_5y_bp, cds_diff_bp: cdsDiffByCode[c.code] ?? null,
          effective_rate: effRate(c), real_exante: realRateExAnte(c), y10: c.latest.y10,
          reer_z10: c.latest.reer_z10, fiscal_bal: c.latest.fiscal_bal, ca_gdp: c.latest.ca_gdp,
          twin_bal_gdp: c.pm.twin_bal_gdp, debt_gdp: c.latest.debt_gdp, gdp_growth: c.latest.gdp_growth,
          groups: g20EmGroups[code]
        };
      }),
      ...(DATA.em_peers || []).map((p) => ({
        ...p, isG20: false, cds_diff_bp: cdsDiffByCode[p.code] ?? null
      }))
    ];

    const renderEmPeerTable = () => {
      const list = state.emPeerGroup === "ALL" ? allEmRows : allEmRows.filter((r) => (r.groups || []).includes(state.emPeerGroup));
      renderSortableTable(document.getElementById("pmEmPeersWrap"), {
        tableId: "pm_em_peers",
        rows: list,
        rowClass: (r) => (r.code === "TUR" ? "row-tur" : ""),
        onRowClick: (code) => { if (DATA.countries.some((c) => c.code === code)) navigate(`ulke/${code}`); },
        cols: [
          { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (r) => r.name[state.lang], render: (r) => `<strong>${flag(r.code, 15)} ${r.name[state.lang]}</strong>${r.isG20 ? "" : `<span class="peer-badge">EM</span>`}` },
          { key: "sp", label: "S&P", num: false, sortVal: (r) => r.rating_score, render: (r) => `<span class="rating-badge ${ratingClass(r.rating_score)}">${r.sp}</span>` },
          { key: "cds_5y", label: "5Y CDS", num: true, sortVal: (r) => r.cds_5y_bp, cellClass: (r) => (r.cds_5y_bp >= 250 ? "cell-neg" : r.cds_5y_bp !== null && r.cds_5y_bp <= 90 ? "cell-pos" : ""), render: (r) => r.cds_5y_bp !== null ? `<strong>${r.cds_5y_bp} bp</strong>` : "—" },
          { key: "cds_diff", label: t("Model Fark", "CDS Gap"), num: true, sortVal: (r) => r.cds_diff_bp, cellClass: (r) => (r.cds_diff_bp >= 20 ? "cell-pos" : r.cds_diff_bp !== null && r.cds_diff_bp <= -20 ? "cell-neg" : ""), render: (r) => r.cds_diff_bp !== null ? `${r.cds_diff_bp >= 0 ? "+" : ""}${r.cds_diff_bp}` : "—" },
          { key: "eff", label: t("Efektif %", "Eff. %"), num: true, sortVal: (r) => r.effective_rate, render: (r) => `%${fmt(r.effective_rate, 2)}` },
          { key: "rrea", label: t("Ex-Ante", "Ex-Ante"), num: true, sortVal: (r) => r.real_exante, cellClass: (r) => (r.real_exante >= 4 ? "cell-pos" : r.real_exante < 1 ? "cell-warn" : ""), render: (r) => `<strong>${signedFmt(r.real_exante, 1)}%</strong>` },
          { key: "y10", label: "10Y %", num: true, sortVal: (r) => r.y10, render: (r) => `%${fmt(r.y10, 2)}` },
          { key: "reerz", label: "REER Z10", num: true, sortVal: (r) => r.reer_z10, cellClass: (r) => (r.reer_z10 <= -0.5 ? "cell-pos" : r.reer_z10 >= 1.2 ? "cell-warn" : ""), render: (r) => `${signedFmt(r.reer_z10, 2)}σ` },
          { key: "fisc", label: t("Bütçe", "Fiscal"), num: true, sortVal: (r) => r.fiscal_bal, cellClass: (r) => (r.fiscal_bal <= -6 ? "cell-neg" : ""), render: (r) => `${signedFmt(r.fiscal_bal, 1)}%` },
          { key: "ca", label: t("Cari", "CA"), num: true, sortVal: (r) => r.ca_gdp, cellClass: (r) => (r.ca_gdp <= -4 ? "cell-neg" : r.ca_gdp >= 0 ? "cell-pos" : ""), render: (r) => `${signedFmt(r.ca_gdp, 1)}%` },
          { key: "twin", label: t("İkiz", "Twin"), num: true, sortVal: (r) => r.twin_bal_gdp, cellClass: (r) => (r.twin_bal_gdp <= -8 ? "cell-neg" : ""), render: (r) => `<strong>${signedFmt(r.twin_bal_gdp, 1)}%</strong>` },
          { key: "debt", label: t("Borç", "Debt"), num: true, sortVal: (r) => r.debt_gdp, cellClass: (r) => (r.debt_gdp <= 35 ? "cell-pos" : r.debt_gdp >= 75 ? "cell-neg" : ""), render: (r) => `%${fmt(r.debt_gdp, 1)}` },
          { key: "gr", label: t("Büyüme", "Growth"), num: true, sortVal: (r) => r.gdp_growth, cellClass: (r) => (r.gdp_growth >= 3.5 ? "cell-pos" : r.gdp_growth < 1 ? "cell-warn" : ""), render: (r) => `%${fmt(r.gdp_growth, 1)}` }
        ]
      });
    };
    renderEmPeerTable();
    document.querySelectorAll("#emPeerFilterBar button").forEach((b) => b.addEventListener("click", () => {
      state.emPeerGroup = b.dataset.emg;
      document.querySelectorAll("#emPeerFilterBar button").forEach((x) => x.classList.toggle("active", x === b));
      renderEmPeerTable();
    }));

    // 8A. Macro Regime 4-Quadrant Scatter
    const regColMap = { goldilocks: "#0f766e", reflation: "#d97706", disinfl_slowdown: "#1d4ed8", stagflation: "#c8102e" };
    const regItems = DATA.countries.map((c) => ({
      code: c.code, name: c.name[state.lang],
      xVal: c.latest.cli, yVal: c.pm.cpi_target_gap,
      r: Math.max(7, Math.min(18, 5 + Math.sqrt(c.latest.gdp_usd_b / 150))),
      color: regColMap[c.pm.regime], highlight: c.code === "TUR",
      tipHtml: `<strong>${c.name[state.lang]} (${c.code})</strong><br>${t("Rejim", "Regime")}: <b>${t(c.pm.regime_tr, c.pm.regime_en)}</b><br>CLI: <b>${fmt(c.latest.cli, 1)}</b> · ${t("TÜFE − Hedef", "CPI − Target")}: <b>${signedFmt(c.pm.cpi_target_gap, 1)} p</b> (${t("TÜFE", "CPI")} %${fmt(c.latest.cpi, 1)})<br>${t("Varlık Tercihi", "Asset Bias")}: ${t(c.pm.asset_bias_tr, c.pm.asset_bias_en)}`
    }));
    const regSvg = C.renderScatter2D(document.getElementById("pmRegimeHost"), regItems, {
      minX: 98.5, maxX: 101.7, minY: -2.2, maxY: 5.5, pivotX: 100.0, pivotY: 1.2,
      xTicks: [98.6, 99.0, 99.5, 100.0, 100.5, 101.0, 101.5], yTicks: [-2, -1, 0, 1.2, 2.5, 4, 5.5],
      xFmt: (v) => fmt(v, 1), yFmt: (v) => signedFmt(v, 1) + "p",
      xLabel: t("OECD Bileşik Öncü Gösterge (CLI · 100 = Uzun Dönem Büyüme Trendi)", "OECD Composite Leading Indicator (CLI · 100 = Long-Run Growth Trend)"),
      yLabel: t("Enflasyon Sapması: TÜFE − Merkez Bankası Hedefi (puan)", "Inflation Gap: CPI minus Central Bank Target (pp)"),
      height: 410, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`),
      quads: [
        { pos: "br", title: t("GOLDILOCKS · Hisse & Kredi", "GOLDILOCKS · Equities & Credit"), fillLight: "rgba(15,118,110,0.08)", fillDark: "rgba(52,211,153,0.10)", textCol: "#0f766e", textColDark: "#34d399" },
        { pos: "tr", title: t("REFLASYON · Kısa Vade & Emtia", "REFLATION · Short Dur. & Comm."), fillLight: "rgba(180,83,9,0.07)", fillDark: "rgba(251,191,36,0.09)", textCol: "#b45309", textColDark: "#fbbf24" },
        { pos: "bl", title: t("DEZENFLASYON · Uzun Vade Tahvil", "DISINFLATION · Long Duration"), fillLight: "rgba(29,78,216,0.06)", fillDark: "rgba(96,165,250,0.09)", textCol: "#1d4ed8", textColDark: "#60a5fa" },
        { pos: "tl", title: t("STAGFLASYON · Defansif & Carry", "STAGFLATION · Defensive & Carry"), fillLight: "rgba(200,16,46,0.07)", fillDark: "rgba(239,68,86,0.11)", textCol: "#c8102e", textColDark: "#f87171" }
      ]
    });
    document.querySelector("#pmRegime [data-act='png']").addEventListener("click", () => C.exportSvgToPng(regSvg, "g20-makro-rejim-pusulasi", { title: t("G20 Makro Rejim & Varlık Sınıfı Pusulası (Aralık 2026)", "G20 Macro Regime & Asset Class Compass (Dec 2026)") }));

    // 8B. Political Cycle, Elections & Fiscal Credibility Sortable Table
    renderSortableTable(document.getElementById("pmPoliticsWrap"), {
      tableId: "pm_politics",
      rows: DATA.countries,
      rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 16)} ${c.name[state.lang]}</strong>` },
        { key: "cred", label: t("Kredibilite", "Credibility"), num: true, sortVal: (c) => c.pm.credibility_score, render: (c) => `<span class="pm-score-pill ${c.pm.credibility_score >= 75 ? "pm-high" : c.pm.credibility_score >= 55 ? "pm-mid" : "pm-low"}">${c.pm.credibility_score}</span>` },
        { key: "d25", label: t("25 Sapma", "25 Dev"), num: true, sortVal: (c) => c.fiscal_actuals.y2025_dev_pp, cellClass: (c) => (c.fiscal_actuals.y2025_dev_pp < -0.3 ? "cell-neg" : c.fiscal_actuals.y2025_dev_pp >= 0 ? "cell-pos" : ""), render: (c) => `${signedFmt(c.fiscal_actuals.y2025_dev_pp, 1)} p` },
        { key: "d26", label: t("26 Sapma", "26 Dev"), num: true, sortVal: (c) => c.fiscal_actuals.y2026_dev_pp, cellClass: (c) => (c.fiscal_actuals.y2026_dev_pp < -0.3 ? "cell-neg" : c.fiscal_actuals.y2026_dev_pp >= 0 ? "cell-pos" : ""), render: (c) => `${signedFmt(c.fiscal_actuals.y2026_dev_pp, 1)} p` },
        { key: "elec", label: t("Sıradaki Seçim / Takvim", "Next Election / Catalyst"), num: false, sortVal: (c) => c.pm.next_election_date || "9999-12-31", render: (c) => `<strong>${t(c.pm.next_election_tr, c.pm.next_election_en)}</strong>` },
        { key: "risk", label: t("Olay Riski", "Event Risk"), num: false, sortVal: (c) => ({ high: 3, medium: 2, low: 1 }[c.pm.election_risk_tier] || 1), render: (c) => electionRiskPill(c.pm.election_risk_tier) },
        { key: "note", label: t("Portföy & Politika Notu", "PM Policy Risk Note"), num: false, sortable: false, render: (c) => `<span style="white-space:normal;display:block;min-width:260px;font-size:.77rem;color:var(--ink-2);line-height:1.42">${t(c.pm.policy_risk_tr, c.pm.policy_risk_en)}</span>` }
      ]
    });

    root.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => navigate(`ulke/${b.dataset.jump}`)));
    document.getElementById("btnDlPmCsv").addEventListener("click", downloadPmCsv);
    document.getElementById("btnCopyPmLink").addEventListener("click", copyCurrentLink);
  }

  /* =========================================================================
     VIEW 3: ÜLKE KARNESİ (DIAGNOSIS BOX + YTD + HEALTH + CHARTS + TABLE)
     ========================================================================= */
  function renderCountryCard(root) {
    const c = getCountry(state.country), L = c.latest, fa = c.fiscal_actuals, ytd = fa.ytd, sov = c.sovereign;
    const rr = realRate(c), sp = spreadBps(c), ph = cyclePhase(c), lScore = leadingScore(c), pc = gdpPerCapita(c), rg = rMinusG(c);
    const fx = c.fx || { code: "USD", symbol: "$", annual_avg: {}, ytd_avg: 1, ytd_window: "", spot: 1, spot_date: DATA.meta.updated_at, spot_source: "USD" };
    const isNonUsd = fx.code !== "USD";
    const useLoc = isLocalCcy(c);
    const fx26 = (fx.annual_avg && fx.annual_avg["2026"]) || fx.spot || 1;
    const fxYtd = fx.ytd_avg || fx26;
    const fxSpot = fx.spot || fx26;
    const fxSpotSrcLbl = fx.spot_source === "SAMA Sabit Kur" ? t("SAMA Sabit Kur", "SAMA Peg") : fx.spot_source;
    const fxWaffleOpts = useLoc ? { rate: fx26, code: fx.code, symbol: fx.symbol } : null;
    // İtfa duvarının dolar tutarları program kuruyla türetildiyse geri çevirirken de o kur kullanılır
    const wallFx = c.maturity_wall.local_fx && c.maturity_wall.local_fx.currency === fx.code ? c.maturity_wall.local_fx : null;
    const fxWall = wallFx ? wallFx.rate : fxSpot;
    const wallLoc27 = c.maturity_wall.schedule[0].local && c.maturity_wall.schedule[0].local.currency === fx.code ? c.maturity_wall.schedule[0].local : null;
    const fxWallOpts = useLoc ? { rate: fxWall, code: fx.code, symbol: fx.symbol } : null;

    const expUsdB = (L.gdp_usd_b * L.exp_gdp) / 100;
    const execClamped = Math.min(100, Math.max(4, ytd.exec_pct));
    const paceClamped = Math.min(100, Math.max(0, ytd.pace_ref_pct));
    const overPace = ytd.exec_pct > ytd.pace_ref_pct + 4 && c.code !== "ARG";
    const diag = buildCountryDiagnosis(c);

    // YTD monetary display (Local official string vs exact BIS YTD-window average USD conversion)
    const ytdRevDisp = !useLoc && isNonUsd && ytd.rev_local_b !== undefined ? fmtMoneyB(ytd.rev_local_b / fxYtd) : ytd.rev_local;
    const ytdExpDisp = !useLoc && isNonUsd && ytd.exp_local_b !== undefined ? fmtMoneyB(ytd.exp_local_b / fxYtd) : ytd.exp_local;
    const ytdBalDisp = !useLoc && isNonUsd && ytd.bal_local_b !== undefined ? fmtMoneyB(ytd.bal_local_b / fxYtd, null, true) : ytd.bal_local;
    const ytdRevSub = !useLoc && isNonUsd
      ? `${ytd.rev_local} · ${t("YTD Kur", "YTD FX")} ${fmtFxRate(fxYtd)} (BIS)`
      : `${t("Genel devlet (IMF):", "Gen. govt (IMF):")} %${fmt(L.rev_gdp, 1)} GSYH`;
    const ytdExpSub = !useLoc && isNonUsd
      ? `${ytd.exp_local} · IMF %${fmt(L.exp_gdp, 1)} GSYH`
      : `${t("Genel devlet (IMF):", "Gen. govt (IMF):")} %${fmt(L.exp_gdp, 1)} GSYH`;
    const ytdBalSub = !useLoc && isNonUsd
      ? `${ytd.bal_local} · ${t("Faiz dışı:", "Primary:")} ${signedFmt(L.primary_bal, 1)}%`
      : `${t("Faiz dışı:", "Primary:")} ${signedFmt(L.primary_bal, 1)}% · <span class="rank-pill">${t("Denge Sırası", "Bal Rank")}: ${rankOf(c.code, (x) => x.latest.fiscal_bal, true)}</span>`;

    // Monetary KPI displays (Flows -> 2026 BIS Annual Avg; Stocks/Maturity Wall -> Live Official Spot)
    const defDisp = useLoc ? fmtMoneyB(L.defense_usd_b * fx26, fx) : fmtMoneyB(L.defense_usd_b);
    const totalExpDisp = useLoc ? fmtMoneyB(expUsdB * fx26, fx) : fmtMoneyB(expUsdB);
    const gdpDisp = useLoc ? fmtMoneyB(L.gdp_usd_b * fx26, fx) : fmtMoneyB(L.gdp_usd_b);
    const pcDisp = useLoc ? fmtPerCap(pc * fx26, fx) : fmtPerCap(pc);
    const resDisp = useLoc ? fmtMoneyB(L.reserves_b * fxSpot, fx) : `$${fmt(L.reserves_b, 1)} ${t("mr", "B")}`;
    const w27Disp = useLoc ? fmtMoneyB(wallLoc27 ? wallLoc27.principal_dom_b + wallLoc27.principal_fx_b : c.maturity_wall.wall_2027_b * fxWall, fx) : fmtMoneyB(c.maturity_wall.wall_2027_b);
    const ns27Disp = useLoc ? fmtMoneyB(c.maturity_wall.net_supply_2027_b * fxWall, fx, true) : fmtMoneyB(c.maturity_wall.net_supply_2027_b, null, true);

    const rDebtLow = rankOf(c.code, (x) => x.latest.debt_gdp, false);
    const rTaxHigh = rankOf(c.code, (x) => x.latest.tax_gdp, true);
    const rGfnHigh = rankOf(c.code, (x) => x.latest.gfn_gdp, true);
    const rBalHigh = rankOf(c.code, (x) => x.latest.fiscal_bal, true);

    const headlineTr = L.fiscal_bal >= 0
      ? `${c.name.tr} 2026'da +%${fmt(L.fiscal_bal, 1)} bütçe fazlası veriyor; brüt borç %${fmt(L.debt_gdp, 1)}, S&P notu ${sov.sp}`
      : `${c.name.tr} 2026'da GSYH'sinin ${trPctAcc(L.exp_gdp)} harcıyor; bütçe dengesi ${signedFmt(L.fiscal_bal, 1)}%, brüt borç %${fmt(L.debt_gdp, 1)}`;
    const headlineEn = L.fiscal_bal >= 0
      ? `${c.name.en} posts a +${fmt(L.fiscal_bal, 1)}% fiscal surplus in 2026; gross debt ${fmt(L.debt_gdp, 1)}%, S&P ${sov.sp}`
      : `${c.name.en} spends ${fmt(L.exp_gdp, 1)}% of GDP in 2026; fiscal balance ${signedFmt(L.fiscal_bal, 1)}%, gross debt ${fmt(L.debt_gdp, 1)}%`;

    const turBridgeHtml = c.code === "TUR" ? `
      <div class="bridge-card">
        <div>
          <h3 class="bridge-title">${flag("TUR", 19)} ${t("Türkiye İçin 64 Sayfalık Derin Analiz: Kamu Hesabı", "64-Page Deep Dive for Türkiye: Kamu Hesabı")}</h3>
          <p class="bridge-desc">${t("266 kurumun 11 aylık (Ocak–Kasım 2026) ödenek gerçekleşmeleri, Kasım kalibrasyonlu Aralık–Ocak 2027 aylık bütçe tahmin motoru, 81 il haritası ve KÖİ/TVF bilançoları için kardeş platforma geçin.", "Explore 266 ministries' Jan–Nov 2026 (11M) realizations, the Nov-calibrated Dec–Jan 2027 monthly budget forecast engine, 81-province maps, and PPP/SWF balance sheets on Kamu Hesabı.")}</p>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap">
          <a href="${DATA.meta.kamu_hesabi_url}karne.html" target="_blank" rel="noopener" class="pill-btn red">${t("Aylık Bütçe Karnesi ↗", "Monthly Scorecard ↗")}</a>
          <a href="${DATA.meta.kamu_hesabi_url}butce-tahmini.html" target="_blank" rel="noopener" class="pill-btn teal">${t("Bütçe Tahmin Motoru ↗", "Forecast Engine ↗")}</a>
          <a href="${DATA.meta.kamu_hesabi_url}borclanma.html" target="_blank" rel="noopener" class="pill-btn">${t("Borçlanma & İtfalar ↗", "Debt & Redemptions ↗")}</a>
        </div>
      </div>` : "";

    const heroCcyBoxHtml = `
      <div class="hero-ccy-box" id="fxBasisBar">
        <div class="hero-ccy-top">
          <span>${t("PARA BİRİMİ", "CURRENCY")}</span>
          <span class="hero-ccy-src">${isNonUsd ? `BIS + ${fxSpotSrcLbl}` : t("Baz Para Birimi", "Base Currency")} ${infoBadge("fx_method")}</span>
        </div>
        ${isNonUsd ? `
          <div class="hero-ccy-seg" id="ccyToggleSeg" role="group" aria-label="${t("Para birimi seçimi", "Currency selector")}">
            <button type="button" class="hero-ccy-btn ${useLoc ? "active" : ""}" data-ccy="local">${flag(c.code, 15)} ${t("Yerel", "Local")} (${fx.code})</button>
            <button type="button" class="hero-ccy-btn ${!useLoc ? "active" : ""}" data-ccy="usd">${flag("USA", 15)} USD ($)</button>
          </div>
          <div class="hero-ccy-rates">
            <strong>2026 Ort:</strong> ${fmtFxRate(fx26)} · <strong>YTD:</strong> ${fmtFxRate(fxYtd)} · <strong>Spot:</strong> ${fmtFxRate(fxSpot)} (${fmtCalDate(fx.spot_date)})
          </div>` : `
          <div class="hero-ccy-seg" role="group">
            <span class="hero-ccy-btn active" style="grid-column:1/-1;cursor:default">${flag("USA", 15)} USD ($) — ${t("Resmî Baz", "Official Base")}</span>
          </div>
          <div class="hero-ccy-rates">${t("Diğer 19 G20 ekonomisi BIS + ECB + TCMB kurlarıyla Yerel ↔ USD çevrilebilir.", "All other 19 G20 economies toggle Local ↔ USD via BIS + ECB + CBRT rates.")}</div>`}
      </div>`;

    root.innerHTML = `
      <div class="ic-print-header">
        <strong>${t("YATIRIM KOMİTESİ (IC) 1 SAYFA ÜLKE ÖZETİ", "INVESTMENT COMMITTEE (IC) 1-PAGE COUNTRY BRIEF")} · ${c.name[state.lang]} (${c.code}) · ${useLoc ? fx.code : "USD"}</strong>
        <span>G20 Kamu Hesabı · ${t(DATA.meta.updated_label_tr, DATA.meta.updated_label_en)} · mfgyatirim.github.io/g20-hesabi</span>
      </div>

      <section class="hero-head">
        <div class="country-hero-row">
          <div class="country-hero-main">
            <div class="hero-kicker">
              <span>${flag(c.code, 18)} ${c.name[state.lang].toUpperCase()} (${c.code})</span>
              <span>·</span><span>${c.centralBank[state.lang]}</span>
              <span>·</span><span class="rating-badge ${ratingClass(sov.rating_score)}">S&amp;P ${sov.sp} / ${sov.moodys}</span>
              <span>·</span>${pmScoreBadge(c)}
              <span>·</span>${regimePill(c.pm)}
            </div>
            <h1 class="editorial-h1">${t(headlineTr, headlineEn)}</h1>
          </div>
          ${heroCcyBoxHtml}
        </div>
        <div class="meta-actions">
          <select id="countryPicker" class="ui-select">${DATA.countries.map((x) => `<option value="${x.code}" ${x.code === c.code ? "selected" : ""}>${x.code} — ${x.name[state.lang]}</option>`).join("")}</select>
          <button class="pill-btn red" id="btnPrintIc">↓ ${t("Yatırım Komitesi (IC) 1 Sayfa Yazdır", "Print 1-Page IC Brief")}</button>
          <button type="button" class="pill-btn teal pdf-dl-btn" id="btnCountryPdf" data-pdf-export>↓ ${t("Tam Karne (PDF İndir)", "Full Dossier (Download PDF)")}</button>
          <button type="button" class="pill-btn" data-pdf-print title="${t("Sonsuz yakınlaştırmalı vektörel PDF için tarayıcı yazdırma penceresinde 'PDF olarak kaydet' seçin", "Choose 'Save as PDF' in print dialog for infinite-zoom vector PDF")}">↓ ${t("Yazdır (Vektörel PDF)", "Print (Vector PDF)")}</button>
          <button class="pill-btn teal" id="btnCompareThis">⇄ ${t("Diğer G20 ile Kıyasla", "Compare with G20")}</button>
          <button class="pill-btn" id="btnGoPm">${t("Portföy Masası →", "Portfolio Desk →")}</button>
          <button class="pill-btn" id="btnGoAct">${t("Tüm G20 Gerçekleşmeleri →", "All G20 Actuals →")}</button>
          <button class="pill-btn" id="btnCopyCountryLink">${t("Linki kopyala", "Copy link")}</button>
        </div>
      </section>

      <nav class="jump-strip" aria-label="${t("Karne bölümleri", "Dossier sections")}">
        <span class="context-label" style="margin-right:4px">${t("BÖLÜMLER:", "SECTIONS:")}</span>
        <a href="#secDiag">${t("Tek Bakışta Teşhis", "Fiscal Diagnosis")}</a>
        <a href="#secPmDossier">${t("Portföy Masası Özeti", "PM Risk & Carry")}</a>
        <a href="#secYtd">${t("Fiilî Gerçekleşme", "YTD Actuals")}</a>
        <a href="#secHealth">${t("Kamu Maliyesi Karnesi", "Fiscal Health")}</a>
        <a href="#secCofog">${t("Harcama Yapısı", "Spending Mix")}</a>
        <a href="#secCharts">${t("9 Yıllık Grafikler", "9-Year Charts")}</a>
        <a href="#secMaturityWall">${t("10Y İtfa Duvarı", "10Y Maturity Wall")}</a>
        <a href="#secAnnual">${t("2019–2027 Tablo", "2019–2027 Table")}</a>
      </nav>

      ${turBridgeHtml}

      <!-- Plain-Language 4-Signal Fiscal Diagnosis Box -->
      <section class="diag-box" id="secDiag">
        <div class="diag-head">
          <h2 class="diag-title">${t(`${c.name.tr} İçin Tek Bakışta Mali Teşhis`, `At-a-Glance Fiscal Diagnosis for ${c.name.en}`)}</h2>
          <div>${stressTierPill(c.stress.tier)}</div>
        </div>
        <div class="diag-grid">
          ${diag.items.map((it) => `<div class="diag-item"><span class="diag-lbl">${it.lbl}</span><div><span class="status-pill ${it.cls}">${it.tag}</span></div><span class="diag-detail">${it.detail}</span></div>`).join("")}
        </div>
        <p class="diag-summary">${diag.summary}</p>
      </section>

      <!-- Institutional Portfolio Manager Risk, Carry, Ownership & Leverage Strip -->
      <section class="pm-dossier-box" id="secPmDossier">
        <div class="diag-head">
          <h2 class="diag-title">${t(`${c.name.tr}: Portföy Masası Risk, Carry, Sahiplik & Kaldıraç Özeti`, `${c.name.en}: Portfolio Manager Risk, Carry, Ownership & Leverage Brief`)} ${infoBadge("pm_score", true)}</h2>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${pmTagsHtml(c.pm.tags)} ${electionRiskPill(c.pm.election_risk_tier)}</div>
        </div>
        <div class="pm-dossier-grid">
          <div class="pm-mini">
            <span class="pm-mini-k">${t("PM Skoru", "PM Score")}</span>
            <span class="pm-mini-v" style="color:${c.pm.pm_score >= 65 ? "var(--green)" : c.pm.pm_score < 50 ? "var(--red)" : "var(--teal)"}">${c.pm.pm_score} <span style="font-size:.76rem;color:var(--muted)">/ 100</span></span>
            <span class="pm-mini-s">${t("M:", "F:")}${c.pm.fiscal_sub} · ${t("D:", "E:")}${c.pm.external_sub} · ${t("P:", "M:")}${c.pm.monetary_sub} · ${t("B:", "G:")}${c.pm.growth_priv_sub}</span>
          </div>
          <div class="pm-mini">
            <span class="pm-mini-k">5Y CDS &amp; ${t("OLS Adil", "OLS Fair")}</span>
            <span class="pm-mini-v" style="color:${c.pm.cds_5y_bp >= 140 ? "var(--red)" : "var(--ink)"}">${c.pm.cds_5y_bp !== null ? c.pm.cds_5y_bp + " bp" : "NR"}</span>
            <span class="pm-mini-s">${c.pm.model_cds_bp ? `${t("Model:", "Fair:")} ${c.pm.model_cds_bp}bp (${c.pm.cds_diff_bp >= 0 ? "+" : ""}${c.pm.cds_diff_bp})` : "NR"} · 2s10s ${c.pm.curve.s2s10_bp >= 0 ? "+" : ""}${c.pm.curve.s2s10_bp}bp</span>
          </div>
          <div class="pm-mini">
            <span class="pm-mini-k">${t("Ex-Ante / Ex-Post Reel", "Ex-Ante / Ex-Post Real")}</span>
            <span class="pm-mini-v" style="color:${realRateExAnte(c) >= 2 ? "var(--green)" : "var(--ink)"}">${signedFmt(realRateExAnte(c), 1)}% <span style="font-size:.76rem;color:var(--muted)">/ ${signedFmt(realRate(c), 1)}%</span></span>
            <span class="pm-mini-s">${t("Ef.", "Eff.")} %${fmt(effRate(c), 2)} · 10Y ${t("UV Reel", "LT Real")} ${signedFmt(c.pm.real_10y_lt, 1)}% · Z ${c.pm.curve.y10_z10 !== null ? signedFmt(c.pm.curve.y10_z10, 1) + "σ" : "—"}</span>
          </div>
          <div class="pm-mini">
            <span class="pm-mini-k">${t("İkiz Denge & Rezerv", "Twin Bal & Buffer")}</span>
            <span class="pm-mini-v" style="color:${c.pm.twin_bal_gdp <= -6 ? "var(--red)" : c.pm.twin_bal_gdp >= 0 ? "var(--green)" : "var(--ink)"}">${signedFmt(c.pm.twin_bal_gdp, 1)}%</span>
            <span class="pm-mini-s">${fmt(c.pm.import_cover_mo, 1)} ${t("ay ith.", "mo imp.")} · ${c.pm.reserve_ccy ? t("Rezerv Para", "Res. Ccy") : (c.pm.res_st_debt_pct !== null ? `Rez/KV %${fmt(c.pm.res_st_debt_pct, 1)}` : "—")}</span>
          </div>
          <div class="pm-mini">
            <span class="pm-mini-k">${t("Toplam Borç (2024-Q4)", "Total Debt (2024-Q4)")}</span>
            <span class="pm-mini-v" style="color:${c.pm.total_econ_debt_gdp >= 280 ? "var(--red)" : c.pm.total_econ_debt_gdp <= 110 ? "var(--green)" : "var(--ink)"}">%${fmt(c.pm.total_econ_debt_gdp, 1)}</span>
            <span class="pm-mini-s">${t("Kamu24", "Pub24")} %${fmt(c.pm.pub_debt_2024, 1)} · HH %${fmt(c.pm.hh_debt_gdp, 0)} · ${t("Şrk", "Crp")} %${fmt(c.pm.corp_debt_gdp, 0)}</span>
          </div>
          <div class="pm-mini">
            <span class="pm-mini-k">${t("BIS REER Z10 & Dürtü", "BIS REER Z10 & Imp.")}</span>
            <span class="pm-mini-v" style="font-size:.94rem">${fmt(L.reer, 1)} <span style="font-size:.76rem;color:${L.reer_z10 <= -0.5 ? "var(--green)" : L.reer_z10 >= 0.8 ? "var(--amber)" : "var(--muted)"}">(Z ${signedFmt(L.reer_z10, 2)})</span></span>
            <span class="pm-mini-s">5Y ${signedFmt(L.reer_dev5_pct, 1)}% · ${t("Dürtü26:", "Imp26:")} ${signedFmt(c.pm.fiscal_impulse_2026, 2)}p</span>
          </div>
        </div>
        <div class="pm-dossier-foot-grid">
          <p class="diag-summary" style="margin:0"><strong>${t("Sıradaki Seçim / Siyasi Takvim:", "Next Election / Political Catalyst:")}</strong> ${t(c.pm.next_election_tr, c.pm.next_election_en)} — ${t(c.pm.policy_risk_tr, c.pm.policy_risk_en)}</p>
          <div>
            <div style="font-size:.67rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);margin-bottom:3px">${t("Kamu Borcu Yatırımcı Tabanı", "Sovereign Debt Investor Base")} ${infoBadge("investor_base")}</div>
            ${investorBarHtml(c.pm.investor_base, true)}
          </div>
        </div>
        <div class="provenance-foot">
          <span>${t("Veri Dönemleri:", "Data As-Of:")} IMF Eki 26 · BIS REER Eki 26 (${L.reer_sid || "BIS"}${L.reer_tcmb_nov26 ? ` · TCMB Kas 26 REK ${fmt(L.reer_tcmb_nov26, 2)}` : ""}) · BIS Kredi 2024-Q4 · ${L.reserves_date_tr ? t(L.reserves_date_tr, L.reserves_date_en) : t("Piyasa 11–14 Ara 26", "Market Dec 11–14, 26")}</span>
          <a href="#yontem" style="font-weight:600">${t(`Hücre Bazlı Kaynak & ${auditPassed()}/${auditChecks()} Denetim Raporu →`, `Cell-Level Provenance & ${auditPassed()}/${auditChecks()} Audit →`)}</a>
        </div>
      </section>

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
          <div class="actual-stat"><div class="actual-stat-lbl">${t("Fiilî Gelir", "Actual Revenue")}</div><div class="actual-stat-val" style="color:var(--teal)">${ytdRevDisp}</div><div class="actual-stat-sub">${ytdRevSub}</div></div>
          <div class="actual-stat"><div class="actual-stat-lbl">${t("Fiilî Harcama", "Actual Outlays")}</div><div class="actual-stat-val">${ytdExpDisp}</div><div class="actual-stat-sub">${ytdExpSub}</div></div>
          <div class="actual-stat"><div class="actual-stat-lbl">${t("Fiilî Bütçe Dengesi", "Actual Balance")}</div><div class="actual-stat-val" style="color:${L.fiscal_bal >= 0 ? "var(--green)" : "var(--red)"}">${ytdBalDisp}</div><div class="actual-stat-sub">${ytdBalSub}</div></div>
          <div class="actual-stat">
            <div class="actual-stat-lbl">${t("Bütçe Gerçekleşme Hızı", "Execution Pace")}</div>
            <div class="actual-stat-val" style="color:${overPace ? "var(--red)" : "var(--teal)"}">%${fmt(ytd.exec_pct, 1)}</div>
            <div class="exec-meter-wrap">
              <div class="exec-meter"><div class="exec-fill" style="width:${execClamped}%;background:${overPace ? "#c8102e" : "#0b5d63"}"></div><div class="exec-pace-mark" style="left:${paceClamped}%"></div></div>
              <div class="actual-stat-sub" style="margin-top:4px">${t("Takvim:", "Linear:")} %${fmt(ytd.pace_ref_pct, 1)} · <strong>5Y Med: %${fmt(ytd.med5_pct, 1)}</strong> (${signedFmt(ytd.dev_vs_med5_pp, 1)}p)</div>
            </div>
          </div>
        </div>
        ${fa.scope_note_tr ? `<div class="scope-note-pill" style="margin-bottom:8px"><strong>${t("Kapsam Ayrımı:", "Scope Distinction:")}</strong> ${t(fa.scope_note_tr, fa.scope_note_en)}</div>` : ""}
        <p class="actual-summary"><strong>${t("Resmî Gerçekleşme Özeti:", "Official Execution Summary:")}</strong> ${t(ytd.note_tr, ytd.note_en)}</p>
      </section>

      <!-- Core Public Finance Health Strip -->
      <section id="secHealth">
        <div class="grid-6">
          <div class="lead-tile" ${L.net_debt_note_tr ? `title="${t(L.net_debt_note_tr, L.net_debt_note_en)}"` : ""}><div class="lead-tile-top"><span>${t("Brüt / Net Borç", "Gross / Net Debt")} ${infoBadge("net_debt")}</span></div><div class="lead-tile-val" style="font-size:1.22rem;color:${L.debt_gdp >= 100 ? "var(--red)" : "var(--ink)"}">%${fmt(L.debt_gdp, 1)} <span style="font-size:.86rem;color:var(--teal)">/ ${L.net_debt_gdp !== null ? "%" + fmt(L.net_debt_gdp, 1) : "—"}</span></div><div class="lead-tile-foot">${L.hmb_eu_debt_gdp ? `HMB AB %${fmt(L.hmb_eu_debt_gdp, 1)} · ` : L.net_debt_basis === "imf_cash_net" ? `${t("Nakit-net", "Cash-net")} (${L.net_debt_src || "IMF"}) · ` : ""}<span class="rank-pill">${rDebtLow}</span></div></div>
          <div class="lead-tile" ${L.capb_note_tr ? `title="${t(L.capb_note_tr, L.capb_note_en)}"` : ""}><div class="lead-tile-top"><span>${L.capb_basis === "non_oil_gdp" ? t("Yapısal (Petrol Dışı)", "Non-Oil Structural") : t("Yapısal (CAPB)", "CAPB")} ${infoBadge("capb")}</span></div><div class="lead-tile-val" style="font-size:1.22rem;color:${L.capb_gdp !== null && L.capb_gdp < -2 ? "var(--red)" : "var(--teal)"}">${L.capb_gdp !== null ? signedFmt(L.capb_gdp, 1) + "%" : "—"}</div><div class="lead-tile-foot">${L.capb_basis === "non_oil_gdp" ? `${t("Petrol dışı GSYH (IMF)", "Non-oil GDP (IMF)")} · ` : ""}2025: <strong>${L.capb_2025 !== null ? signedFmt(L.capb_2025, 1) + "%" : "—"}</strong> · ${t("Dürtü:", "Imp:")} ${signedFmt(c.pm.fiscal_impulse_2026, 2)}p</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Vergi / GSYH", "Tax / GDP")} ${infoBadge("tax_gdp")}</span></div><div class="lead-tile-val" style="font-size:1.22rem">%${fmt(L.tax_gdp, 1)}</div><div class="lead-tile-foot">${t("Sıra:", "Rank:")} <span class="rank-pill">${rTaxHigh}</span> · ${L.tax_src.split(" ")[0]}</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Tahmini GFN*", "Est. GFN*")} ${infoBadge("gfn", true)}</span></div><div class="lead-tile-val" style="font-size:1.22rem;color:${L.gfn_gdp >= 20 ? "var(--red)" : "var(--ink)"}">%${fmt(L.gfn_gdp, 1)}</div><div class="lead-tile-foot">${t("Vade:", "Mat:")} ${fmt(sov.avg_maturity_yr, 1)}y · 12A %${fmt(c.stress.repricing_12m_pct, 0)}</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Mali Uyum (pb−pb*)", "Fiscal Gap (pb−pb*)")} ${infoBadge("fiscal_gap", true)}</span></div><div class="lead-tile-val" style="font-size:1.22rem;color:${L.fiscal_gap_pp < -0.5 ? "var(--red)" : "var(--green)"}">${signedFmt(L.fiscal_gap_pp, 1)} <span style="font-size:.82rem">p</span></div><div class="lead-tile-foot">${t("Denge:", "Stab:")} ${signedFmt(L.pb_star, 1)}% · ${t("Ef. r−g:", "Eff r−g:")} ${signedFmt(rg, 1)}p${typeof L.r_eff_gross === "number" && Math.abs(L.r_eff_gross - L.r_eff) >= 0.4 ? ` · ${t("Brüt r_eff", "Gross r_eff")}: %${fmt(L.r_eff_gross, 1)}` : ""} · 10Y−g: ${signedFmt(r10yMinusG(c), 1)}p</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Savunma", "Defense")} ${infoBadge("defense_nato")}</span></div><div class="lead-tile-val" style="font-size:1.22rem">%${fmt(L.defense_gdp, 2)}</div><div class="lead-tile-foot">~${defDisp} · ${L.defense_src}</div></div>
        </div>
      </section>

      <!-- COFOG Spending Composition + Core KPIs -->
      <section class="card" id="secCofog">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Kamu Harcaması Fonksiyonel Dağılımı (COFOG · 100 Kare = %100)", "Functional Public Spending Composition (COFOG · 100 Squares = 100%)")} ${infoBadge("cofog")}</h2>
            <p class="card-sub">${t(`2026 genel devlet harcaması: ~${totalExpDisp} (%${fmt(L.exp_gdp, 1)} GSYH) · Kilitli Pay (Faiz+Sosyal): %${L.rigid_share_pct} · Üretken Pay (Altyapı+Eğt+Sağlık): %${L.productive_share_pct}`, `2026 general govt outlays: ~${totalExpDisp} (${fmt(L.exp_gdp, 1)}% GDP) · Rigid Share: ${L.rigid_share_pct}% · Productive Share: ${L.productive_share_pct}%`)}</p>
          </div>
        </div>
        <div class="hero-split">
          <div><div class="waffle-grid" id="waffleGrid"></div><p style="font-size:.75rem;color:var(--muted);margin:10px 0 0;line-height:1.45">${t("Her kare toplam harcamanın %1'ini gösterir. Vurgulamak için satırların üzerine gelin.", "Each square equals 1% of public outlays. Hover legend items to highlight.")}</p></div>
          <div class="waffle-legend" id="waffleLegend"></div>
          <div class="kpi-stack">
            <div class="kpi-block">
              <div class="kpi-lbl">${t("Nominal GSYH & Kişi Başı", "Nominal GDP & Per Capita")} (${useLoc ? fx.code : "USD"})</div>
              <div class="kpi-val">${gdpDisp}</div>
              <div class="kpi-note">${t("Kişi başı:", "Per capita:")} <strong>${pcDisp}</strong> · ${t("Nüfus:", "Pop:")} ${fmt(c.pop_m, 1)} mn${L.ppp_world_share ? ` · PPP: %${fmt(L.ppp_world_share, 1)}` : ""}</div>
            </div>
            <div class="kpi-block">
              <div class="kpi-lbl">${t("Para Politikası & Efektif Fonlama", "Monetary Policy & Effective Funding")} ${infoBadge("effective_funding")}</div>
              <div class="kpi-val">%${fmt(effRate(c), 2)}</div>
              <div class="kpi-sub-pill" style="color:${realRateExAnte(c) >= 0 ? "var(--teal)" : "var(--red)"}">${t("Ex-Ante Reel", "Ex-Ante Real")}: ${signedFmt(realRateExAnte(c), 1)}% · Ex-Post: ${signedFmt(rr, 1)}%</div>
              <div class="kpi-note">${t(c.monetary.last_move_tr, c.monetary.last_move_en)} · ${t("12A Bekl.", "12M Exp.")}: %${fmt(L.cpi_exp_12m, 2)} (${t(L.cpi_exp_src_tr, L.cpi_exp_src_en)})</div>
            </div>
            <div class="kpi-block">
              <div class="kpi-lbl">${t("Tahvil Eğrisi & Dış Tamponlar", "Yield Curve & FX Buffers")}</div>
              <div class="kpi-val">10Y %${fmt(L.y10, 2)}</div>
              <div class="kpi-sub-pill" style="color:${sp < 0 ? "var(--red)" : "var(--teal)"}">10Y−2Y: ${sp >= 0 ? "+" : ""}${sp} bp</div>
              <div class="kpi-note">${t("Rezerv (WB/MB):", "Reserves:")} <strong>${resDisp}</strong>${useLoc ? ` <span style="opacity:.75">(Spot)</span>` : ""} · ${t("Cari:", "CA:")} ${signedFmt(L.ca_gdp, 1)}%</div>
            </div>
            <div class="kpi-block">
              <div class="kpi-lbl">${t("Öncü Döngü & Aktif Mali Kural", "Leading Cycle & Fiscal Rule")}</div>
              <div class="kpi-val" style="font-size:1.18rem">CLI ${fmt(L.cli, 1)} · PMI ${fmt(L.pmi, 1)}</div>
              <div class="kpi-sub-pill" style="color:${lScore >= 0 ? "var(--teal)" : "var(--red)"}">${t("Döngü Skoru:", "Cycle Score:")} ${lScore >= 0 ? "+" : ""}${lScore}</div>
              <div class="kpi-note">${t(sov.fiscal_rule_tr, sov.fiscal_rule_en)}</div>
            </div>
          </div>
        </div>
      </section>

      <div class="editorial-note" style="margin-bottom:18px"><strong>${t("Analist Değerlendirmesi:", "Analyst Assessment:")}</strong> ${c.notes[state.lang]}</div>

      <div id="secCharts">${renderUnitBarHtml(c)}</div>

      <div class="grid-2" id="secChartsGrid">
        <section class="card" id="ccFiscalCard"><div class="card-head"><div><h2 class="card-title">${t("Bütçe Dengesi: Gerçekleşme vs Hedef (2019–2027B)", "Fiscal Balance: Actual vs Plan (2019–2027B)")} ${infoBadge("y2026t")}</h2><p class="card-sub" id="ccFiscalSub"></p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccFiscalHost"></div><div class="chart-table-box" style="display:none"></div><div class="chart-footnote"><span>${t("Sarı eşkenarlar 2025 & 2026 başlangıç bütçe hedeflerini; çubuklar 2019–2025 IMF Fiscal Monitor kesinleşenleri ile 2026T (yıl sonu tahmini) ve 2027B bütçesini gösterir.", "Amber diamonds mark 2025 & 2026 initial budget plans; bars show 2019–2025 IMF FM actuals, 2026E full-year estimate & 2027B budget.")}</span></div></section>
        <section class="card" id="ccRevExpCard"><div class="card-head"><div><h2 class="card-title">${t("Kamu Geliri vs Kamu Harcaması (2019–2027B)", "Government Revenue vs Expenditure (2019–2027B)")}</h2><p class="card-sub" id="ccRevExpSub"></p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="chart-legend-bar"><span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ${t("Gelir", "Revenue")}</span><span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> ${t("Harcama", "Expenditure")}</span></div><div class="svg-host" id="ccRevExpHost"></div><div class="chart-table-box" style="display:none"></div></section>
        <section class="card" id="ccDebtCard"><div class="card-head"><div><h2 class="card-title">${t("Brüt Kamu Borç Stoku (2019–2027B)", "Gross Public Debt Trajectory (2019–2027B)")} ${infoBadge("debt_gdp")}</h2><p class="card-sub" id="ccDebtSub"></p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccDebtHost"></div><div class="chart-table-box" style="display:none"></div></section>
        <section class="card" id="ccPrimCard"><div class="card-head"><div><h2 class="card-title">${t("Faiz Dışı Denge & Brüt / Net Faiz Yükü (2019–2027B)", "Primary Balance & Gross / Net Interest (2019–2027F)")} ${infoBadge("primary_bal")}</h2><p class="card-sub">${t("GSYH'ye oran (%) — Faiz dışı disiplin vs borç faizi faturası", "% of GDP — Primary discipline vs sovereign interest bill")}</p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccPrimHost"></div><div class="chart-table-box" style="display:none"></div></section>
        <section class="card" id="ccMacroCard"><div class="card-head"><div><h2 class="card-title">${t("Büyüme, Enflasyon ve Politika Faizi (2019–2027B)", "Growth, Inflation & Policy Rate (2019–2027B)")}</h2><p class="card-sub">${t("Makro-parasal politika dengesi (%)", "Macro-monetary policy mix (%)")}</p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccMacroHost"></div><div class="chart-table-box" style="display:none"></div></section>
        <section class="card" id="ccCaCard"><div class="card-head"><div><h2 class="card-title">${t("Cari İşlemler Dengesi (2019–2027B)", "Current Account Balance (2019–2027B)")}</h2><p class="card-sub" id="ccCaSub"></p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccCaHost"></div><div class="chart-table-box" style="display:none"></div></section>
      </div>

      <!-- Country-Specific 10-Year Debt Maturity Wall (v8) -->
      <section class="card" id="secMaturityWall">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t(`${c.name.tr}: 10 Yıllık Borç İtfa Duvarı Takvimi (2027–2036)`, `${c.name.en}: 10-Year Sovereign Maturity Wall (2027–2036)`)} ${infoBadge("maturity_wall_10y")}</h2>
            <p class="card-sub">${t(c.maturity_wall.source_tr, c.maturity_wall.source_en)} · ${t("2027 Anapara:", "2027 Principal:")} <strong>${w27Disp}</strong> (%${fmt(c.maturity_wall.wall_2027_gdp_pct, 1)} GSYH) · ${t("3Y Yenileme:", "3Y Rollover:")} <strong>%${fmt(c.maturity_wall.wall_3y_debt_pct, 1)}</strong> · ${t("2027 Net Arz:", "2027 Net Supply:")} <strong>${ns27Disp}</strong>${useLoc ? ` · ${wallFx ? t(wallFx.label_tr, wallFx.label_en) : "Spot"} ${fmtFxRate(fxWall)} ${fx.code}` : ""}</p>
          </div>
          <div class="card-tools"><button class="pill-btn" id="btnCcWallPng">↓ PNG</button></div>
        </div>
        <div class="chart-legend-bar">
          <span class="lg-item"><span class="lg-dot" style="background:#1d4ed8"></span> ${t("Yurtiçi Anapara", "Local Principal")}</span>
          <span class="lg-item"><span class="lg-dot" style="background:#d97706"></span> ${t("Döviz Anapara", "FX Principal")}</span>
          <span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> ${t("Faiz Ödemesi", "Interest Bill")}</span>
          <span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ${t("Brüt Yeni Borçlanma (Kesikli)", "Gross Borrowing (Dashed)")}</span>
        </div>
        <div class="svg-host" id="ccWallHost"></div>
        <div class="chart-footnote"><span>${t(c.maturity_wall.note_tr, c.maturity_wall.note_en)}</span></div>
      </section>

      <section class="card" id="secAnnual">
        <div class="card-head">
          <div><h2 class="card-title">${t(`${c.name.tr}: 2019–2027 Yıllık Kesin Gerçekleşme & Tahmin Tablosu`, `${c.name.en}: 2019–2027 Annual Actuals & Forecast Table`)}</h2><p class="card-sub">${t("Tüm sütunlar tıklanarak sıralanabilir · IMF WEO & Fiscal Monitor (Eki 2026) · Resmî BIS Yıllık Ort. Kurları", "Click any column header to sort · IMF WEO & Fiscal Monitor (Oct 2026) · Official BIS Annual Avg FX")}</p></div>
          <div class="card-tools"><button class="pill-btn teal" id="btnDlCountryCsv">↓ CSV</button></div>
        </div>
        <div class="table-wrap" id="ccAnnualTable"></div>
      </section>
    `;

    root.querySelectorAll(".jump-strip a").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }));

    // Bind BOTH top-right hero & inline 9Y-chart Local <-> USD currency switchers (persisted + reflected in URL)
    const switchCountryCcy = (next, fromCharts = false) => {
      if (state.countryCcy === next && !(fromCharts && state.unit === "pct_gdp")) return;
      state.countryCcy = next;
      localStorage.setItem("g20_ccy", next);
      if (fromCharts && state.unit === "pct_gdp") {
        state.unit = "usd_b";
        localStorage.setItem("g20_unit", "usd_b");
      }
      history.replaceState(null, "", `#ulke/${c.code}?ccy=${next}`);
      renderApp({ preserveScroll: true, anchorSelector: fromCharts ? "#inlineCcySeg" : null });
      showToast(next === "local"
        ? t(`${c.name.tr}: Yerel para birimi (${fx.code}) görünümü — BIS yıllık ort. & Spot kur`, `${c.name.en}: Local currency (${fx.code}) view — BIS annual avg & Spot FX`)
        : t(`${c.name.tr}: USD ($) görünümü — resmî BIS dönem ort. kurlarıyla çevrildi`, `${c.name.en}: USD ($) view — converted via official BIS period-avg FX`));
    };
    root.querySelectorAll("#ccyToggleSeg button[data-ccy]").forEach((btn) =>
      btn.addEventListener("click", () => switchCountryCcy(btn.dataset.ccy, false))
    );
    root.querySelectorAll("#inlineCcySeg button[data-ccy]").forEach((btn) =>
      btn.addEventListener("click", () => switchCountryCcy(btn.dataset.ccy, true))
    );

    bindInlineUnitBar(root);
    C.renderWaffle(document.getElementById("waffleGrid"), document.getElementById("waffleLegend"), c.waffle, DATA.waffleCategories, L.exp_gdp, L.gdp_usd_b, state.lang, fxWaffleOpts);

    const yrs = DATA.meta.years;
    const fcIdx = yrs.indexOf(DATA.meta.forecast_from);
    const fxFlowHint = useLoc && (state.unit === "usd_b" || state.unit === "per_capita")
      ? ` · ${t("Her yıl kendi BIS yıllık ort. kuruyla", "Each year at its BIS annual avg FX")}`
      : "";

    const fiscS = transformSeries(c, "fiscal_bal", useLoc);
    document.getElementById("ccFiscalSub").textContent = `${t("Birim:", "Unit:")} ${fiscS.unit}${fxFlowHint}`;
    const tDots = state.unit === "pct_gdp" ? yrs.map((y) => (y === 2025 ? fa.y2025_budget : y === 2026 ? fa.y2026_budget : null)) : null;
    const fiscSvg = C.renderBarChart(document.getElementById("ccFiscalHost"), { labels: yrs, values: fiscS.values, targetDots: tDots, unit: fiscS.unit, diverging: true, posColor: "#0b5d63", negColor: "#c8102e", forecastFromIdx: fcIdx, dec: fiscS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccFiscalCard"), () => fiscSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Bütçe Dengesi", "Fiscal Balance")} (${fiscS.unit})`], rows: yrs.map((y, i) => [y, fiscS.values[i]]) }), `${c.code.toLowerCase()}-butce-dengesi`, { title: `${c.name[state.lang]}: ${t("Bütçe Dengesi (2019–2027B)", "Fiscal Balance")}`, sub: fiscS.unit });

    const revS = transformSeries(c, "rev_gdp", useLoc), expS = transformSeries(c, "exp_gdp", useLoc);
    document.getElementById("ccRevExpSub").textContent = `${t("Birim:", "Unit:")} ${revS.unit}${fxFlowHint}`;
    const revExpSvg = C.renderGroupedBarChart(document.getElementById("ccRevExpHost"), { labels: yrs, series: [{ name: t("Kamu Geliri", "Revenue"), color: "#0b5d63", values: revS.values }, { name: t("Kamu Harcaması", "Expenditure"), color: "#c8102e", values: expS.values }], unit: revS.unit, dec: revS.dec, lang: state.lang, forecastFromIdx: fcIdx });
    attachChartTools(document.getElementById("ccRevExpCard"), () => revExpSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Gelir", "Rev")} (${revS.unit})`, `${t("Harcama", "Exp")} (${expS.unit})`], rows: yrs.map((y, i) => [y, revS.values[i], expS.values[i]]) }), `${c.code.toLowerCase()}-gelir-harcama`, { title: `${c.name[state.lang]}: ${t("Gelir vs Harcama", "Revenue vs Expenditure")}`, sub: revS.unit });

    const debtS = transformSeries(c, "debt_gdp", useLoc);
    document.getElementById("ccDebtSub").textContent = `${t("Birim:", "Unit:")} ${debtS.unit}${fxFlowHint}`;
    const debtSvg = C.renderBarChart(document.getElementById("ccDebtHost"), { labels: yrs, values: debtS.values, unit: debtS.unit, color: "#c8102e", forecastFromIdx: fcIdx, dec: debtS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccDebtCard"), () => debtSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Brüt Borç", "Gross Debt")} (${debtS.unit})`], rows: yrs.map((y, i) => [y, debtS.values[i]]) }), `${c.code.toLowerCase()}-kamu-borcu`, { title: `${c.name[state.lang]}: ${t("Kamu Borç Stoku", "Public Debt")}`, sub: debtS.unit });

    const primSeries = [{ name: t("Faiz Dışı Denge", "Primary Balance"), shortName: t("F.Dışı", "Primary"), color: "#0b5d63", values: c.series.primary_bal }, { name: t("Brüt Faiz Gideri", "Gross Interest Paid"), shortName: t("Brüt Faiz", "Gross Int"), color: "#c8102e", values: c.series.gross_interest_gdp || c.series.interest_gdp }, { name: t("Net Faiz (IMF)", "Net Interest (IMF)"), shortName: t("Net Faiz", "Net Int"), color: "#64748b", dashed: true, values: c.series.interest_gdp }];
    const primSvg = C.renderLineChart(document.getElementById("ccPrimHost"), { labels: yrs, series: primSeries, unit: "% GSYH", dec: 1, lang: state.lang, refLine: 0, forecastFromIdx: fcIdx, height: 275 });
    attachChartTools(document.getElementById("ccPrimCard"), () => primSvg, () => ({ headers: [t("Yıl", "Year"), t("Faiz Dışı (%)", "Primary (%)"), t("Brüt Faiz (%)", "Gross Interest (%)"), t("Net Faiz (%)", "Net Interest (%)")], rows: yrs.map((y, i) => [y, c.series.primary_bal[i], (c.series.gross_interest_gdp || c.series.interest_gdp)[i], c.series.interest_gdp[i]]) }), `${c.code.toLowerCase()}-faiz-disi`, { title: `${c.name[state.lang]}: ${t("Faiz Dışı Denge & Brüt / Net Faiz Yükü", "Primary Balance & Gross / Net Interest")}` });

    const macroSeries = [{ name: t("Reel Büyüme", "Real Growth"), shortName: t("Büyüme", "Growth"), color: "#0b5d63", values: c.series.gdp_growth }, { name: t("TÜFE Enflasyon", "CPI Inflation"), shortName: t("TÜFE", "CPI"), color: "#c8102e", values: c.series.cpi }, { name: t("Politika Faizi", "Policy Rate"), shortName: t("Faiz", "Policy"), color: "#1d4ed8", values: c.series.policy_rate }];
    const macroSvg = C.renderLineChart(document.getElementById("ccMacroHost"), { labels: yrs, series: macroSeries, unit: "%", dec: 1, lang: state.lang, refLine: 0, forecastFromIdx: fcIdx, height: 275 });
    attachChartTools(document.getElementById("ccMacroCard"), () => macroSvg, () => ({ headers: [t("Yıl", "Year"), t("Büyüme %", "Growth %"), t("TÜFE %", "CPI %"), t("Faiz %", "Policy %")], rows: yrs.map((y, i) => [y, c.series.gdp_growth[i], c.series.cpi[i], c.series.policy_rate[i]]) }), `${c.code.toLowerCase()}-makro`, { title: `${c.name[state.lang]}: ${t("Büyüme, Enflasyon ve Politika Faizi", "Growth, CPI & Policy Rate")}` });

    const caS = transformSeries(c, "ca_gdp", useLoc);
    document.getElementById("ccCaSub").textContent = `${t("Birim:", "Unit:")} ${caS.unit}${fxFlowHint}`;
    const caSvg = C.renderBarChart(document.getElementById("ccCaHost"), { labels: yrs, values: caS.values, unit: caS.unit, diverging: true, posColor: "#0b5d63", negColor: "#d97706", forecastFromIdx: fcIdx, dec: caS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccCaCard"), () => caSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Cari Denge", "Current Account")} (${caS.unit})`], rows: yrs.map((y, i) => [y, caS.values[i]]) }), `${c.code.toLowerCase()}-cari-denge`, { title: `${c.name[state.lang]}: ${t("Cari Denge", "Current Account")}`, sub: caS.unit });

    // Country 10Y Maturity Wall Chart (USD or Live Official Spot Local Currency)
    const ccWallSvg = C.renderMaturityWall10Y(document.getElementById("ccWallHost"), c, state.lang, fxWallOpts);
    const btnCcWall = document.getElementById("btnCcWallPng");
    if (btnCcWall) btnCcWall.addEventListener("click", () => C.exportSvgToPng(ccWallSvg, `${c.code.toLowerCase()}-10y-itfa-duvari-${useLoc ? fx.code.toLowerCase() : "usd"}`, { title: `${c.name[state.lang]}: ${t("10 Yıllık Borç İtfa Duvarı (2027–2036)", "10-Year Maturity Wall (2027–2036)")} (${useLoc ? fx.code : "USD"})` }));

    // Annual GDP row (year-by-year BIS annual avg in Local mode vs USD billions)
    let gdpRow;
    if (useLoc) {
      const gdpLocB = c.series.gdp_usd_b.map((v, i) => v * ((fx.annual_avg && fx.annual_avg[String(yrs[i])]) || fxSpot));
      const maxLoc = Math.max(...gdpLocB);
      if (maxLoc >= 2500) {
        gdpRow = [t(`Nominal GSYH (${fx.code} tr)`, `Nominal GDP (${fx.code} T)`), gdpLocB.map((v) => +(v / 1000).toFixed(2)), maxLoc >= 20000 ? 1 : 2];
      } else {
        gdpRow = [t(`Nominal GSYH (${fx.code} mr)`, `Nominal GDP (${fx.code} B)`), gdpLocB.map((v) => +v.toFixed(1)), 0];
      }
    } else {
      gdpRow = [t("Nominal GSYH ($ mr)", "Nominal GDP ($B)"), c.series.gdp_usd_b, 0];
    }

    const annualRows = [
      gdpRow,
      [t("Reel GSYH Büyümesi (%)", "Real GDP Growth (%)"), c.series.gdp_growth, 1],
      [t("TÜFE Enflasyon (%)", "CPI Inflation (%)"), c.series.cpi, 1],
      [t("Politika Faizi (%)", "Policy Rate (%)"), c.series.policy_rate, 2],
      [t("Kamu Geliri (% GSYH)", "Govt Revenue (% GDP)"), c.series.rev_gdp, 1],
      [t("Kamu Harcaması (% GSYH)", "Govt Expenditure (% GDP)"), c.series.exp_gdp, 1],
      [t("Bütçe Dengesi (% GSYH)", "Fiscal Balance (% GDP)"), c.series.fiscal_bal, 1],
      [t("Faiz Dışı Denge (% GSYH)", "Primary Balance (% GDP)"), c.series.primary_bal, 1],
      [t("Brüt Faiz Gideri (% GSYH)", "Gross Interest Paid (% GDP)"), c.series.gross_interest_gdp || c.series.interest_gdp, 1],       [t("Net Faiz Yükü (% GSYH, IMF)", "Net Interest (% GDP, IMF)"), c.series.interest_gdp, 1],
      [t("Brüt Kamu Borcu (% GSYH)", "Gross Public Debt (% GDP)"), c.series.debt_gdp, 1],
      [t("Cari Denge (% GSYH)", "Current Account (% GDP)"), c.series.ca_gdp, 1]
    ];
    if (isNonUsd) {
      const fxRowVals = yrs.map((y) => (fx.annual_avg && fx.annual_avg[String(y)]) || fxSpot);
      const fxRowDec = fx26 >= 100 ? 1 : fx26 >= 10 ? 2 : 4;
      annualRows.push([t(`Resmî Yıllık Ort. Kur (1 USD = ${fx.code} · BIS)`, `Official Annual Avg FX (1 USD = ${fx.code} · BIS)`), fxRowVals, fxRowDec]);
    }
    const annWrap = document.getElementById("ccAnnualTable");
    annWrap.innerHTML = `<table class="g20-table"><thead><tr><th class="sticky-col">${t("Gösterge", "Indicator")}</th>${yrs.map((y, i) => `<th class="num">${y}${i === 7 ? "T" : i === 8 ? "B" : ""}</th>`).join("")}</tr></thead><tbody>${annualRows.map(([lbl, arr, dec]) => `<tr><td class="sticky-col"><strong>${lbl}</strong></td>${arr.map((v) => `<td class="num">${fmt(v, dec)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    attachSimpleTableSort(annWrap.querySelector("table"));

    document.getElementById("btnDlCountryCsv").addEventListener("click", () => {
      C.downloadCsv([t("Gösterge", "Indicator"), ...yrs.map((y, i) => `${y}${i === 7 ? "T" : i === 8 ? "B" : ""}`)], annualRows.map(([lbl, arr]) => [lbl, ...arr]), `${c.code.toLowerCase()}-2019-2027-${useLoc ? fx.code.toLowerCase() : "usd"}`);
      showToast(t("Ülke verisi CSV indirildi", "Country CSV downloaded"));
    });
    document.getElementById("countryPicker").addEventListener("change", (e) => navigate(`ulke/${e.target.value}`));
    document.getElementById("btnCompareThis").addEventListener("click", () => {
      if (!state.compareCodes.includes(c.code)) state.compareCodes = [c.code, ...state.compareCodes.slice(0, 3)];
      navigate("kiyasla");
    });
    document.getElementById("btnPrintIc").addEventListener("click", triggerIcPrint);
    document.getElementById("btnGoPm").addEventListener("click", () => navigate("portfoy"));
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
        <p class="hero-lead">${t("OECD Bileşik Öncü Göstergesi (CLI), 3 aylık ivme, imalat PMI, 10Y–2Y getiri eğrisi ve güncel politika faizlerinden hesaplanan reel faizler.", "Cyclical positioning via OECD CLI level & momentum, PMI, 10Y–2Y yield curves, and real rates computed from current policy rates.")}</p>         <div class="meta-actions">           <button type="button" class="pill-btn teal pdf-dl-btn" data-pdf-dl>↓ ${t("PDF İndir", "Download PDF")}</button>           <button type="button" class="pill-btn" data-pdf-print title="${t("Sonsuz yakınlaştırmalı vektörel PDF için tarayıcı yazdırma penceresinde 'PDF olarak kaydet' seçin", "Choose 'Save as PDF' in print dialog for infinite-zoom vector PDF")}">↓ ${t("Yazdır (Vektörel PDF)", "Print (Vector PDF)")}</button>         </div>       </section>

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
          <div class="card-head"><div><h2 class="card-title">${t("Bileşik Öncü Nabız Skoru", "Composite Leading Pulse Score")} ${infoBadge("lead_score", true)}</h2><p class="card-sub">${t("CLI (%45) + PMI (%35) + Getiri Eğrisi (%20) ağırlıklı skor", "Weighted CLI (45%) + PMI (35%) + Yield Curve (20%)")}</p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div>
          <div class="svg-host" id="pulseScoreHost"></div><div class="chart-table-box" style="display:none"></div>
        </section>

        <section class="card" id="realRateCard">
          <div class="card-head">
            <div>
              <h2 class="card-title">${state.realRateMode === "exante" ? t("Ex-Ante Reel Faiz — 12A Beklenen & Efektif Fonlama", "Ex-Ante Real Rate — 12M Expected & Effective Funding") : t("Ex-Post Reel Faiz — Efektif Fonlama & Gerçekleşen TÜFE", "Ex-Post Real Rate — Effective Funding & Realized CPI")} ${infoBadge(state.realRateMode === "exante" ? "real_rate_exante" : "real_rate", true)}</h2>
              <p class="card-sub">${state.realRateMode === "exante" ? t("Tam Fisher: Fiilî efektif fonlama faizi (ör. Türkiye %39 AOFM, Çin %1,50 7G repo) / 12 ay sonrası beklenen TÜFE", "Exact Fisher: Effective funding rate (e.g., Türkiye 39% AOFM, China 1.50% 7D repo) / 12M expected CPI") : t("Tam Fisher: Fiilî efektif fonlama faizi / Son gerçekleşen yıllık TÜFE (Kasım/Ekim 2026)", "Exact Fisher: Effective funding rate / Latest realized YoY CPI (Nov/Oct 2026)")}</p>
            </div>
            <div class="card-tools">
              <div class="segmented" id="cycleRealSeg">
                <button type="button" class="seg-btn ${state.realRateMode === "exante" ? "active" : ""}" data-rrm="exante">${t("Ex-Ante (12A)", "Ex-Ante (12M)")}</button>
                <button type="button" class="seg-btn ${state.realRateMode === "expost" ? "active" : ""}" data-rrm="expost">${t("Ex-Post", "Ex-Post")}</button>
              </div>
              <button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button>
            </div>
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

    const isCycleEA = state.realRateMode === "exante";
    const realItems = DATA.countries.map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`,
      value: isCycleEA ? realRateExAnte(c) : realRate(c),
      sub: `${t("Efektif", "Eff.")}: %${fmt(effRate(c), 2)} (${t("Manşet", "Head.")} %${fmt(c.latest.policy_rate, 2)}) · ${isCycleEA ? `${t("12A Bekl.", "12M Exp.")}: %${fmt(c.latest.cpi_exp_12m, 2)} (${t(c.latest.cpi_exp_src_tr, c.latest.cpi_exp_src_en)})` : `${t(c.latest.cpi_period_tr, c.latest.cpi_period_en)}: %${fmt(c.latest.cpi, 2)}`}`
    })).sort((a, b) => b.value - a.value);
    const realSvg = C.renderHorizontalBars(document.getElementById("realRateHost"), realItems, { unit: "%", dec: 1, lang: state.lang, diverging: true, signed: true, posColor: "#0b5d63", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    attachChartTools(document.getElementById("realRateCard"), () => realSvg, () => ({ headers: [t("Ülke", "Country"), isCycleEA ? t("Ex-Ante Reel (%)", "Ex-Ante Real (%)") : t("Ex-Post Reel (%)", "Ex-Post Real (%)")], rows: realItems.map((x) => [x.label, x.value]) }), `g20-reel-faiz-${state.realRateMode}`, { title: isCycleEA ? t("G20 Ex-Ante Reel Faiz — Efektif Fonlama / 12A Beklenen (%)", "G20 Ex-Ante Real Rate — Effective / 12M Expected (%)") : t("G20 Ex-Post Reel Faiz — Efektif Fonlama (%)", "G20 Ex-Post Real Rate — Effective (%)") });
    document.querySelectorAll("#cycleRealSeg button").forEach((b) => b.addEventListener("click", () => {
      if (state.realRateMode === b.dataset.rrm) return;
      state.realRateMode = b.dataset.rrm;
      renderApp({ preserveScroll: true, anchorSelector: "#cycleRealSeg" });
    }));

    root.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => navigate(`ulke/${b.dataset.jump}`)));
  }

  /* =========================================================================
     VIEW 5: ÇOKLU ÜLKE KIYASLA
     ========================================================================= */
  function renderCompareView(root) {
    const palette = ["#c8102e", "#0b5d63", "#1d4ed8", "#d97706"];
    const metrics = [
      { key: "fiscal_bal", info: "y2026t", label: t("Bütçe Dengesi", "Fiscal Balance") },
      { key: "debt_gdp", info: "debt_gdp", label: t("Brüt Kamu Borcu", "Gross Public Debt") },
      { key: "primary_bal", info: "primary_bal", label: t("Faiz Dışı Denge", "Primary Balance") },
      { key: "rev_gdp", info: "tax_gdp", label: t("Kamu Geliri", "Government Revenue") },
      { key: "exp_gdp", info: "spending_quality", label: t("Kamu Harcaması", "Government Expenditure") },
      { key: "gross_interest_gdp", info: "interest_rev", label: t("Brüt Faiz Gideri (% GSYH)", "Gross Interest Paid (% GDP)") },       { key: "interest_gdp", info: "net_interest", label: t("Net Faiz Yükü (% GSYH, IMF)", "Net Interest Burden (% GDP, IMF)") },
      { key: "gdp_growth", info: "gdp_growth", label: t("Reel GSYH Büyümesi", "Real GDP Growth") },
      { key: "cpi", info: "cpi", label: t("TÜFE Enflasyon", "CPI Inflation") },
      { key: "policy_rate", info: "real_rate", label: t("Politika Faizi", "Policy Rate") },
      { key: "gdp_usd_b", info: "gdp_growth", label: t("Nominal GSYH", "Nominal GDP") },
      { key: "ca_gdp", info: "ca_gdp", label: t("Cari Denge", "Current Account") },
      { key: "cli", info: "cli", label: t("Öncü Gösterge (CLI)", "Leading Indicator (CLI)") }
    ];
    const activeMetricObj = metrics.find((m) => m.key === state.compareMetric) || metrics[0];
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
          <button type="button" class="pill-btn teal" id="btnShareCmp">${t("Kıyaslama Linkini Kopyala", "Copy Shareable Link")}</button>           <button type="button" class="pill-btn teal pdf-dl-btn" data-pdf-dl>↓ ${t("PDF İndir", "Download PDF")}</button>           <button type="button" class="pill-btn" data-pdf-print title="${t("Sonsuz yakınlaştırmalı vektörel PDF için tarayıcı yazdırma penceresinde 'PDF olarak kaydet' seçin", "Choose 'Save as PDF' in print dialog for infinite-zoom vector PDF")}">↓ ${t("Yazdır (Vektörel PDF)", "Print (Vector PDF)")}</button>
        </div>
      </section>

      ${renderUnitBarHtml()}

      <section class="card" id="cmpCard">
        <div class="card-head">
          <div style="display:flex;flex-direction:column;gap:8px">
            <h2 class="card-title clickable-title">${t("Karşılaştırma:", "Comparison:")} ${activeMetricObj.label} ${infoBadge(activeMetricObj.info)}</h2>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
              <select id="cmpMetricSel" class="ui-select">${metrics.map((m) => `<option value="${m.key}" ${m.key === state.compareMetric ? "selected" : ""}>${m.label}</option>`).join("")}</select>
              ${[0, 1, 2, 3].map((idx) => `<select class="ui-select cmp-country-sel" data-slot="${idx}" style="border-left:4px solid ${palette[idx]}">${idx >= 2 ? `<option value="">— ${t("Yok", "None")} —</option>` : ""}${DATA.countries.map((x) => `<option value="${x.code}" ${state.compareCodes[idx] === x.code ? "selected" : ""}>${x.code} — ${x.name[state.lang]}</option>`).join("")}</select>`).join("")}
            </div>
          </div>
          <div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div>
        </div>
        <div class="svg-host" id="cmpChartHost"></div><div class="chart-table-box" style="display:none"></div>
      </section>

      <section class="card">
        <div class="card-head"><h2 class="card-title">${t("Seçili Ülkeler: Kamu Maliyesi, Gerçekleşme ve Stres Karnesi", "Selected Economies: Public Finance, Actuals & Stress Scorecard")}</h2></div>
        <div class="table-wrap" id="cmpScoreTable"></div>
      </section>
    `;

    bindInlineUnitBar(root);
    const selected = state.compareCodes.filter(Boolean).map((code, i) => ({ c: getCountry(code), color: palette[i] }));
    const yrs = DATA.meta.years;
    const fcIdx = yrs.indexOf(DATA.meta.forecast_from);
    const firstTrans = transformSeries(selected[0].c, state.compareMetric);
    const lineSeries = selected.map(({ c, color }) => ({ name: `${c.code} · ${c.name[state.lang]}`, shortName: c.code, color, values: transformSeries(c, state.compareMetric).values }));
    const cmpSvg = C.renderLineChart(document.getElementById("cmpChartHost"), { labels: yrs, series: lineSeries, unit: firstTrans.unit, dec: firstTrans.dec, lang: state.lang, height: 335, forecastFromIdx: fcIdx, refLine: state.compareMetric === "cli" ? 100 : (["fiscal_bal", "primary_bal", "ca_gdp"].includes(state.compareMetric) ? 0 : null) });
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
      [t("+100bp Faiz (3Y) / %20 Kur Şoku", "+100bp Rate (3Y) / 20% FX"), (c) => `+${fmt(c.stress.rate_shock_100bp_3y, 2)}% / +${fmt(c.stress.fx_shock_20pct, 1)}p`],
      [t("Vergi Yükü / Savunma (% GSYH)", "Tax / Defense (% GDP)"), (c) => `%${fmt(c.latest.tax_gdp, 1)} / %${fmt(c.latest.defense_gdp, 2)}`],
      [t("Kilitli Pay / Üretken Pay (%)", "Rigid / Productive Share (%)"), (c) => `%${c.latest.rigid_share_pct} / %${c.latest.productive_share_pct}`],
      [t("Efektif Fonlama / Ex-Ante / Ex-Post", "Eff. Funding / Ex-Ante / Ex-Post"), (c) => `%${fmt(effRate(c), 2)} · ${signedFmt(realRateExAnte(c), 1)}% / ${signedFmt(realRate(c), 1)}%`],
      [t("PM Skoru (/100) & Makro Rejim", "PM Score (/100) & Regime"), (c) => `${c.pm.pm_score}/100 · ${t(c.pm.regime_tr, c.pm.regime_en)}`],
      [t("5Y CDS / 10Y Reel Tahvil", "5Y CDS / 10Y Real Bond"), (c) => `${c.pm.cds_5y_bp !== null ? c.pm.cds_5y_bp + " bp" : "NR"} / ${signedFmt(c.pm.real_10y_yield, 1)}%`],
      [t("İkiz Denge / İthalat Karşılama", "Twin Balance / Import Cover"), (c) => `${signedFmt(c.pm.twin_bal_gdp, 1)}% / ${fmt(c.pm.import_cover_mo, 1)} ${t("ay", "mo")}`],
      [t("Toplam Ekonomi Borcu (BIS: Kamu+Özel)", "Total Economy Debt (BIS: Pub+Priv)"), (c) => `%${fmt(c.pm.total_econ_debt_gdp, 1)} (HH %${fmt(c.pm.hh_debt_gdp, 0)} · ${t("Şrk", "Crp")} %${fmt(c.pm.corp_debt_gdp, 0)})`]
    ];
    const cmpTblWrap = document.getElementById("cmpScoreTable");
    cmpTblWrap.innerHTML = `<table class="g20-table"><thead><tr><th class="sticky-col">${t("Gösterge", "Indicator")}</th>${selected.map(({ c, color }) => `<th class="num" style="border-top:3px solid ${color}">${flag(c.code, 16)} ${c.name[state.lang]}</th>`).join("")}</tr></thead><tbody>${scoreRows.map(([lbl, fn]) => `<tr><td class="sticky-col"><strong>${lbl}</strong></td>${selected.map(({ c }) => `<td class="num">${fn(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    attachSimpleTableSort(cmpTblWrap.querySelector("table"));

    const qs = `c=${state.compareCodes.filter(Boolean).join(",")}&m=${state.compareMetric}&u=${state.unit}`;
    history.replaceState(null, "", `#kiyasla?${qs}`);

    document.getElementById("cmpMetricSel").addEventListener("change", (e) => { state.compareMetric = e.target.value; renderApp({ preserveScroll: true, anchorSelector: "#cmpCard" }); });
    document.querySelectorAll(".cmp-country-sel").forEach((sel) => sel.addEventListener("change", () => { state.compareCodes[Number(sel.dataset.slot)] = sel.value; renderApp({ preserveScroll: true, anchorSelector: "#cmpCard" }); }));
    document.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => {
      const p = presets[Number(b.dataset.preset)];
      state.compareCodes = [...p.codes];
      state.compareMetric = p.m;
      renderApp({ preserveScroll: true, anchorSelector: "#cmpCard" });
    }));
    document.getElementById("btnShareCmp").addEventListener("click", copyCurrentLink);
  }

  /* =========================================================================
     VIEW 6: YÖNTEM, HÜCRE BAZLI VERİ DENETİMİ & SÖZLÜK
     ========================================================================= */
  // Betiğin yazdığı "en geç güncellenmesi gereken gün" (due) ziyaret anında bugünle karşılaştırılır
  function localToday() { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
  function overdueItems() {
    const today = localToday(), out = [];
    Object.values(DATA.meta.feeds || {}).forEach((f) => Object.values(f).forEach((x) => { if (x.due && today > x.due) out.push(x); if (x.hand_due && today > x.hand_due) out.push(x); }));
    return out;
  }
  function fmtMonthShort(ym) {
    const [y, m] = ym.split("-").map(Number);
    return `${t(["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"][m - 1], ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1])} ${y}`;
  }
  function renderMethodView(root) {
    const provLabels = {
      fiscal_imf: { tr: "Genel Devlet Bütçe, Borç & CAPB (2019–2027)", en: "General Govt Fiscal, Debt & CAPB (2019–2027)" },
      ytd_treasury: { tr: "2026 Yıl İçi (YTD) Hazine Gerçekleşmeleri", en: "2026 YTD National Treasury Outturns" },
      policy_rates: { tr: "Tarihsel (2019–2025) & Güncel Politika Faizleri", en: "Historical (2019–2025) & Live Policy Rates" },
      cpi_latest: { tr: "Güncel Aylık Enflasyon (TÜFE YoY)", en: "Latest Monthly Inflation (CPI YoY)" },
      reer_bis: { tr: "BIS Geniş REER & 10 Yıllık Z-Skoru (26 Ülke)", en: "BIS Broad REER & 10Y Z-Score (26 Economies)" },
      bis_total_credit: { tr: "Toplam Ekonomi Borcu (Kamu + Hanehalkı + Şirket)", en: "Total Economy Leverage (Public + HH + Corp)" },
      yields_cds: { tr: "Tahvil Getiri Eğrileri (2Y/5Y/10Y/30Y) & 5Y CDS", en: "Sovereign Yield Curves (2Y–30Y) & 5Y CDS" },
      tur_hmb_tcmb: { tr: "Türkiye HMB Borç Yapısı & TCMB Haftalık Rezerv", en: "Türkiye HMB Debt Profile & CBRT Weekly Reserves" },
      g4_liquidity: { tr: "G4 Merkez Bankası Bilançosu (Fed+ECB+BoJ+PBoC) & Brent", en: "G4 Central Bank Balance Sheets & Brent Crude" },
      maturity_wall: { tr: "10 Yıllık Ülke Borç İtfa Duvarı (2027–2036)", en: "10-Year Sovereign Debt Maturity Wall (2027–2036)" },
      budget_seasonality: { tr: "5 Yıllık Bütçe Mevsimsellik Sapması (2021–2025)", en: "5-Year Budget Seasonality Deviation (2021–2025)" },
      fx_rates: { tr: "Resmî Döviz Kurları (BIS Yıllık/Aylık Ort. + ECB/TCMB Spot)", en: "Official FX Rates (BIS Period Avg + ECB/CBRT Spot)" }
    };
    const provRows = Object.entries(DATA.meta.provenance || {}).map(([k, p]) => ({
      id: k,
      label: provLabels[k] ? t(provLabels[k].tr, provLabels[k].en) : k,
      ...p
    }));

    // Durum, verinin nasıl güncellendiğini ve otomatik kısmın yaşını gösterir; yaş ziyaret anında hesaplanır
    const provStatus = (p) => {
      if (p.mode !== "auto" && p.mode !== "mixed") return p.due && localToday() > p.due ? { cls: "st-slo", txt: t("🟠 Gecikti (elle girilir)", "🟠 Overdue (by hand)") } : { cls: "st-rec", txt: t("✍ Elle girilir", "✍ Entered by hand") };
      const [y, m, dd] = p.as_of.split("-").map(Number);
      const asOf = dd ? Date.UTC(y, m - 1, dd) : Date.UTC(y, m, 0); // yalnız ay verilmişse ay sonu
      const age = Math.floor((Date.now() - asOf) / 86400000);
      if (age > p.max_age_days) return { cls: "st-slo", txt: t(`🟠 Gecikti (${age} gün)`, `🟠 Overdue (${age} days)`) };
      return p.mode === "auto" ? { cls: "st-exp", txt: t("🟢 Otomatik", "🟢 Automatic") } : { cls: "st-exp", txt: t("🟢 Kısmen otomatik", "🟢 Partly automatic") };
    };

    const overdue = overdueItems();
    const feedCell = (x) => {
      if (!x) return "—";
      const today = localToday(), when = (iso) => (iso.length === 7 ? fmtMonthShort(iso) : fmtCalDate(iso));
      const line = (late, src, txt) => `<div>${late ? "🟠" : src ? "🟢" : "✍"} ${txt}${late ? ` <strong>${t("Gecikti", "Overdue")}</strong>` : ""}</div>`;
      const byHand = (d, exact) => `${when(d)}${exact === false ? t(" veya öncesi", " or earlier") : ""}`;
      const out = [];
      if (x.period || x.date) out.push(line(today > x.due, x.src, `${x.src ? `${x.src} · ` : ""}${x.period ? when(x.period) : byHand(x.date, x.exact)}`));
      if (x.hand) out.push(line(today > x.hand_due, false, `${x.auto ? `${x.hand.map((k) => k.slice(1) + "Y").join("/")}: ` : ""}${byHand(x.hand_date, x.hand_exact)}`));
      return out.join("");
    };

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">${t("BİRİNCİL KAYNAK DENETİMİ, VERİ DÖNEMLERİ & AÇIK VERİ", "PRIMARY-SOURCE AUDIT, DATA VINTAGES & OPEN DATA")}</div>
        <h1 class="editorial-h1">${t("Veri Kaynakları, Gösterge Bazlı Güncellik Matrisi ve Metodoloji", "Official Sources, Series-Level Provenance Matrix & Methodology")}</h1>
        <p class="hero-lead">${t("Her göstergenin kendi veri dönemi, birincil kaynağı, güncelleme sıklığı ve otomatik aritmetik doğrulama durumu ayrı ayrı belgelenir. Hiçbir hesaplamada farklı dönemli veriler sessizce birleştirilmez.", "Every indicator group's exact vintage, primary institution, release frequency, and automated arithmetic verification status is disclosed transparently — with zero silent period mixing.")}</p>         <div class="meta-actions">           <button type="button" class="pill-btn teal pdf-dl-btn" data-pdf-dl>↓ ${t("PDF İndir", "Download PDF")}</button>           <button type="button" class="pill-btn" data-pdf-print title="${t("Sonsuz yakınlaştırmalı vektörel PDF için tarayıcı yazdırma penceresinde 'PDF olarak kaydet' seçin", "Choose 'Save as PDF' in print dialog for infinite-zoom vector PDF")}">↓ ${t("Yazdır (Vektörel PDF)", "Print (Vector PDF)")}</button>         </div>       </section>

      <div class="audit-banner">
        <div>
          <strong>🟢 ${t(`Otomatik Veri Bütünlüğü Denetimi Geçti: ${auditPassed()} / ${auditChecks()} Kontrol · ${DATA.meta.audit?.errors ?? "—"} Hata · ${DATA.meta.audit?.warnings ?? "—"} Uyarı`, `Automated Data Integrity Audit Passed: ${auditPassed()} / ${auditChecks()} Checks · ${DATA.meta.audit?.errors ?? "—"} Errors · ${DATA.meta.audit?.warnings ?? "—"} Warnings`)}</strong>
          <div style="font-size:.77rem;color:var(--ink-2);margin-top:2px">${t("Kapsam: 180/180 ülke-yıl bütçe/faiz/faiz-dışı özdeşliği · 200 ülke-yıl 10Y itfa duvarı (canlı 465 CUSIP ABD + 5 resmî hazine) · 5Y bütçe mevsimsellik sapması · 2024-Q4 eş dönem BIS toplam borç · 26 ülke FRED BIS REER Z-skoru · 25 ülke OLS CDS (R²=0,885).", "Covers: 180/180 country-year fiscal identities · 200 country-year 10Y maturity wall (live 465-CUSIP USA + 5 Treasuries) · 5Y budget seasonality · Same-period 2024-Q4 BIS total debt · 26-economy FRED BIS REER Z-scores · 25-sovereign OLS CDS (R²=0.885).")}</div>
        </div>
        <span class="status-pill st-exp">${DATA.meta.version} · ${t(DATA.meta.updated_label_tr, DATA.meta.updated_label_en)}</span>
      </div>

      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Gösterge Grubu & Seri Bazında Veri Kaynağı, Dönem ve Doğrulama Matrisi", "Indicator-Group Provenance, Vintage & Verification Matrix")}</h2>
            <p class="card-sub">${t("Her veri katmanının son gerçekleşme tarihi farklıdır; bu tablo her serinin tarihini, nasıl güncellendiğini ve resmî bağlantısını gösterir. Elle girilen satırlar kaynaktan otomatik doğrulanmaz.", "Each data layer follows its own official release schedule; this table shows its date, how it is updated and the primary URL. Rows entered by hand are not checked against the source automatically.")}</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="g20-table wrap-table" id="provTable">
            <thead>
              <tr>
                <th class="sticky-col">${t("Veri Katmanı / Gösterge", "Data Layer / Indicator")}</th>
                <th>${t("Veri Dönemi (Güncellik)", "Data Vintage (As-Of)")}</th>
                <th>${t("Birincil Kaynak", "Primary Source")}</th>
                <th>${t("Tür", "Type")}</th>
                <th>${t("Sıklık", "Freq.")}</th>
                <th>${t("Durum", "Status")}</th>
              </tr>
            </thead>
            <tbody>
              ${provRows.map((p) => `
                <tr>
                  <td class="sticky-col"><strong>${p.label}</strong></td>
                  <td>${t(p.period_tr, p.period_en)}</td>
                  <td><a href="${p.url}" target="_blank" rel="noopener">${p.source} ↗</a></td>
                  <td><span class="status-pill st-rec">${t(p.kind_tr, p.kind_en)}</span></td>
                  <td>${t(p.freq_tr, p.freq_en)}</td>
                  <td><span class="status-pill ${provStatus(p).cls}">${provStatus(p).txt}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="card" id="feedCard">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Ülke Bazında Kaynak, Tarih ve Gecikme Durumu", "Source, Date & Overdue Status by Country")}</h2>
            <p class="card-sub">${t("🟢 resmî kaynaktan otomatik · ✍ elle girilir · 🟠 beklenen güncelleme günü geçti. Elle girilenlerde tarih, değerin siteye girildiği gündür; gözlem tarihi değildir.", "🟢 automatic from the official source · ✍ entered by hand · 🟠 the expected update date has passed. For hand-entered values the date is the day the value was entered, not the observation date.")} <strong>${overdue.length ? t(`Geciken kalem: ${overdue.length}`, `Overdue items: ${overdue.length}`) : t("Geciken kalem yok.", "Nothing is overdue.")}</strong>${(DATA.meta.source_failures || []).length ? `<br>${t("Son çalışmada yanıt vermeyen kaynaklar (eski değer korundu):", "Sources that did not respond in the last run (previous value kept):")} ${DATA.meta.source_failures.map((s) => s.replace(/[<>&]/g, "")).join(" · ")}` : ""}</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="g20-table wrap-table" id="feedTable">
            <thead><tr>
              <th class="sticky-col">${t("Ülke", "Country")}</th>
              <th>${t("Politika Faizi", "Policy Rate")}</th>
              <th>${t("Getiri Eğrisi", "Yield Curve")}</th>
              <th>${t("Enflasyon", "Inflation")}</th>
              <th>5Y CDS</th>
              <th>${t("Yıl İçi Bütçe", "YTD Budget")}</th>
            </tr></thead>
            <tbody>
              ${[...DATA.countries, ...DATA.em_peers].map((c) => { const f = DATA.meta.feeds[c.code] || {}; return `
                <tr>
                  <td class="sticky-col">${flag(c.code, 15)} <strong>${t(c.name.tr, c.name.en)}</strong></td>
                  <td>${feedCell(f.policy)}</td><td>${feedCell(f.yields)}</td><td>${feedCell(f.cpi)}</td><td>${feedCell(f.cds)}</td><td>${feedCell(f.ytd)}</td>
                </tr>`; }).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <div class="grid-2">
        <section class="card">
          <h2 class="card-title" style="margin-bottom:12px">${t("Birincil Resmî Veri Kaynakları", "Primary Official Data Sources")}</h2>
          <ul style="padding-left:18px;margin:0;line-height:1.85;font-size:.87rem">${DATA.meta.sources.map((s) => `<li><strong>${s.id}:</strong> <a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></li>`).join("")}</ul>
          <div class="editorial-note" style="margin-top:14px">
            <strong>${t("Genel Devlet vs Merkezi Bütçe & G20 Kapsam Şeffaflığı:", "General Government vs Central Budget & G20 Scope:")}</strong>
            ${t(DATA.meta.scope_note_tr, DATA.meta.scope_note_en)} ${t("Suudi Arabistan (MoF −%3,3→−%4,9 vs IMF −%6,5) ve Çin (NPC −%4,0 vs IMF −%8,0) gibi merkezi/genel devlet farkı yüksek ülkelerde iki kapsam açıkça ayrılır.", "Central vs general government divergences (e.g., Saudi Arabia MoF −3.3%→−4.9% vs IMF −6.5%, China NPC −4.0% vs IMF −8.0%) are explicitly flagged.")}
          </div>
        </section>
        <section class="card">
          <h2 class="card-title" style="margin-bottom:12px">${t("Otomatik Doğrulama Betiği & Açık Veri", "Automated Validation Suite & Open Data")}</h2>
          <p style="font-size:.87rem;color:var(--ink-2);margin-top:0">${t(`Her güncelleme sonrası aşağıdaki doğrulama betiği ${auditChecks()} kuralı (aritmetik özdeşlik, BIS/ECB/TCMB resmî kur serileri, 10Y itfa duvarı, 5Y mevsimsellik, eş dönem BIS borç, OLS model tutarlılığı, ABD/Türkiye birincil referansları) otomatik denetler.`, `Every data refresh is gated by a ${auditChecks()}-check validation suite covering arithmetic identities, BIS/ECB/CBRT official FX series, 10Y maturity walls, 5Y budget seasonality, same-period BIS debt, OLS model integrity, and primary-source benchmarks.`)}</p>
          <pre style="background:var(--surface-2);padding:11px 13px;border-radius:8px;overflow:auto;font-size:.79rem;font-family:var(--mono);border:1px solid var(--border)">node scripts/validate_g20.mjs</pre>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
            <button class="pill-btn teal" id="btnMethodLive">↻ ${t("Yayındaki Son Veriyi Yükle", "Load Latest Published Data")}</button>
            <button class="pill-btn" id="btnMethodJson">↓ g20_data.json</button>
            <button class="pill-btn" id="btnMethodCsv">↓ ${t("Tam Maliye Raporu (CSV)", "Full Fiscal Report (CSV)")}</button>
          </div>
        </section>
      </div>
      <section class="card">
        <h2 class="card-title" style="margin-bottom:14px">${t(`Kamu Maliyesi, Tahvil & Portföy Sözlüğü (${Object.keys(DATA.glossary).length + Object.keys(EXTRA_GLOSSARY).length} Terim · Sade Türkçe)`, `Public Finance, Fixed Income & PM Glossary (${Object.keys(DATA.glossary).length + Object.keys(EXTRA_GLOSSARY).length} Terms)`)}</h2>
        <div class="grid-2">${Object.entries({ ...DATA.glossary, ...EXTRA_GLOSSARY }).map(([k, g]) => `<div style="padding:12px 14px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"><div style="font-weight:700;margin-bottom:4px;color:var(--ink)">${state.lang === "tr" ? g.title_tr : g.title_en}</div><div style="font-size:.83rem;color:var(--ink-2)">${state.lang === "tr" ? g.body_tr : g.body_en}</div></div>`).join("")}</div>
      </section>
    `;
    attachSimpleTableSort(document.getElementById("provTable"));
    document.getElementById("btnMethodLive").addEventListener("click", loadPublishedData);
    document.getElementById("btnMethodJson").addEventListener("click", downloadFullJson);
    document.getElementById("btnMethodCsv").addEventListener("click", downloadActualsCsv);
  }

  /* ---------- Live IMF Sync & Downloads ---------- */
  // IMF sunucusu tarayıcıdan okumaya izin vermiyor (CORS). IMF verisini 2 saatte bir GitHub'daki betik çeker;
  // bu düğme o betiğin yayımladığı son dosyayı sayfayı yenilemeden yükler.
  async function loadPublishedData() {
    const stamp = () => t(DATA.meta.updated_label_tr, DATA.meta.updated_label_en);
    try {
      const res = await fetch(`data/g20_data.json?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const fresh = await res.json();
      if (!Array.isArray(fresh.countries) || fresh.countries.length !== DATA.countries.length) throw new Error("beklenmeyen veri");
      if (JSON.stringify(fresh) === JSON.stringify(DATA)) {
        showToast(t(`Zaten en güncel veriyi görüyorsun (${stamp()}).`, `You already have the latest data (${stamp()}).`));
        return;
      }
      Object.keys(DATA).forEach((k) => delete DATA[k]);
      Object.assign(DATA, fresh);
      renderApp({ preserveScroll: true });
      showToast(t(`Yeni veri yüklendi (${stamp()}).`, `New data loaded (${stamp()}).`));
    } catch (_err) {
      showToast(t(`Yeni veri alınamadı; sayfadaki veri ${stamp()} tarihli.`, `Could not load new data; this page shows data from ${stamp()}.`));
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
    const headers = ["ISO3", "Country", "SP_Rating", "GDP_USD_B", "Act2025", "Plan2026", "Track2026", "Dev2026_pp", "CAPB", "GrossDebt", "NetDebt", "GrossInterest_PctRev", "GrossInterest_PctGDP", "GFN", "FiscalGap_pp", "TaxToGDP", "Defense_PctGDP", "RigidShare_Pct", "ProdShare_Pct", "RateShock100bp_3Y", "FXShock20pct_pp", "PolicyRate", "CPI", "Growth"];
    const rows = DATA.countries.map((c) => [c.code, c.name[state.lang], c.sovereign.sp, c.latest.gdp_usd_b, c.fiscal_actuals.y2025_act.bal, c.fiscal_actuals.y2026_budget, c.fiscal_actuals.y2026_est, c.fiscal_actuals.y2026_dev_pp, c.latest.capb_gdp ?? "", c.latest.debt_gdp, c.latest.net_debt_gdp ?? "", c.latest.interest_rev, c.latest.gross_interest_gdp ?? "", c.latest.gfn_gdp, c.latest.fiscal_gap_pp, c.latest.tax_gdp, c.latest.defense_gdp, c.latest.rigid_share_pct, c.latest.productive_share_pct, c.stress.rate_shock_100bp_3y, c.stress.fx_shock_20pct, c.latest.policy_rate, c.latest.cpi, c.latest.gdp_growth]);
    C.downloadCsv(headers, rows, `g20-matris-${DATA.meta.updated_at}`);
    showToast(t("G20 matrisi CSV indirildi", "G20 matrix CSV downloaded"));
  }
  function downloadActualsCsv() {
    const headers = ["ISO3", "Country", "FiscalYear", "2024_Act", "2025_Plan", "2025_Act", "2026_Plan", "2026_Track", "2026_Dev_pp", "2027_Plan", "CAPB", "GrossDebt", "NetDebt", "GFN", "FiscalGap_pp", "TaxToGDP", "Defense_PctGDP", "RateShock100bp_3Y", "FXShock20pct_pp", "YTD_Period", "YTD_Rev", "YTD_Exp", "YTD_Bal", "Exec_Pct", "SP", "Moodys", "Fitch", "PrimarySourceURL"];
    const rows = DATA.countries.map((c) => {
      const fa = c.fiscal_actuals, s = c.sovereign, L = c.latest;
      return [c.code, c.name[state.lang], t(fa.fiscal_year_tr, fa.fiscal_year_en), fa.y2024_act.bal, fa.y2025_budget, fa.y2025_act.bal, fa.y2026_budget, fa.y2026_est, fa.y2026_dev_pp, fa.y2027_budget, L.capb_gdp ?? "", L.debt_gdp, L.net_debt_gdp ?? "", L.gfn_gdp, L.fiscal_gap_pp, L.tax_gdp, L.defense_gdp, c.stress.rate_shock_100bp_3y, c.stress.fx_shock_20pct, t(fa.ytd.period_tr, fa.ytd.period_en), fa.ytd.rev_local, fa.ytd.exp_local, fa.ytd.bal_local, fa.ytd.exec_pct, s.sp, s.moodys, s.fitch, fa.ytd.primary_url];
    });
    C.downloadCsv(headers, rows, `g20-kamu-maliyesi-gerceklesme-stres-${DATA.meta.updated_at}`);
    showToast(t("Tam maliye & stres CSV indirildi", "Full fiscal & stress CSV downloaded"));
  }
  function downloadPmCsv() {
    const headers = ["ISO3", "Country", "PM_Score", "Fiscal_30", "External_25", "Monetary_25", "GrowthPriv_20", "SP", "CDS_5Y_bp", "Model_CDS_bp", "CDS_Diff_bp", "HeadlinePolicy", "EffectiveFunding", "CPI_Latest", "CPI_Exp12M", "Real_ExAnte_Eff", "Real_ExPost_Eff", "Y2", "Y5", "Y10", "Y30", "S2s10s_bp", "Curve_2Y_Eff_bp", "Y10_Z10", "Real_10Y_LT_Pct", "Real_10Y_ExPost_Pct", "TwinBal_PctGDP", "BIS_REER_Oct26", "REER_Z10", "REER_5Y_Dev_Pct", "FiscalImpulse_2026", "ImportCover_Mo", "Res_ST_Debt_Pct", "PubDebt_2024", "HouseholdDebt_BIS24", "CorpDebt_BIS24", "TotalEconDebt_2024Q4", "ForeignHolder_Pct", "MacroRegime", "Credibility_100", "NextElection"];
    const rows = DATA.countries.map((c) => {
      const m = c.pm, L = c.latest;
      return [c.code, c.name[state.lang], m.pm_score, m.fiscal_sub, m.external_sub, m.monetary_sub, m.growth_priv_sub, c.sovereign.sp, m.cds_5y_bp ?? "NR", m.model_cds_bp ?? "", m.cds_diff_bp ?? "", L.policy_rate, effRate(c), L.cpi, L.cpi_exp_12m, realRateExAnte(c), realRate(c), L.y2, m.curve.y5 ?? "", L.y10, m.curve.y30 ?? "", m.curve.s2s10_bp ?? "", m.curve_2y_policy_bp ?? "", m.curve.y10_z10 ?? "", m.real_10y_lt, m.real_10y_expost, m.twin_bal_gdp, L.reer, L.reer_z10, L.reer_dev5_pct, m.fiscal_impulse_2026, m.import_cover_mo, m.reserve_ccy ? "ReserveCcy" : (m.res_st_debt_pct ?? ""), m.pub_debt_2024, m.hh_debt_gdp, m.corp_debt_gdp, m.total_econ_debt_gdp, m.investor_base ? m.investor_base.foreign : "", t(m.regime_tr, m.regime_en), m.credibility_score, t(m.next_election_tr, m.next_election_en)];
    });
    C.downloadCsv(headers, rows, `g20-portfoy-masasi-v6-${DATA.meta.updated_at}`);
    showToast(t("Portföy Masası CSV indirildi", "Portfolio Desk CSV downloaded"));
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
          sub: `YTD: ${c.fiscal_actuals.ytd.bal_local} · ${t("Borç", "Debt")}: %${fmt(c.latest.debt_gdp, 1)} · GFN: %${fmt(c.latest.gfn_gdp, 1)} · ${t("Savunma", "Def")}: %${fmt(c.latest.defense_gdp, 2)}`,
          go: () => navigate(`ulke/${c.code}`)
        });
      }
    });
    [
      { id: "genel", tr: "G20 Genel Bakış, Harita & Kritik Takvim", en: "G20 Overview, Map & Upcoming Calendar" },
      { id: "gerceklesme", tr: "Bütçe, YTD Gerçekleşmeler, Harcama Kalitesi & Stres", en: "Budgets, YTD Actuals, Spending Quality & Stress" },
      { id: "portfoy", tr: "Portföy Masası: 5Y CDS, Reel Carry, İkiz Açık, BIS Borç & Rejimler", en: "Portfolio Desk: 5Y CDS, Real Carry, Twin Deficits, BIS Debt & Regimes" },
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

  /* ---------- Universal Fullscreen Expand & Zoom Modal (v9) ---------- */
  let expandModalEl = null;
  let expandActive = null;
  let expandZoom = 100;

  function ensureExpandModal() {
    if (expandModalEl) return expandModalEl;
    expandModalEl = document.createElement("div");
    expandModalEl.id = "expandModal";
    expandModalEl.className = "expand-backdrop";
    expandModalEl.setAttribute("role", "dialog");
    expandModalEl.setAttribute("aria-modal", "true");
    expandModalEl.innerHTML = `
      <div class="expand-dialog">
        <div class="expand-head">
          <h3 class="expand-title" id="expandTitle"></h3>
          <div class="expand-ctrls">
            <button type="button" class="pill-btn" id="expZoomOut" aria-label="Küçült">−</button>
            <span class="expand-pct" id="expZoomPct">%100</span>
            <button type="button" class="pill-btn" id="expZoomIn" aria-label="Yakınlaştır">+</button>
            <button type="button" class="pill-btn" id="expZoomFit">${t("Sığdır", "Fit")}</button>
            <button type="button" class="pill-btn expand-close-btn" id="expClose">✕ ${t("Kapat", "Close")}</button>
          </div>
        </div>
        <div class="expand-body"><div class="expand-stage" id="expandStage"></div></div>
      </div>
    `;
    document.body.appendChild(expandModalEl);
    const applyZoom = () => {
      const st = document.getElementById("expandStage");
      if (!st) return;
      document.getElementById("expZoomPct").textContent = `%${expandZoom}`;
      st.style.width = expandZoom === 100 ? "100%" : `${expandZoom}%`;
      st.style.fontSize = expandZoom > 100 ? `${expandZoom}%` : "";
    };
    document.getElementById("expZoomIn").addEventListener("click", () => { expandZoom = Math.min(175, expandZoom + 25); applyZoom(); });
    document.getElementById("expZoomOut").addEventListener("click", () => { expandZoom = Math.max(75, expandZoom - 25); applyZoom(); });
    document.getElementById("expZoomFit").addEventListener("click", () => { expandZoom = 100; applyZoom(); });
    document.getElementById("expClose").addEventListener("click", closeExpandModal);
    expandModalEl.addEventListener("click", (e) => { if (e.target === expandModalEl) closeExpandModal(); });
    return expandModalEl;
  }

  function closeExpandModal() {
    if (!expandActive) return;
    const { el, ph } = expandActive;
    expandActive = null;
    if (ph && ph.parentNode) {
      ph.parentNode.insertBefore(el, ph);
      ph.remove();
    }
    if (expandModalEl) expandModalEl.classList.remove("open");
    document.body.style.overflow = "";
  }

  function openExpandModal(el, titleText) {
    if (!el) return;
    if (expandActive) closeExpandModal();
    ensureExpandModal();
    expandZoom = 100;
    document.getElementById("expandTitle").textContent = titleText || t("Tam Ekran Görünüm", "Fullscreen View");
    document.getElementById("expZoomPct").textContent = "%100";
    document.getElementById("expZoomFit").textContent = t("Sığdır", "Fit");
    document.getElementById("expClose").textContent = `✕ ${t("Kapat", "Close")}`;
    const ph = document.createElement("div");
    ph.className = "expand-ph";
    ph.style.height = `${Math.max(40, el.offsetHeight)}px`;
    el.parentNode.insertBefore(ph, el);
    const stage = document.getElementById("expandStage");
    stage.innerHTML = "";
    stage.style.width = "100%";
    stage.style.fontSize = "";
    stage.appendChild(el);
    expandActive = { el, ph };
    expandModalEl.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function extractCleanTitle(el) {
    if (!el) return "";
    const clone = el.cloneNode(true);
    clone.querySelectorAll(".info-btn, .calc-tag, button").forEach((x) => x.remove());
    return clone.textContent.replace(/\s+/g, " ").trim();
  }

  function attachExpandButtons(root) {
    if (!root) return;
    // 1. Add "⤢ Büyüt" button to every visual card's .card-tools
    root.querySelectorAll("section.card").forEach((card) => {
      if (card.dataset.expandCardBound) return;
      const visuals = card.querySelectorAll(".svg-host, .table-wrap, .map-layout, .waffle-grid");
      if (!visuals.length) return;
      const head = card.querySelector(":scope > .card-head");
      if (!head) return;
      card.dataset.expandCardBound = "1";
      let tools = head.querySelector(":scope > .card-tools");
      if (!tools) {
        tools = document.createElement("div");
        tools.className = "card-tools";
        head.appendChild(tools);
      }
      if (!tools.querySelector(".expand-btn")) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pill-btn expand-btn";
        btn.textContent = `⤢ ${t("Büyüt", "Expand")}`;
        btn.title = t("Tam ekranda büyüt ve incele", "Expand to fullscreen");
        btn.addEventListener("click", () => {
          const ttl = extractCleanTitle(head.querySelector(".card-title")) || t("Tam Ekran Görünüm", "Fullscreen View");
          openExpandModal(card, ttl);
        });
        tools.appendChild(btn);
      }

      // 2. For multi-visual cards (e.g. chart + table side-by-side or stacked), add a zero-overlap micro expand button above each visual
      if (visuals.length >= 2) {
        visuals.forEach((v) => {
          if (v.dataset.expandSubBound || v.closest(".chart-table-box") || v.classList.contains("map-layout") || !v.parentNode) return;
          v.dataset.expandSubBound = "1";
          const wrap = document.createElement("div");
          wrap.className = "expand-sub-wrap";
          const bar = document.createElement("div");
          bar.className = "expand-sub-bar";
          const isTbl = v.classList.contains("table-wrap");
          const cBtn = document.createElement("button");
          cBtn.type = "button";
          cBtn.className = "expand-corner-btn";
          cBtn.textContent = isTbl ? `⤢ ${t("Tabloyu Büyüt", "Expand Table")}` : `⤢ ${t("Grafiği Büyüt", "Expand Chart")}`;
          cBtn.setAttribute("aria-label", t("Bu görseli tam ekranda büyüt", "Expand this visual"));
          cBtn.title = t("Bu görseli tek başına tam ekranda büyüt", "Expand this visual fullscreen");
          const origParent = v.parentElement;
          v.parentNode.insertBefore(wrap, v);
          bar.appendChild(cBtn);
          wrap.appendChild(bar);
          wrap.appendChild(v);
          cBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const subHead = origParent ? origParent.querySelector("h3, h4, .sub-title") : null;
            const cardTit = extractCleanTitle(head.querySelector(".card-title"));
            const subTit = subHead ? extractCleanTitle(subHead) : "";
            const fallback = isTbl ? t("Tablo", "Table") : t("Grafik", "Chart");
            const ttl = subTit && subTit.length > 4 && subTit.length < 110 ? `${cardTit} — ${subTit}` : `${cardTit} — ${fallback}`;
            openExpandModal(v, ttl);
          });
        });
      }
    });
  }

  /* ---------- Routing & Chrome ---------- */
  function parseHash() {
    const full = (window.location.hash || "#genel").replace(/^#\/?/, "");
    const [pathPart, qsPart] = full.split("?");
    const [v, arg] = pathPart.split("/");
    if (v === "ulke") {
      state.view = "ulke";
      if (arg && DATA.countries.some((c) => c.code === arg.toUpperCase())) state.country = arg.toUpperCase();
      if (qsPart) {
        const sp = new URLSearchParams(qsPart);
        if (sp.get("ccy") === "local" || sp.get("ccy") === "usd") {
          state.countryCcy = sp.get("ccy");
          localStorage.setItem("g20_ccy", state.countryCcy);
        }
      }
    } else if (["genel", "gerceklesme", "portfoy", "dongu", "kiyasla", "yontem"].includes(v)) {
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
  function navigate(hash) { closeExpandModal(); window.location.hash = "#" + hash; }

  function renderChrome() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.lang = state.lang;
    const navMap = { genel: t("Genel Bakış", "Overview"), gerceklesme: t("Bütçe & Gerçekleşme", "Budgets & Actuals"), portfoy: t("Portföy Masası", "Portfolio Desk"), ulke: t("Ülke Karnesi", "Dossier"), dongu: t("Döngü", "Cycle"), kiyasla: t("Kıyasla", "Compare"), yontem: t("Yöntem", "Method") };
    document.querySelectorAll(".nav-btn[data-view]").forEach((b) => { b.textContent = navMap[b.dataset.view]; b.classList.toggle("active", state.view === b.dataset.view); });
    document.getElementById("brandTitle").textContent = t("G20 Kamu Hesabı", "G20 Public Finance");
    document.getElementById("brandSub").textContent = t("BÜTÇE, GERÇEKLEŞME & PORTFÖY", "BUDGETS, ACTUALS & PM DESK");
    document.getElementById("lblSearch").textContent = t("Ara", "Search");
    const lblPdf = document.getElementById("lblPdf");
    if (lblPdf) lblPdf.textContent = t("PDF İndir", "Download PDF");
    document.getElementById("btnLang").textContent = state.lang === "tr" ? "EN" : "TR";
    document.getElementById("btnTheme").textContent = state.theme === "dark" ? "☀" : "☾";

    const ribbon = document.getElementById("countryRibbon");
    ribbon.innerHTML = `<span class="ribbon-label">${t("G20:", "G20:")}</span>` + DATA.countries.map((c) => `<button type="button" class="country-chip ${state.view === "ulke" && state.country === c.code ? "active" : ""}" data-cc="${c.code}">${flag(c.code, 15)} ${c.name[state.lang]}</button>`).join("");
    ribbon.querySelectorAll("[data-cc]").forEach((b) => b.addEventListener("click", () => navigate(`ulke/${b.dataset.cc}`)));
  }

  function renderApp(opts = {}) {
    const preserve = Boolean(opts && opts.preserveScroll);
    const anchorSel = (opts && opts.anchorSelector) || null;
    const prevSy = preserve ? window.scrollY : 0;
    const prevAnchorEl = preserve && anchorSel ? document.querySelector(anchorSel) : null;
    const prevAnchorTop = prevAnchorEl ? prevAnchorEl.getBoundingClientRect().top : null;
    closeExpandModal();
    closePopover();
    if (window.G20ColTips) window.G20ColTips.hide();
    renderChrome();
    const root = document.getElementById("appRoot");
    if (state.view === "genel") renderOverview(root);
    else if (state.view === "gerceklesme") renderActualsView(root);
    else if (state.view === "portfoy") renderPortfolioDesk(root);
    else if (state.view === "ulke") renderCountryCard(root);
    else if (state.view === "dongu") renderCycleView(root);
    else if (state.view === "kiyasla") renderCompareView(root);
    else if (state.view === "yontem") renderMethodView(root);
    normalizeTrPct(root);
    if (window.G20ColTips) window.G20ColTips.attach(root, state.lang);
    attachExpandButtons(root);
    const htmlEl = document.documentElement;
    const prevBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = "auto";
    if (preserve) {
      let targetY = prevSy;
      if (anchorSel && prevAnchorTop !== null) {
        const newAnchorEl = document.querySelector(anchorSel);
        if (newAnchorEl) {
          targetY = window.scrollY + (newAnchorEl.getBoundingClientRect().top - prevAnchorTop);
        }
      }
      window.scrollTo({ top: Math.max(0, Math.round(targetY)), behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    htmlEl.style.scrollBehavior = prevBehavior;
  }

  function init() {
    parseHash();
    document.querySelectorAll(".nav-btn[data-view]").forEach((b) => b.addEventListener("click", () => {
      const v = b.dataset.view;
      navigate(v === "ulke" ? `ulke/${state.country}` : v);
    }));
    document.getElementById("btnLang").addEventListener("click", () => { state.lang = state.lang === "tr" ? "en" : "tr"; localStorage.setItem("g20_lang", state.lang); renderApp({ preserveScroll: true }); });
    document.getElementById("btnTheme").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; localStorage.setItem("g20_theme", state.theme); renderApp({ preserveScroll: true }); });
    document.getElementById("btnOpenSearch").addEventListener("click", openSearchModal);
    const btnExportPdf = document.getElementById("btnExportPdf");
    if (btnExportPdf) btnExportPdf.addEventListener("click", triggerFullPdfExport);
    document.addEventListener("click", (e) => {
      const pdfBtn = e.target.closest("[data-pdf-export], [data-pdf-dl]");
      if (pdfBtn) { e.preventDefault(); triggerFullPdfExport(); return; }
      const printBtn = e.target.closest("[data-pdf-print]");
      if (printBtn) { e.preventDefault(); triggerVectorPrint(false); return; }
      const btn = e.target.closest("[data-info]");
      if (btn) { e.stopPropagation(); openPopover(btn); return; }
      const titleEl = e.target.closest(".card-title, .diag-title");
      if (titleEl) {
        const innerInfo = titleEl.querySelector("[data-info]");
        if (innerInfo) { e.stopPropagation(); openPopover(innerInfo); return; }
      }
      if (!e.target.closest("#popover")) closePopover();
    });
    document.getElementById("popoverClose").addEventListener("click", closePopover);
    document.getElementById("searchModal").addEventListener("click", (e) => { if (e.target.id === "searchModal") closeSearchModal(); });
    document.getElementById("modalSearchInput").addEventListener("input", (e) => renderModalResults(e.target.value));
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearchModal(); }
      else if (e.key === "Escape") { closeExpandModal(); closeSearchModal(); closePopover(); }
    });
    window.addEventListener("hashchange", () => { parseHash(); renderApp(); });
    renderApp();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
