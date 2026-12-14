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
    realRateMode: "exante",
    compareCodes: ["TUR", "BRA", "ITA", "USA"],
    compareMetric: "fiscal_bal",
    // Persistent sort state per table ID
    sorts: {
      matrix: { key: "gdp_usd_b", dir: "desc" },
      actuals: { key: "dev26", dir: "asc" },
      spending: { key: "defense_gdp", dir: "desc" },
      stress: { key: "score", dir: "desc" },
      sovereign: { key: "rating", dir: "desc" },
      pm_screener: { key: "pm_score", dir: "desc" },
      pm_rates: { key: "cds_5y", dir: "desc" },
      pm_external: { key: "twin_bal", dir: "asc" },
      pm_totaldebt: { key: "total", dir: "desc" },
      pm_politics: { key: "cred", dir: "asc" }
    }
  };

  /* ---------- Utilities ---------- */
  const t = (tr, en) => (state.lang === "tr" ? tr : en);
  const fmt = (n, d = 1) => C.fmt(n, d, state.lang);
  const signedFmt = (n, d = 1) => C.signedFmt(n, d, state.lang);
  const flag = (code, size = 18) => (window.flagSvg ? window.flagSvg(code, size) : code);
  const getCountry = (code) => DATA.countries.find((c) => c.code === code) || DATA.countries[0];

  // Exact Fisher real rates anchored on EFFECTIVE funding rate (e.g., TUR 39.00% AOFM vs 36.00% headline; CHN 1.50% 7D repo vs 3.00% LPR)
  const effRate = (c) => (c.latest.effective_rate !== undefined ? c.latest.effective_rate : c.latest.policy_rate);
  const realRate = (c) => +((((1 + effRate(c) / 100) / (1 + c.latest.cpi / 100)) - 1) * 100).toFixed(2);
  const realRateExAnte = (c) => +((((1 + effRate(c) / 100) / (1 + (c.latest.cpi_exp_12m || c.latest.cpi) / 100)) - 1) * 100).toFixed(2);
  const activeRealRate = (c) => (state.realRateMode === "exante" ? realRateExAnte(c) : realRate(c));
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

  function triggerIcPrint() {
    document.body.classList.add("ic-print");
    const cleanup = () => document.body.classList.remove("ic-print");
    window.addEventListener("afterprint", cleanup, { once: true });
    setTimeout(() => window.print(), 40);
    setTimeout(cleanup, 4000);
  }

  function fmtCalDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    const mTr = ["", "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
    const mEn = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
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
  function closePopover() { document.getElementById("popover").classList.remove("open"); }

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
          <span class="lg-item"><span class="lg-hatch"></span> ${t("2026T (IMF Eki 26 / YTD Patika) & 2027B", "2026E (IMF Oct 26 / YTD Track) & 2027B")} ${infoBadge("y2026t")}</span>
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
      debt_gdp: { infoKey: "debt_gdp", label: t("Brüt Kamu Borcu (% GSYH)", "Gross Public Debt (% GDP)"), get: (c) => c.latest.debt_gdp, domain: [20, 150], stops: PAL_BAD_HIGH, fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`, lowLbl: t("Düşük (<%45)", "Low (<45%)"), highLbl: t("Yüksek (>%110)", "High (>110%)") },
      net_debt_gdp: { infoKey: "net_debt", label: t("Net Kamu Borcu (% GSYH)", "Net Public Debt (% GDP)"), get: (c) => c.latest.net_debt_gdp, domain: [10, 125], stops: PAL_BAD_HIGH, fmt: (v) => v === null ? "—" : `%${fmt(v, 1)}`, shortFmt: (v) => v === null ? "—" : `%${Math.round(v)}`, lowLbl: t("Düşük Net (<%30)", "Low Net (<30%)"), highLbl: t("Yüksek (>%100)", "High (>100%)") },
      fiscal_bal: { infoKey: "y2026t", label: t("Bütçe Dengesi 2026T (% GSYH)", "Fiscal Balance 2026E (% GDP)"), get: (c) => c.latest.fiscal_bal, domain: [-8.5, 0.5], stops: PAL_GOOD_HIGH, fmt: (v) => `${signedFmt(v, 1)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`, lowLbl: t("Geniş Açık", "Wide Deficit"), highLbl: t("Dengeli / Fazla", "Balanced / Surplus") },
      capb_gdp: { infoKey: "capb", label: t("Yapısal Denge — CAPB (% Pot. GSYH)", "Structural Balance — CAPB"), get: (c) => c.latest.capb_gdp, domain: [-5.5, 2.0], stops: PAL_GOOD_HIGH, fmt: (v) => v === null ? "—" : `${signedFmt(v, 1)}%`, shortFmt: (v) => v === null ? "—" : `${signedFmt(v, 1)}`, lowLbl: t("Yapısal Açık", "Structural Deficit"), highLbl: t("Yapısal Fazla", "Structural Surplus") },
      budget_dev: { infoKey: "budget_dev", isCalc: true, label: t("2026 Bütçe Sapması (puan)", "2026 Budget Deviation (pp)"), get: (c) => c.fiscal_actuals.y2026_dev_pp, domain: [-2.0, 0.9], stops: PAL_GOOD_HIGH, fmt: (v) => `${signedFmt(v, 2)} p`, shortFmt: (v) => `${signedFmt(v, 1)}p`, lowLbl: t("Hedef Aşımı", "Slippage"), highLbl: t("Hedeften İyi", "Beat Plan") },
      gfn_gdp: { infoKey: "gfn", isCalc: true, label: t("Brüt Finansman İhtiyacı — GFN (% GSYH)", "Gross Financing Needs — GFN"), get: (c) => c.latest.gfn_gdp, domain: [6, 30], stops: PAL_BAD_HIGH, fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`, lowLbl: t("Düşük (<%10)", "Low (<10%)"), highLbl: t("Yüksek (>%22)", "High (>22%)") },
      tax_gdp: { infoKey: "tax_gdp", label: t("Vergi Yükü / GSYH (OECD 2026)", "Tax-to-GDP Ratio (OECD 2026)"), get: (c) => c.latest.tax_gdp, domain: [12, 44], stops: ["#0f766e", "#2d8c7f", "#3b82f6", "#d97706", "#b80f2a"], fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`, lowLbl: t("Düşük (<%20)", "Low (<20%)"), highLbl: t("Yüksek (>%38)", "High (>38%)") },
      defense_gdp: { infoKey: "defense_nato", label: t("Savunma Harcaması (% GSYH — NATO/SIPRI)", "Defense Spending (% GDP — NATO/SIPRI)"), get: (c) => c.latest.defense_gdp, domain: [0.8, 5.5], stops: ["#0f766e", "#2d8c7f", "#d97706", "#dc4c3e", "#b80f2a"], fmt: (v) => `%${fmt(v, 2)}`, shortFmt: (v) => `%${fmt(v, 1)}`, lowLbl: t("Düşük (<%1,5)", "Low (<1.5%)"), highLbl: t("Yüksek (>%3)", "High (>3%)") },
      pm_score: { infoKey: "pm_score", isCalc: true, label: t("PM Bileşik Skoru (/100)", "PM Composite Score (/100)"), get: (c) => c.pm.pm_score, domain: [35, 76], stops: PAL_GOOD_HIGH, fmt: (v) => `${Math.round(v)} / 100`, shortFmt: (v) => `${Math.round(v)}`, lowLbl: t("Zayıf (<50)", "Weak (<50)"), highLbl: t("Güçlü (>65)", "Strong (>65)") },
      cds_5y: { infoKey: "cds_5y", label: t("5Y Ülke CDS Primi (bp)", "5Y Sovereign CDS (bps)"), get: (c) => c.pm.cds_5y_bp, domain: [12, 290], stops: PAL_BAD_HIGH, fmt: (v) => v === null ? "NR" : `${Math.round(v)} bp`, shortFmt: (v) => v === null ? "NR" : `${Math.round(v)}`, lowLbl: t("Düşük (<35 bp)", "Tight (<35 bp)"), highLbl: t("Yüksek (>140 bp)", "Wide (>140 bp)") },
      real_10y: { infoKey: "real_10y", isCalc: true, label: t("10Y Reel Tahvil Getirisi (%)", "10Y Real Bond Yield (%)"), get: (c) => c.pm.real_10y_yield, domain: [0, 8], stops: PAL_GOOD_HIGH, fmt: (v) => `${signedFmt(v, 1)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`, lowLbl: t("Düşük (<%1)", "Low (<1%)"), highLbl: t("Yüksek (>%4)", "High (>4%)") },
      twin_bal: { infoKey: "twin_deficit", isCalc: true, label: t("İkiz Denge: Bütçe + Cari (% GSYH)", "Twin Balance: Fiscal + CA (% GDP)"), get: (c) => c.pm.twin_bal_gdp, domain: [-11.5, 4.0], stops: PAL_GOOD_HIGH, fmt: (v) => `${signedFmt(v, 1)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`, lowLbl: t("Geniş İkiz Açık", "Wide Twin Deficit"), highLbl: t("İkiz Fazla", "Twin Surplus") },
      total_debt: { infoKey: "total_econ_debt", label: t("Toplam Ekonomi Borcu: Kamu+Özel (BIS)", "Total Economy Debt: Public+Private (BIS)"), get: (c) => c.pm.total_econ_debt_gdp, domain: [70, 345], stops: PAL_BAD_HIGH, fmt: (v) => `%${fmt(v, 1)}`, shortFmt: (v) => `%${Math.round(v)}`, lowLbl: t("Düşük (<%110)", "Low (<110%)"), highLbl: t("Yüksek (>%280)", "High (>280%)") },
      real_rate_exante: { infoKey: "real_rate_exante", isCalc: true, label: t("Ex-Ante Reel Faiz — 12A Beklenen (%)", "Ex-Ante Real Rate — 12M Expected (%)"), get: (c) => realRateExAnte(c), domain: [-1.5, 9.0], stops: PAL_GOOD_HIGH, fmt: (v) => `${signedFmt(v, 2)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`, tipExtra: (c) => `${t("Efektif", "Eff.")}: <b>%${fmt(effRate(c), 2)}</b>${Math.abs(effRate(c) - c.latest.policy_rate) >= 0.15 ? ` (${t("Manşet", "Head.")} %${fmt(c.latest.policy_rate, 2)})` : ""}<br>${t("12A Bekl.", "12M Exp.")}: <b>%${fmt(c.latest.cpi_exp_12m, 2)}</b> (${t(c.latest.cpi_exp_src_tr, c.latest.cpi_exp_src_en)})<br>Ex-Post (${t("Gerç.", "Real.")} %${fmt(c.latest.cpi, 2)}): <b>${signedFmt(realRate(c), 2)}%</b>`, lowLbl: t("Gevşek (<%0)", "Loose"), highLbl: t("Sıkı (>%5)", "Tight") },
      real_rate: { infoKey: "real_rate", isCalc: true, label: t("Ex-Post Reel Faiz — Efektif (%)", "Ex-Post Real Rate — Effective (%)"), get: (c) => realRate(c), domain: [-3, 8.5], stops: PAL_GOOD_HIGH, fmt: (v) => `${signedFmt(v, 2)}%`, shortFmt: (v) => `${signedFmt(v, 1)}`, tipExtra: (c) => `${t("Efektif", "Eff.")}: <b>%${fmt(effRate(c), 2)}</b>${Math.abs(effRate(c) - c.latest.policy_rate) >= 0.15 ? ` (${t("Manşet", "Head.")} %${fmt(c.latest.policy_rate, 2)})` : ""}<br>${t(c.latest.cpi_period_tr || "TÜFE", c.latest.cpi_period_en || "CPI")}: <b>%${fmt(c.latest.cpi, 2)}</b> · Ex-Ante: <b>${signedFmt(realRateExAnte(c), 2)}%</b>`, lowLbl: t("Gevşek (<%0)", "Loose"), highLbl: t("Sıkı (>%4,5)", "Tight") },
      cli: { infoKey: "cli", label: t("OECD Öncü Gösterge (CLI)", "OECD Leading Indicator (CLI)"), get: (c) => c.latest.cli, domain: [98.8, 101.4], stops: PAL_GOOD_HIGH, fmt: (v) => fmt(v, 1), shortFmt: (v) => fmt(v, 1), lowLbl: t("Trend Altı", "Below Trend"), highLbl: t("Genişleme", "Expanding") }
    };

    const mCfg = mapMetrics[state.mapMetric] || mapMetrics.debt_gdp;

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">
          <span>${t("BİRİNCİL KAYNAKLI G20 KAMU MALİYESİ GÖZLEMEVİ", "PRIMARY-SOURCE G20 PUBLIC FINANCE OBSERVATORY")}</span>
          <span>·</span>
          <span>${t("IMF FISCAL MONITOR · OECD 2026 · NATO/SIPRI · 20 ULUSAL HAZİNE", "IMF FISCAL MONITOR · OECD 2026 · NATO/SIPRI · 20 NATIONAL TREASURIES")}</span>
        </div>
        <h1 class="editorial-h1">${t(`G20'de 2026 bütçe hedefini ${slippedCount} ekonomi aştı; ortalama brüt borç %${fmt(avgDebt, 1)}, yıllık finansman ihtiyacı %${fmt(avgGfn, 1)}`, `${slippedCount} G20 economies overshot 2026 budget plans; average gross debt hits ${fmt(avgDebt, 1)}% with ${fmt(avgGfn, 1)}% GFN`)}</h1>
        <p class="hero-lead">${t("Yalnızca bütçe hedeflerini değil; IMF Fiscal Monitor, OECD Revenue Statistics 2026, NATO/SIPRI ve 20 ulusal hazinenin kesin gerçekleşmelerini, net borcu, yapısal dengeyi (CAPB), GFN'yi ve faiz/kur şoku hassasiyetini tek platformda inceleyin.", "Audited directly against IMF Fiscal Monitor, OECD 2026, NATO/SIPRI, and 20 national Treasuries — tracking actual fiscal realizations, Net Debt, CAPB, GFN, spending quality, and sovereign stress.")}</p>
        <div class="meta-actions">
          <span>${t("Doğrulama", "Audited")}: <strong>${t(DATA.meta.updated_label_tr, DATA.meta.updated_label_en)}</strong></span>
          <span>·</span>
          <button class="pill-btn red" id="btnGoActuals">${t("Bütçe, Gerçekleşme & Stres →", "Budgets, Actuals & Stress →")}</button>
          <button class="pill-btn teal" id="btnGoPortfolio">${t("Portföy Masası (CDS · Carry · Rejim) →", "Portfolio Desk (CDS · Carry · Regime) →")}</button>
          <button class="pill-btn" id="btnDlAllCsv">↓ ${t("Tam Matris (CSV)", "Full Matrix (CSV)")}</button>
          <button class="pill-btn" id="btnDlJson">↓ JSON</button>
          <button class="pill-btn" onclick="window.print()">↓ ${t("Yazdır (PDF)", "Print (PDF)")}</button>
          <button class="pill-btn" id="btnCopyLink">${t("Linki kopyala", "Copy link")}</button>
        </div>
      </section>

      <!-- 60 Saniyede G20: 3 Executive Story Cards -->
      <div class="story-grid">
        <button type="button" class="story-card accent-red" id="story1">
          <div>
            <div class="story-kicker">${t("1 · FİNANSMAN & FAİZ STRESİ", "1 · FINANCING & RATE STRESS")}</div>
            <h3 class="story-title">${t("ABD net faizi $1 trilyonu aştı; Brezilya (%31,8) ve ABD (%29,6) en yüksek yenileme duvarında", "US net interest tops $1T; Brazil (31.8%) & USA (29.6%) face the steepest GFN rollover walls")}</h3>
            <p class="story-body">${t("+100 bp kalıcı faiz şoku 3. yılda Brezilya'ya +0,71p, Japonya'ya +0,65p, ABD'ye +0,63p ek faiz faturası çıkarıyor.", "A +100 bps rate shock adds +0.71% GDP in Year-3 interest to Brazil, +0.65% to Japan, and +0.63% to the USA.")}</p>
          </div>
          <span class="story-cta">${t("Stres ve GFN analizini aç →", "Open stress & GFN analysis →")}</span>
        </button>

        <button type="button" class="story-card" id="story2">
          <div>
            <div class="story-kicker">${t("2 · BRÜT VS NET BORÇ GERÇEĞİ", "2 · GROSS VS NET DEBT REALITY")}</div>
            <h3 class="story-title">${t("Kanada'da brüt borç %115,6 ama net borç sadece %9,3; Güney Kore %47 → %7", "Canada's gross debt is 115.6% but net debt is just 9.3%; Korea drops 47% → 7%")}</h3>
            <p class="story-body">${t("Kamu finansal varlıkları düşüldüğünde Japonya %199 → %127'ye iner; buna karşın Fransa (%111,3) ve İtalya (%128,5) yüksek net borç taşıyor.", "Subtracting financial assets lowers Japan to 127% and Canada to 9.3%, while France (111.3%) and Italy (128.5%) carry steep net burdens.")}</p>
          </div>
          <span class="story-cta">${t("Brüt vs Net borç kıyaslamasına git →", "Compare Gross vs Net debt →")}</span>
        </button>

        <button type="button" class="story-card accent-amber" id="story3">
          <div>
            <div class="story-kicker">${t("3 · TÜRKİYE'NİN G20'DEKİ İKİ YÜZÜ", "3 · TÜRKIYE'S TWO FISCAL FACES")}</div>
            <h3 class="story-title">${t(`Borç (%${fmt(tur.latest.debt_gdp, 1)}) G20'nin en düşük 2.'si; ancak verginin %${fmt(tur.latest.interest_rev, 1)}'i faize gidiyor`, `Debt (${fmt(tur.latest.debt_gdp, 1)}%) is 2nd lowest in G20, yet ${fmt(tur.latest.interest_rev, 1)}% of taxes go to interest`)}</h3>
            <p class="story-body">${t("Oca–Eki 2026 harcaması 15,73 tr TL (%82,9), OECD vergi yükü %24,5, NATO savunma payı %2,85. Net borç (%18,3) düşük; kur şoku hassasiyeti (%55,2 döviz borç) izlenmeli.", "10M outlays TRY 15.73T (82.9%), OECD tax 24.5%, NATO defense 2.85%. Low net debt (18.3%), while FX debt share (55.2%) drives currency sensitivity.")}</p>
          </div>
          <span class="story-cta">${t("Türkiye G20 karnesini aç →", "Open Türkiye G20 dossier →")}</span>
        </button>
      </div>

      <!-- 4 Core KPI Tiles -->
      <div class="grid-4">
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("19 Ülke Toplam GSYH", "19-Nation Nominal GDP")}</span></div><div class="lead-tile-val">$${fmt(totalGdpT, 1)} ${t("tr", "T")}</div><div class="lead-tile-foot">${t("AB-27 çift sayımı hariç (IMF AB-27: $22,8 tr)", "Excl. EU double-counting (IMF EU-27: $22.8T)")}</div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("G20 Ort. Bütçe Dengesi", "G20 Avg. Fiscal Balance")} ${infoBadge("budget_dev")}</span></div><div class="lead-tile-val" style="color:var(--red)">${signedFmt(avgFisc26, 1)}%</div><div class="lead-tile-foot">${t("2025 Kesin:", "2025 Actual:")} <strong>${signedFmt(avgFisc25, 1)}%</strong> · ${t("Sapma:", "Slipped:")} <strong>${slippedCount}</strong> / ${t("İyi:", "Beat:")} <strong>${beatCount}</strong></div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("Ort. Brüt Borç & GFN", "Avg. Gross Debt & GFN")} ${infoBadge("gfn", true)}</span></div><div class="lead-tile-val">%${fmt(avgDebt, 1)}</div><div class="lead-tile-foot">${t("Ort. Yıllık GFN:", "Avg. Annual GFN:")} <strong>%${fmt(avgGfn, 1)}</strong></div></div>
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("Ort. Vergi Yükü / GSYH", "Avg. Tax-to-GDP")} ${infoBadge("tax_gdp")}</span></div><div class="lead-tile-val" style="color:var(--teal)">%${fmt(avgTax, 1)}</div><div class="lead-tile-foot">${t("OECD 2026 ort. %34,2 · Zirve: Fransa (%44,2)", "OECD 2026 avg 34.2% · Peak: France (44.2%)")}</div></div>
      </div>

      <!-- Natural Earth Choropleth World Map + Europe Zoom Inset -->
      <section class="card" id="mapCard">
        <div class="card-head">
          <div>
            <h2 class="card-title clickable-title" id="mapCardTitle" title="${t("Seçili göstergenin bilgi notunu açmak için tıklayın", "Click to view info note for the active indicator")}">${t("G20 Haritası:", "G20 Map:")} ${mCfg.label} ${infoBadge(mCfg.infoKey, !!mCfg.isCalc)}</h2>
            <p class="card-sub">${t("16 göstergeden birini seçin — başlığa veya (i) simgesine tıkladığınızda seçili göstergenin bilgi notu açılır. Karne için herhangi bir ülkeye tıklayın.", "Switch across 16 indicators — clicking the title or (i) badge opens the active indicator's info note. Click any country for its dossier.")}</p>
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
          <span>${t("Birincil Kaynaklar: IMF Fiscal Monitor & WEO (Eki 2026), OECD 2026, NATO/SIPRI 2026, Ulusal Hazineler.", "Primary Sources: IMF Fiscal Monitor & WEO (Oct 2026), OECD 2026, NATO/SIPRI 2026, National Treasuries.")}</span>
        </div>
      </section>

      <!-- NEW Upcoming Global Fiscal & Central Bank Calendar (Auto-filtered >= TODAY) -->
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
          <h3 class="bridge-title">${flag("TUR", 20)} ${t("Türkiye G20 Kıyaslama Özeti — Kamu Hesabı ile %100 Senkron", "Türkiye G20 Benchmark — 100% Synced with Kamu Hesabı")}</h3>
          <p class="bridge-desc">${t(`AB tanımlı brüt borç %${fmt(tur.latest.debt_gdp, 1)} (net %${fmt(tur.latest.net_debt_gdp, 1)}) · Oca–Eki 2026 harcaması 15,73 tr TL (%82,9), açık −2,32 tr TL · OECD vergi yükü %${fmt(tur.latest.tax_gdp, 1)} · NATO savunma %${fmt(tur.latest.defense_gdp, 2)} · Faiz/Vergi %${fmt(tur.latest.interest_rev, 1)} · TCMB 10 Ara PPK %${fmt(tur.latest.policy_rate, 1)}.`, `EU-defined debt ${fmt(tur.latest.debt_gdp, 1)}% (net ${fmt(tur.latest.net_debt_gdp, 1)}%) · 10M outlays TRY 15.73T (82.9%) · OECD tax ${fmt(tur.latest.tax_gdp, 1)}% · NATO defense ${fmt(tur.latest.defense_gdp, 2)}% · Interest/Tax ${fmt(tur.latest.interest_rev, 1)}% · CBRT ${fmt(tur.latest.policy_rate, 1)}%.`)}</p>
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
    document.querySelectorAll("#mapMetricBar button").forEach((b) => b.addEventListener("click", () => { state.mapMetric = b.dataset.mkey; renderOverview(root); }));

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
            <span class="status-pill ${ev.type === "monetary" ? "st-con" : "st-rec"}">${ev.type === "monetary" ? t("Merkez Bankası", "Central Bank") : t("Maliye / Bütçe", "Fiscal")}</span>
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
    document.getElementById("story2").addEventListener("click", () => { navigate("gerceklesme"); setTimeout(() => { const el = document.getElementById("grossNetCard"); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 120); });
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
        { key: "capb", label: "CAPB", num: true, sortVal: (c) => c.latest.capb_gdp, cellClass: (c) => (c.latest.capb_gdp !== null && c.latest.capb_gdp < -3 ? "cell-neg" : c.latest.capb_gdp !== null && c.latest.capb_gdp > 0 ? "cell-pos" : ""), render: (c) => (c.latest.capb_gdp !== null ? `${signedFmt(c.latest.capb_gdp, 1)}%` : "—") },
        { key: "dev26", label: t("Sapma", "Dev."), num: true, sortVal: (c) => c.fiscal_actuals.y2026_dev_pp, cellClass: (c) => (c.fiscal_actuals.y2026_dev_pp < -0.25 ? "cell-neg" : c.fiscal_actuals.y2026_dev_pp >= 0 ? "cell-pos" : ""), render: (c) => signedFmt(c.fiscal_actuals.y2026_dev_pp, 1) },
        { key: "debt_gdp", label: t("Brüt Borç", "Gross Debt"), num: true, sortVal: (c) => c.latest.debt_gdp, cellClass: (c) => (c.latest.debt_gdp >= 100 ? "cell-neg" : c.latest.debt_gdp <= 45 ? "cell-pos" : ""), render: (c) => `${fmt(c.latest.debt_gdp, 1)}%` },
        { key: "net_debt", label: t("Net Borç", "Net Debt"), num: true, sortVal: (c) => c.latest.net_debt_gdp, cellClass: (c) => (c.latest.net_debt_gdp !== null && c.latest.net_debt_gdp >= 90 ? "cell-neg" : c.latest.net_debt_gdp !== null && c.latest.net_debt_gdp <= 35 ? "cell-pos" : ""), render: (c) => (c.latest.net_debt_gdp !== null ? `${fmt(c.latest.net_debt_gdp, 1)}%` : "—") },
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
          <button class="pill-btn" onclick="window.print()">↓ ${t("Raporu Yazdır (PDF)", "Print Report (PDF)")}</button>
        </div>
      </section>

      <!-- In-Page Jump Strip for Effortless Navigation -->
      <nav class="jump-strip" aria-label="${t("Rapor bölümleri", "Report sections")}">
        <span class="context-label" style="margin-right:4px">${t("BÖLÜMLER:", "SECTIONS:")}</span>
        <a href="#actualsTableCard">${t("20 Ülke YTD Gerçekleşmeleri", "20-Country YTD Actuals")}</a>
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
        <div class="lead-tile"><div class="lead-tile-top"><span>${t("Yüksek GFN Duvarı (≥%20)", "High GFN Wall (≥20%)")} ${infoBadge("gfn", true)}</span></div><div class="lead-tile-val" style="color:var(--red)">${highGfnCount} <span style="font-size:.95rem;color:var(--muted)">/ 20</span></div><div class="lead-tile-foot">${t("BRA (%31,8), USA (%29,6), CHN (%23,4), JPN (%23,1), ITA (%22,6)", "BRA (31.8%), USA (29.6%), CHN (23.4%), JPN (23.1%), ITA (22.6%)")}</div></div>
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
            <div><h2 class="card-title">${t("Brüt Finansman İhtiyacı — GFN (% GSYH)", "Gross Financing Needs — GFN (% GDP)")} ${infoBadge("gfn", true)}</h2><p class="card-sub">${t("Yıllık bütçe açığı + vadesi dolan borç yenileme duvarı", "Annual fiscal deficit + maturing debt rollover wall")}</p></div>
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
          <div><h2 class="card-title">${t("Borç Sürdürülebilirliği Matrisi: (r − g) vs Faiz Dışı Denge", "Debt Sustainability Matrix: (r − g) vs Primary Balance")} ${infoBadge("r_minus_g_matrix", true)}</h2><p class="card-sub">${t("Yatay eksen: 10Y tahvil faizi − nominal büyüme · Dikey eksen: Faiz dışı denge (% GSYH) · Daire boyutu: Kamu borcu", "X-axis: 10Y yield minus nominal growth · Y-axis: Primary balance (% GDP) · Bubble size: Gross debt")}</p></div>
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
      if (state.actualFilter === "SLIP") list = list.filter((c) => c.fiscal_actuals.y2026_dev_pp < -0.1);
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
            { key: "exec", label: t("Gerç. Hızı", "Exec %"), num: true, sortVal: (c) => c.fiscal_actuals.ytd.exec_pct, render: (c) => `<strong>%${fmt(c.fiscal_actuals.ytd.exec_pct, 1)}</strong> <span style="font-size:.71rem;color:var(--muted)">(${c.fiscal_actuals.ytd.bal_local})</span>` },
            { key: "src", label: t("Kaynak", "Source"), num: false, sortable: false, render: (c) => `<a href="${c.fiscal_actuals.ytd.primary_url}" target="_blank" rel="noopener" class="source-badge" onclick="event.stopPropagation()">${t("Resmî", "Official")} ↗</a>` }
          ]
        });
      }
    };
    renderActualsContent();

    document.getElementById("cardSortSel").addEventListener("change", (e) => { state.actualCardSort = e.target.value; renderActualsContent(); });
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

    const capbItems = DATA.countries.filter((c) => c.latest.capb_gdp !== null).map((c) => ({ code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.latest.capb_gdp, sub: `${t("2025 CAPB", "2025 CAPB")}: ${c.latest.capb_2025 !== null ? signedFmt(c.latest.capb_2025, 1) + "%" : "—"} · ${t("Manşet", "Headline")}: ${signedFmt(c.latest.fiscal_bal, 1)}%` })).sort((a, b) => a.value - b.value);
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
     VIEW 2B: PORTFÖY MASASI (INSTITUTIONAL PORTFOLIO MANAGER DESK — 6 PILLARS)
     ========================================================================= */
  function renderPortfolioDesk(root) {
    const investableList = DATA.countries.filter((c) => c.pm.investable);
    const topPm = [...investableList].sort((a, b) => b.pm.pm_score - a.pm.pm_score).slice(0, 2);
    const topReal10 = [...investableList].sort((a, b) => b.pm.real_10y_yield - a.pm.real_10y_yield).slice(0, 3);
    const worstTwin = [...DATA.countries].sort((a, b) => a.pm.twin_bal_gdp - b.pm.twin_bal_gdp).slice(0, 3);
    const byTotDebt = [...DATA.countries].sort((a, b) => b.pm.total_econ_debt_gdp - a.pm.total_econ_debt_gdp);

    const filterCounts = {
      ALL: DATA.countries.length,
      carry: DATA.countries.filter((c) => c.pm.tags.includes("carry")).length,
      duration: DATA.countries.filter((c) => c.pm.tags.includes("duration")).length,
      defensive: DATA.countries.filter((c) => c.pm.tags.includes("defensive")).length,
      watch: DATA.countries.filter((c) => c.pm.tags.includes("watch")).length
    };

    const regimeGroups = { goldilocks: [], reflation: [], disinfl_slowdown: [], stagflation: [] };
    DATA.countries.forEach((c) => regimeGroups[c.pm.regime].push(c));

    root.innerHTML = `
      <section class="hero-head">
        <div class="hero-kicker">
          <span>${t("KURUMSAL PORTFÖY YÖNETİCİSİ MASASI", "INSTITUTIONAL PORTFOLIO MANAGER DESK")}</span>
          <span>·</span>
          <span>${t("5Y CDS · REEL CARRY · İKİZ AÇIK · BIS TOPLAM BORÇ · MAKRO REJİM · SEÇİM RİSKİ", "5Y CDS · REAL CARRY · TWIN DEFICIT · BIS TOTAL CREDIT · MACRO REGIME · EVENT RISK")}</span>
        </div>
        <h1 class="editorial-h1">${t("G20 Ülke Riski, Reel Carry, Toplam Borçluluk ve Makro Rejim Pusulası", "G20 Sovereign Risk, Real Carry, Total Leverage & Macro Regime Compass")}</h1>
        <p class="hero-lead">${t("Sabit getiri, kur ve çoklu varlık portföy yöneticileri için 6 kurumsal tarama sütunu: 5Y CDS, 10Y reel getiri, piyasa merkez bankası fiyatlaması, ikiz açık & rezerv yeterliliği, BIS kamu+özel toplam borç, 4 makro rejim ve 2026–2028 seçim takvimi.", "Six institutional decision pillars for Fixed Income, FX & Multi-Asset PMs: 5Y CDS, 10Y real yields, market policy pricing, twin deficits & World Bank reserve buffers, BIS total public+private leverage, 4 macro regimes, and 2026–2028 event risk.")}</p>
        <div class="meta-actions">
          <button class="pill-btn teal" id="btnDlPmCsv">↓ ${t("Portföy Masası Matrisi (CSV)", "Portfolio Desk Matrix (CSV)")}</button>
          <button class="pill-btn" onclick="window.print()">↓ ${t("Yazdır (PDF)", "Print (PDF)")}</button>
          <button class="pill-btn" id="btnCopyPmLink">${t("Linki kopyala", "Copy link")}</button>
        </div>
      </section>

      <!-- In-Page Jump Strip -->
      <nav class="jump-strip" aria-label="${t("Portföy masası bölümleri", "Portfolio desk sections")}">
        <span class="context-label" style="margin-right:4px">${t("MASALAR:", "DESKS:")}</span>
        <a href="#pmScreener">${t("1. PM Karar Matrisi", "1. PM Screener")}</a>
        <a href="#pmRates">${t("2. Tahvil, CDS & Fiyatlama", "2. Rates, CDS & Pricing")}</a>
        <a href="#pmExternal">${t("3. İkiz Açık & Kur Carry", "3. Twin Deficit & FX Carry")}</a>
        <a href="#pmTotalDebt">${t("4. BIS Toplam Borç", "4. BIS Total Debt")}</a>
        <a href="#pmRegime">${t("5. Makro Rejim Pusulası", "5. Macro Regimes")}</a>
        <a href="#pmPolitics">${t("6. Seçim & Mali Kredibilite", "6. Elections & Credibility")}</a>
      </nav>

      <!-- 4 Executive PM KPIs -->
      <div class="grid-4">
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("En Yüksek PM Skoru", "Top PM Composite Score")} ${infoBadge("pm_score", true)}</span></div>
          <div class="lead-tile-val" style="color:var(--green)">${topPm[0].code} &amp; ${topPm[1].code} <span style="font-size:1rem">(${topPm[0].pm.pm_score})</span></div>
          <div class="lead-tile-foot">${t("100 üzerinden 4 sütunlu dengeli kurumsal skor", "4-pillar balanced institutional score out of 100")}</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("En Yüksek 10Y Reel Getiri", "Highest 10Y Real Yield")} ${infoBadge("real_10y", true)}</span></div>
          <div class="lead-tile-val" style="color:var(--teal)">${topReal10[0].code} ${signedFmt(topReal10[0].pm.real_10y_yield, 1)}%</div>
          <div class="lead-tile-foot">${topReal10.slice(1).map((x) => `${x.code} ${signedFmt(x.pm.real_10y_yield, 1)}%`).join(" · ")} · TUR ${signedFmt(getCountry("TUR").pm.real_10y_yield, 1)}%</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("En Geniş İkiz Açık", "Widest Twin Deficit")} ${infoBadge("twin_deficit", true)}</span></div>
          <div class="lead-tile-val" style="color:var(--red)">${worstTwin[0].code} ${signedFmt(worstTwin[0].pm.twin_bal_gdp, 1)}%</div>
          <div class="lead-tile-foot">${worstTwin.slice(1).map((x) => `${x.code} ${signedFmt(x.pm.twin_bal_gdp, 1)}%`).join(" · ")}</div>
        </div>
        <div class="lead-tile">
          <div class="lead-tile-top"><span>${t("Toplam Borç Zirve vs Taban", "Total Debt Peak vs Low")} ${infoBadge("total_econ_debt")}</span></div>
          <div class="lead-tile-val">%${fmt(byTotDebt[0].pm.total_econ_debt_gdp, 0)} <span style="font-size:.92rem;color:var(--green)">vs %${fmt(byTotDebt[byTotDebt.length - 1].pm.total_econ_debt_gdp, 0)}</span></div>
          <div class="lead-tile-foot">${byTotDebt[0].code} (${t("Zirve", "Peak")}) vs <strong>${byTotDebt[byTotDebt.length - 1].code}</strong> (${t("En Düşük", "Lowest")}) · BIS 2024-Q4</div>
        </div>
      </div>

      <!-- PILLAR 1: PM SCREENER & 4-PILLAR DECISION MATRIX -->
      <section class="card" id="pmScreener">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("1 · Portföy Yöneticisi Tarama & 4 Sütunlu Karar Matrisi", "1 · Portfolio Manager Screener & 4-Pillar Decision Matrix")} ${infoBadge("pm_score", true)}</h2>
            <p class="card-sub">${t("Ağırlıklar: %30 Mali Sağlık · %25 Dış Denge & CDS · %25 Parasal & Reel Getiri · %20 Büyüme & Özel Sektör Borç Alanı. Stratejiye göre filtreleyin veya herhangi bir sütuna tıklayıp sıralayın.", "Weights: 30% Fiscal Health · 25% External & CDS · 25% Monetary & Real Yield · 20% Growth & Private Debt Room. Filter by PM strategy or click any column header to sort.")}</p>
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
          <span>${t("Ülke satırına tıklayarak o ülkenin Yatırım Komitesi (IC) 1 Sayfalık Karnesini açabilirsiniz. Rusya (NR) yaptırımlar ve dondurulmuş rezervler nedeniyle yatırım dışı puanlandırılmıştır.", "Click any country row to open its Investment Committee (IC) 1-Page Dossier. Russia (NR) reflects sanction & immobilized reserve constraints.")}</span>
        </div>
        <div class="table-wrap" id="pmScreenerWrap"></div>
      </section>

      <!-- PILLAR 2: FIXED INCOME, 5Y CDS & MARKET POLICY PRICING -->
      <section class="card" id="pmRates">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("2 · Tahvil, 5Y Ülke CDS & Piyasa Merkez Bankası Fiyatlaması", "2 · Fixed Income, 5Y Sovereign CDS & Market Central Bank Pricing")} ${infoBadge("cds_5y")} ${infoBadge("curve_pricing", true)}</h2>
            <p class="card-sub">${t("Aralık 2026 5Y CDS primleri, 10Y reel tahvil getirileri ve (2Y Tahvil − Politika Faizi) piyasa faiz patikası fiyatlaması", "Mid-Dec 2026 5Y CDS spreads, 10Y real sovereign yields, and (2Y Bond − Policy Rate) market hike/cut pricing")}</p>
          </div>
        </div>
        <div class="grid-2">
          <div id="pmCdsCard">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <strong style="font-size:.86rem">${t("5 Yıllık Ülke CDS Primi (baz puan · Ara 2026)", "5-Year Sovereign CDS Spread (bps · Dec 2026)")}</strong>
              <button class="pill-btn" data-act="png" style="padding:3px 8px;font-size:.71rem">PNG</button>
            </div>
            <div class="svg-host" id="pmCdsHost"></div>
          </div>
          <div id="pmReal10Card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <strong style="font-size:.86rem">${t("10 Yıllık Reel Tahvil Getirisi (10Y − TÜFE, %)", "10-Year Real Bond Yield (10Y − CPI, %)")}</strong>
              <button class="pill-btn" data-act="png" style="padding:3px 8px;font-size:.71rem">PNG</button>
            </div>
            <div class="svg-host" id="pmReal10Host"></div>
          </div>
        </div>
        <div id="pmPricingCard" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border)">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <strong style="font-size:.86rem">${t("Piyasa Merkez Bankası Fiyatlaması: (2Y Tahvil − Fiilî Efektif Fonlama, bp) — Negatif = İndirim, Pozitif = Artış", "Market Policy Pricing: (2Y Yield − Effective Funding Rate, bps) — Negative = Cuts Priced, Positive = Hikes")}</strong>
            <button class="pill-btn" data-act="png" style="padding:3px 8px;font-size:.71rem">PNG</button>
          </div>
          <div class="svg-host" id="pmPricingHost"></div>
          <div class="chart-footnote"><span>${t("Not: Faiz koridoru aktif ülkelerde manşet yerine fiilî efektif fonlama baz alınır (Türkiye: %39,00 AOFM/O/N vs %36,00 manşet; Çin: %1,50 7G ters repo vs %3,00 1Y LPR; Suudi Arabistan: %4,25 ters repo). Arjantin 10Y USD Eurobond olduğundan 2Y−Fonlama hariçtir.", "Note: Anchored on effective funding rates where corridors are active (Türkiye: 39.00% AOFM vs 36.00% headline; China: 1.50% 7D repo vs 3.00% LPR; Saudi: 4.25% reverse repo). Argentina 2Y USD omitted vs ARS funding.")}</span></div>
        </div>
        <div class="table-wrap" id="pmRatesTableWrap" style="margin-top:14px"></div>
      </section>

      <!-- PILLAR 3: EXTERNAL BALANCE, TWIN DEFICIT & FX CARRY MATRIX -->
      <section class="card" id="pmExternal">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("3 · Dış Denge, İkiz Açık & Kur Değerleme / Carry Matrisi", "3 · External Buffers, Twin Deficits & FX Valuation / Carry Matrix")} ${infoBadge("twin_deficit", true)} ${infoBadge("reer_carry")}</h2>
            <p class="card-sub">${t("İkiz Denge (Bütçe + Cari), Dünya Bankası ithalat karşılama / kısa vadeli borç rezerv oranları ve BIS REER × Reel Faiz 4 kadranlı kur matrisi", "Twin Balance (Fiscal + CA), World Bank import cover & reserves/short-term debt ratios, and BIS REER × Real Rate 4-quadrant FX carry matrix")}</p>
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
              <strong style="font-size:.86rem">${t("Kur Değerlemesi (BIS REER) × Reel Fonlama Faizi", "FX Valuation (BIS REER) × Real Funding Rate")} ${infoBadge("real_rate_exante", true)}</strong>
              <div style="display:flex;align-items:center;gap:6px">
                <div class="segmented" id="pmFxRateSeg">
                  <button type="button" class="seg-btn ${state.realRateMode === "exante" ? "active" : ""}" data-rrm="exante" style="padding:3px 7px;font-size:.7rem">${t("Ex-Ante (12A)", "Ex-Ante (12M)")}</button>
                  <button type="button" class="seg-btn ${state.realRateMode === "expost" ? "active" : ""}" data-rrm="expost" style="padding:3px 7px;font-size:.7rem">${t("Ex-Post (Gerç.)", "Ex-Post (Real.)")}</button>
                </div>
                <button class="pill-btn" data-act="png" style="padding:3px 8px;font-size:.71rem">PNG</button>
              </div>
            </div>
            <div class="svg-host" id="pmFxHost"></div>
            <div class="chart-footnote" id="pmFxFoot"><span>${t("Sol-üst (REER < 100 & Yüksek Reel Faiz): Cazip FX Carry. Efektif fonlama & 12A beklenen TÜFE (Ex-Ante) ile Türkiye (REER 74,8 · +%12,0) ve Brezilya (REER 93,2 · +%7,9) öne çıkar.", "Top-left (REER < 100 & High Real Rate): Attractive FX Carry. On effective funding & 12M expected CPI (Ex-Ante), Türkiye (REER 74.8, +12.0%) & Brazil (93.2, +7.9%) lead.")}</span></div>
          </div>
        </div>
        <div class="table-wrap" id="pmExternalTableWrap" style="margin-top:14px"></div>
      </section>

      <!-- PILLAR 4: TOTAL ECONOMY LEVERAGE (BIS PUBLIC + HOUSEHOLD + CORPORATE) -->
      <section class="card" id="pmTotalDebt">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("4 · Toplam Ekonomi Borçluluğu: Kamu + Hanehalkı + Şirket (BIS Total Credit)", "4 · Total Economy Leverage: Public + Household + Corporate (BIS Total Credit)")} ${infoBadge("total_econ_debt")}</h2>
            <p class="card-sub">${t("IMF Fiscal Monitor kamu borcu + BIS Total Credit (WS_TC 2024-Q4) hanehalkı ve finans dışı şirket kredileri (% GSYH)", "IMF Fiscal Monitor public debt + BIS Total Credit (WS_TC 2024-Q4) household & non-financial corporate debt (% GDP)")}</p>
          </div>
          <div class="card-tools"><button class="pill-btn" data-act="png">↓ PNG</button></div>
        </div>
        <div class="chart-legend-bar" style="margin-bottom:10px">
          <span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> ${t("Kamu Borcu (IMF FM)", "Public Debt (IMF FM)")}</span>
          <span class="lg-item"><span class="lg-dot" style="background:#1d4ed8"></span> ${t("Hanehalkı Borcu (BIS)", "Household Debt (BIS)")}</span>
          <span class="lg-item"><span class="lg-dot" style="background:#d97706"></span> ${t("Reel Sektör / Şirket Borcu (BIS)", "Non-Fin. Corporate Debt (BIS)")}</span>
        </div>
        <div class="editorial-note" style="margin-bottom:14px">
          <strong>${t("Portföy İçgörüsü:", "PM Balance-Sheet Insight:")}</strong>
          ${t("Sadece kamu borcuna bakmak gizli özel sektör kaldıracını saklar: Güney Kore (%47 kamu → %247,9 toplam), Avustralya (%53 → %225,5; %112 hanehalkı) ve Kanada (%116 → %333,5) yüksek özel borç taşırken; Türkiye (%22,3 kamu + %9,7 hanehalkı + %38,5 şirket = %70,5) ve Endonezya (%81,5) G20’nin en düşük kaldıraçlı ekonomileridir.", "Public debt alone hides private-sector leverage: Korea (47% public → 247.9% total), Australia (53% → 225.5%, 112% HH) and Canada (333.5%) carry steep private debt, whereas Türkiye (70.5%) and Indonesia (81.5%) have the cleanest total balance sheets in the G20.")}
        </div>
        <div class="grid-2" style="margin-bottom:0">
          <div><div class="svg-host" id="pmStackedHost"></div></div>
          <div><div class="table-wrap compact-table" id="pmTotalDebtWrap" style="max-height:575px;overflow:auto"></div></div>
        </div>
      </section>

      <!-- PILLAR 5: MACRO REGIME & ASSET ALLOCATION COMPASS -->
      <section class="card" id="pmRegime">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("5 · Makro Rejim & Varlık Sınıfı Pusulası (4 Rejim)", "5 · Macro Regime & Asset Class Allocation Compass (4 Regimes)")} ${infoBadge("macro_regime", true)}</h2>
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

      <!-- PILLAR 6: POLITICAL CYCLE, 2026-2028 ELECTIONS & FISCAL CREDIBILITY -->
      <section class="card" id="pmPolitics">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("6 · Siyasi Döngü, 2026–2028 Seçim Takvimi & Mali Kredibilite", "6 · Political Cycle, 2026–2028 Elections & Fiscal Credibility")} ${infoBadge("fiscal_credibility", true)}</h2>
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

    // 1. Render PM Screener Table (with 1-click Strategy Filter Pills)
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
          { key: "cds", label: "5Y CDS", num: true, sortVal: (c) => c.pm.cds_5y_bp, cellClass: (c) => (c.pm.cds_5y_bp >= 140 ? "cell-neg" : c.pm.cds_5y_bp !== null && c.pm.cds_5y_bp <= 35 ? "cell-pos" : ""), render: (c) => (c.pm.cds_5y_bp !== null ? `${c.pm.cds_5y_bp} bp` : `<span style="color:var(--red)">NR</span>`) },
          { key: "real10y", label: t("10Y Reel", "10Y Real"), num: true, sortVal: (c) => c.pm.real_10y_yield, cellClass: (c) => (c.pm.real_10y_yield >= 3 ? "cell-pos" : c.pm.real_10y_yield < 0.5 ? "cell-warn" : ""), render: (c) => `${signedFmt(c.pm.real_10y_yield, 1)}%${c.pm.y10_ccy === "USD" && c.code !== "USA" ? " <span style='font-size:.66rem;color:var(--muted)'>USD</span>" : ""}` },
          { key: "twin", label: t("İkiz Denge", "Twin Bal"), num: true, sortVal: (c) => c.pm.twin_bal_gdp, cellClass: (c) => (c.pm.twin_bal_gdp <= -6 ? "cell-neg" : c.pm.twin_bal_gdp >= 0 ? "cell-pos" : ""), render: (c) => `${signedFmt(c.pm.twin_bal_gdp, 1)}%` },
          { key: "totdebt", label: t("Toplam Borç", "Total Debt"), num: true, sortVal: (c) => c.pm.total_econ_debt_gdp, cellClass: (c) => (c.pm.total_econ_debt_gdp >= 280 ? "cell-neg" : c.pm.total_econ_debt_gdp <= 115 ? "cell-pos" : ""), render: (c) => `%${fmt(c.pm.total_econ_debt_gdp, 0)}` },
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

    // 2. Fixed Income & Rates Charts + Sortable Table
    const cdsItems = DATA.countries.filter((c) => c.pm.cds_5y_bp !== null).sort((a, b) => b.pm.cds_5y_bp - a.pm.cds_5y_bp).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: Math.min(350, c.pm.cds_5y_bp),
      valLabel: `${c.pm.cds_5y_bp} bp`,
      color: c.pm.cds_5y_bp >= 140 ? "#c8102e" : c.pm.cds_5y_bp >= 70 ? "#d97706" : "#0b5d63",
      sub: `S&P: ${c.sovereign.sp} (${c.sovereign.outlook}) · 10Y: %${fmt(c.latest.y10, 2)}`
    }));
    const cdsSvg = C.renderHorizontalBars(document.getElementById("pmCdsHost"), cdsItems, { unit: "bp", dec: 0, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`) });
    document.querySelector("#pmCdsCard [data-act='png']").addEventListener("click", () => C.exportSvgToPng(cdsSvg, "g20-5y-cds-2026", { title: t("G20 5 Yıllık Ülke CDS Primleri (bp, Ara 2026)", "G20 5Y Sovereign CDS Spreads (bps, Dec 2026)") }));

    const r10Items = [...DATA.countries].sort((a, b) => b.pm.real_10y_yield - a.pm.real_10y_yield).map((c) => ({
      code: c.code, label: `${c.code} · ${c.name[state.lang]}`, value: c.pm.real_10y_yield,
      valLabel: `${signedFmt(c.pm.real_10y_yield, 1)}%${c.code === "ARG" ? " *" : ""}`,
      color: c.pm.real_10y_yield >= 3 ? "#0f766e" : c.pm.real_10y_yield >= 1 ? "#1d4ed8" : "#d97706",
      sub: `10Y: %${fmt(c.latest.y10, 2)} (${c.pm.y10_ccy}) · ${t("TÜFE", "CPI")}: %${fmt(c.latest.cpi, 1)}`
    }));
    const r10Svg = C.renderHorizontalBars(document.getElementById("pmReal10Host"), r10Items, { unit: "%", dec: 1, lang: state.lang, diverging: true, signed: true, posColor: "#0f766e", negColor: "#c8102e", onSelect: (code) => navigate(`ulke/${code}`) });
    document.querySelector("#pmReal10Card [data-act='png']").addEventListener("click", () => C.exportSvgToPng(r10Svg, "g20-10y-reel-getiri", { title: t("G20 10 Yıllık Reel Devlet Tahvili Getirisi (%)", "G20 10Y Real Sovereign Bond Yield (%)") }));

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
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 16)} ${c.name[state.lang]}</strong>` },
        { key: "sp", label: "S&P", num: false, sortVal: (c) => c.sovereign.rating_score, render: (c) => `<span class="rating-badge ${ratingClass(c.sovereign.rating_score)}">${c.sovereign.sp}</span>` },
        { key: "cds_5y", label: "5Y CDS", num: true, sortVal: (c) => c.pm.cds_5y_bp, cellClass: (c) => (c.pm.cds_5y_bp >= 140 ? "cell-neg" : c.pm.cds_5y_bp !== null && c.pm.cds_5y_bp <= 35 ? "cell-pos" : ""), render: (c) => (c.pm.cds_5y_bp !== null ? `<strong>${c.pm.cds_5y_bp} bp</strong>` : `<span style="color:var(--red)">NR</span>`) },
        { key: "pol", label: t("Manşet", "Headline"), num: true, sortVal: (c) => c.latest.policy_rate, render: (c) => `%${fmt(c.latest.policy_rate, 2)}` },
        { key: "eff", label: t("Efektif %", "Eff. Fund."), num: true, sortVal: (c) => effRate(c), cellClass: (c) => (Math.abs(effRate(c) - c.latest.policy_rate) >= 0.25 ? "cell-warn" : ""), render: (c) => Math.abs(effRate(c) - c.latest.policy_rate) >= 0.25 ? `<strong>%${fmt(effRate(c), 2)}</strong>` : `%${fmt(effRate(c), 2)}` },
        { key: "y2", label: "2Y", num: true, sortVal: (c) => c.latest.y2, render: (c) => `%${fmt(c.latest.y2, 2)}` },
        { key: "y10", label: "10Y", num: true, sortVal: (c) => c.latest.y10, render: (c) => `<strong>%${fmt(c.latest.y10, 2)}</strong>${c.code === "ARG" ? " <span style='font-size:.66rem;color:var(--muted)'>USD</span>" : ""}` },
        { key: "pr2y", label: t("2Y−Ef.", "2Y−Eff"), num: true, sortVal: (c) => c.pm.curve_2y_policy_bp, cellClass: (c) => (c.pm.curve_2y_policy_bp < -15 ? "cell-pos" : c.pm.curve_2y_policy_bp > 80 ? "cell-neg" : ""), render: (c) => (c.pm.curve_2y_policy_bp !== null ? `${c.pm.curve_2y_policy_bp >= 0 ? "+" : ""}${c.pm.curve_2y_policy_bp} bp` : "—") },
        { key: "sp10", label: t("10Y Spread", "10Y Spread"), num: true, sortVal: (c) => c.pm.spread_10y_bp, render: (c) => (c.pm.spread_ref === "Benchmark" ? `<span style="color:var(--muted)">Ref</span>` : c.pm.spread_10y_bp !== null ? `${c.pm.spread_10y_bp >= 0 ? "+" : ""}${c.pm.spread_10y_bp} <span style="font-size:.68rem;color:var(--muted)">(${c.pm.spread_ref})</span>` : "—") },
        { key: "r10", label: t("10Y Reel", "10Y Real"), num: true, sortVal: (c) => c.pm.real_10y_yield, cellClass: (c) => (c.pm.real_10y_yield >= 3 ? "cell-pos" : ""), render: (c) => `<strong>${signedFmt(c.pm.real_10y_yield, 1)}%</strong>` }
      ]
    });

    // 3. External Balance, Twin Deficit & FX Carry Scatter (Ex-Ante / Ex-Post Toggle) + Table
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
        const col = c.latest.reer < 100 && rr >= 1.5 ? "#0f766e" : (c.latest.reer >= 100 && rr >= 1.5 ? "#1d4ed8" : (c.latest.reer >= 100 ? "#c8102e" : "#d97706"));
        return {
          code: c.code, name: c.name[state.lang], xVal: c.latest.reer, yVal: rr,
          r: Math.max(6.5, Math.min(15, 5.5 + Math.sqrt(c.pm.import_cover_mo * 4.5))),
          color: col, highlight: c.code === "TUR",
          tipHtml: `<strong>${c.name[state.lang]} (${c.code})</strong><br>BIS REER: <b>${fmt(c.latest.reer, 1)}</b> · ${t("Efektif Fonlama", "Eff. Funding")}: <b>%${fmt(effRate(c), 2)}</b><br>Ex-Ante (12A %${fmt(c.latest.cpi_exp_12m, 1)}): <b>${signedFmt(realRateExAnte(c), 2)}%</b><br>Ex-Post (${t("Gerç.", "Real.")} %${fmt(c.latest.cpi, 1)}): <b>${signedFmt(realRate(c), 2)}%</b>`
        };
      });
      fxSvg = C.renderScatter2D(document.getElementById("pmFxHost"), fxItems, {
        minX: 70, maxX: 122,
        minY: isEA ? -2.5 : -3.8, maxY: isEA ? 14.8 : 10.6,
        pivotX: 100, pivotY: 1.5,
        xTicks: [75, 85, 95, 100, 105, 115, 120],
        yTicks: isEA ? [-2, 0, 1.5, 4, 6, 8, 10, 12, 14] : [-3, -1, 0, 1.5, 4, 6, 8, 10],
        xFmt: (v) => String(v), yFmt: (v) => signedFmt(v, 0) + "%",
        xLabel: t("BIS Reel Efektif Döviz Kuru (REER · <100 Ucuz Kur, >100 Değerli Kur)", "BIS Real Effective Exchange Rate (REER · <100 Cheap, >100 Rich)"),
        yLabel: isEA ? t("Ex-Ante Reel Faiz — Efektif Fonlama / 12A Beklenen TÜFE (%)", "Ex-Ante Real Rate — Effective Funding / 12M Expected CPI (%)") : t("Ex-Post Reel Faiz — Efektif Fonlama / Gerçekleşen TÜFE (%)", "Ex-Post Real Rate — Effective Funding / Realized CPI (%)"),
        height: 410, lang: state.lang, onSelect: (code) => navigate(`ulke/${code}`),
        quads: [
          { pos: "tl", title: t("CAZİP CARRY & UCUZ KUR", "ATTRACTIVE CARRY & CHEAP FX"), fillLight: "rgba(15,118,110,0.08)", fillDark: "rgba(52,211,153,0.10)", textCol: "#0f766e", textColDark: "#34d399" },
          { pos: "tr", title: t("YÜKSEK REEL FAİZ · DEĞERLİ KUR", "HIGH REAL RATE · RICH FX"), fillLight: "rgba(29,78,216,0.06)", fillDark: "rgba(96,165,250,0.09)", textCol: "#1d4ed8", textColDark: "#60a5fa" },
          { pos: "bl", title: t("UCUZ KUR · DÜŞÜK/NEGATİF REEL FAİZ", "CHEAP FX · LOW REAL RATE"), fillLight: "rgba(180,83,9,0.06)", fillDark: "rgba(251,191,36,0.08)", textCol: "#b45309", textColDark: "#fbbf24" },
          { pos: "br", title: t("DEĞERLİ KUR · DÜŞÜK REEL FAİZ", "RICH FX · LOW REAL RATE"), fillLight: "rgba(200,16,46,0.07)", fillDark: "rgba(239,68,86,0.11)", textCol: "#c8102e", textColDark: "#f87171" }
        ]
      });
    };
    renderFxScatter();
    document.querySelectorAll("#pmFxRateSeg button").forEach((b) => b.addEventListener("click", () => {
      state.realRateMode = b.dataset.rrm;
      document.querySelectorAll("#pmFxRateSeg button").forEach((x) => x.classList.toggle("active", x === b));
      renderFxScatter();
    }));
    document.querySelector("#pmFxCard [data-act='png']").addEventListener("click", () => C.exportSvgToPng(fxSvg, `g20-reer-reel-faiz-${state.realRateMode}`, { title: t(`G20 Kur Değerlemesi (BIS REER) × ${state.realRateMode === "exante" ? "Ex-Ante (12A)" : "Ex-Post"} Reel Fonlama Faizi`, `G20 FX Valuation (BIS REER) × ${state.realRateMode === "exante" ? "Ex-Ante (12M)" : "Ex-Post"} Real Funding Rate`) }));

    renderSortableTable(document.getElementById("pmExternalTableWrap"), {
      tableId: "pm_external",
      rows: DATA.countries,
      rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 16)} ${c.name[state.lang]}</strong>` },
        { key: "fisc", label: t("Bütçe %", "Fiscal %"), num: true, sortVal: (c) => c.latest.fiscal_bal, render: (c) => `${signedFmt(c.latest.fiscal_bal, 1)}%` },
        { key: "ca", label: t("Cari %", "CA %"), num: true, sortVal: (c) => c.latest.ca_gdp, cellClass: (c) => (c.latest.ca_gdp <= -3 ? "cell-neg" : c.latest.ca_gdp >= 3 ? "cell-pos" : ""), render: (c) => `${signedFmt(c.latest.ca_gdp, 1)}%` },
        { key: "twin_bal", label: t("İkiz Denge", "Twin Bal"), num: true, sortVal: (c) => c.pm.twin_bal_gdp, cellClass: (c) => (c.pm.twin_bal_gdp <= -6 ? "cell-neg" : c.pm.twin_bal_gdp >= 0 ? "cell-pos" : ""), render: (c) => `<strong>${signedFmt(c.pm.twin_bal_gdp, 1)}%</strong>` },
        { key: "reer", label: "BIS REER", num: true, sortVal: (c) => c.latest.reer, cellClass: (c) => (c.latest.reer < 92 ? "cell-pos" : c.latest.reer > 108 ? "cell-warn" : ""), render: (c) => fmt(c.latest.reer, 1) },
        { key: "impcov", label: t("İthalat", "Import Cov."), num: true, sortVal: (c) => c.pm.import_cover_mo, cellClass: (c) => (!c.pm.reserve_ccy && c.pm.import_cover_mo < 4.5 ? "cell-warn" : c.pm.import_cover_mo >= 8 ? "cell-pos" : ""), render: (c) => `${fmt(c.pm.import_cover_mo, 1)} ${t("ay", "mo")}` },
        { key: "resst", label: t("Rez / KV", "Res / ST"), num: true, sortVal: (c) => c.pm.reserve_ccy ? 9999 : c.pm.res_st_debt_pct, cellClass: (c) => (!c.pm.reserve_ccy && c.pm.res_st_debt_pct !== null && c.pm.res_st_debt_pct < 100 ? "cell-neg" : ""), render: (c) => (c.pm.reserve_ccy ? `<span class="status-pill st-exp">${t("Rezerv Para", "Res. Ccy")}</span>` : (c.pm.res_st_debt_pct !== null ? `<strong>%${c.pm.res_st_debt_pct}</strong>${c.code === "RUS" ? " <span style='font-size:.66rem;color:var(--red)'>*</span>" : ""}` : "—")) },
        { key: "rrea", label: t("Ex-Ante (12A)", "Ex-Ante (12M)"), num: true, sortVal: (c) => realRateExAnte(c), cellClass: (c) => (realRateExAnte(c) >= 2.5 ? "cell-pos" : realRateExAnte(c) < 0 ? "cell-neg" : ""), render: (c) => `<strong>${signedFmt(realRateExAnte(c), 1)}%</strong>` },
        { key: "rr", label: t("Ex-Post", "Ex-Post"), num: true, sortVal: (c) => realRate(c), cellClass: (c) => (realRate(c) >= 2.5 ? "cell-pos" : realRate(c) < 0 ? "cell-neg" : ""), render: (c) => `${signedFmt(realRate(c), 1)}%` }
      ]
    });

    // 4. Stacked Total Economy Debt Chart + Sortable Table
    const stackSvg = C.renderStackedTotalDebt(document.getElementById("pmStackedHost"), DATA.countries, state.lang, (code) => navigate(`ulke/${code}`));
    document.querySelector("#pmTotalDebt [data-act='png']").addEventListener("click", () => C.exportSvgToPng(stackSvg, "g20-toplam-borc-bis", { title: t("G20 Toplam Ekonomi Borcu: Kamu + Hanehalkı + Şirket (% GSYH)", "G20 Total Economy Leverage: Public + Household + Corporate (% GDP)"), sub: "IMF Fiscal Monitor 2026 + BIS Total Credit (WS_TC 2024-Q4)" }));

    renderSortableTable(document.getElementById("pmTotalDebtWrap"), {
      tableId: "pm_totaldebt",
      rows: DATA.countries,
      rowClass: (c) => (c.code === "TUR" ? "row-tur" : ""),
      onRowClick: (code) => navigate(`ulke/${code}`),
      cols: [
        { key: "name", label: t("Ülke", "Country"), num: false, sortVal: (c) => c.name[state.lang], render: (c) => `<strong>${flag(c.code, 15)} ${c.name[state.lang]}</strong>` },
        { key: "pub", label: t("Kamu %", "Public %"), num: true, sortVal: (c) => c.latest.debt_gdp, render: (c) => `%${fmt(c.latest.debt_gdp, 1)}` },
        { key: "hh", label: t("Hanehalkı", "Househ."), num: true, sortVal: (c) => c.pm.hh_debt_gdp, cellClass: (c) => (c.pm.hh_debt_gdp >= 85 ? "cell-neg" : ""), render: (c) => `%${fmt(c.pm.hh_debt_gdp, 1)}` },
        { key: "corp", label: t("Şirket %", "Corp %"), num: true, sortVal: (c) => c.pm.corp_debt_gdp, cellClass: (c) => (c.pm.corp_debt_gdp >= 115 ? "cell-neg" : ""), render: (c) => `%${fmt(c.pm.corp_debt_gdp, 1)}` },
        { key: "priv", label: t("Özel Top.", "Priv Tot."), num: true, sortVal: (c) => c.pm.priv_debt_gdp, render: (c) => `%${fmt(c.pm.priv_debt_gdp, 1)}` },
        { key: "total", label: t("Toplam %", "Total %"), num: true, sortVal: (c) => c.pm.total_econ_debt_gdp, cellClass: (c) => (c.pm.total_econ_debt_gdp >= 280 ? "cell-neg" : c.pm.total_econ_debt_gdp <= 110 ? "cell-pos" : ""), render: (c) => `<strong>%${fmt(c.pm.total_econ_debt_gdp, 1)}</strong>` }
      ]
    });

    // 5. Macro Regime 4-Quadrant Scatter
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

    // 6. Political Cycle, Elections & Fiscal Credibility Sortable Table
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
    const expUsdB = (L.gdp_usd_b * L.exp_gdp) / 100;
    const execClamped = Math.min(100, Math.max(4, ytd.exec_pct));
    const paceClamped = Math.min(100, Math.max(0, ytd.pace_ref_pct));
    const overPace = ytd.exec_pct > ytd.pace_ref_pct + 4 && c.code !== "ARG";
    const diag = buildCountryDiagnosis(c);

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
      <div class="ic-print-header">
        <strong>${t("YATIRIM KOMİTESİ (IC) 1 SAYFA ÜLKE ÖZETİ", "INVESTMENT COMMITTEE (IC) 1-PAGE COUNTRY BRIEF")} · ${c.name[state.lang]} (${c.code})</strong>
        <span>G20 Kamu Hesabı · ${t(DATA.meta.updated_label_tr, DATA.meta.updated_label_en)} · mfgyatirim.github.io/g20-hesabi</span>
      </div>

      <section class="hero-head">
        <div class="hero-kicker">
          <span>${flag(c.code, 18)} ${c.name[state.lang].toUpperCase()} (${c.code})</span>
          <span>·</span><span>${c.centralBank[state.lang]}</span>
          <span>·</span><span class="rating-badge ${ratingClass(sov.rating_score)}">S&amp;P ${sov.sp} / ${sov.moodys}</span>
          <span>·</span>${pmScoreBadge(c)}
          <span>·</span>${regimePill(c.pm)}
        </div>
        <h1 class="editorial-h1">${t(headlineTr, headlineEn)}</h1>
        <div class="meta-actions">
          <select id="countryPicker" class="ui-select">${DATA.countries.map((x) => `<option value="${x.code}" ${x.code === c.code ? "selected" : ""}>${x.code} — ${x.name[state.lang]}</option>`).join("")}</select>
          <button class="pill-btn red" id="btnPrintIc">↓ ${t("Yatırım Komitesi (IC) 1 Sayfa Yazdır", "Print 1-Page IC Brief")}</button>
          <button class="pill-btn teal" id="btnCompareThis">⇄ ${t("Diğer G20 ile Kıyasla", "Compare with G20")}</button>
          <button class="pill-btn" id="btnGoPm">${t("Portföy Masası →", "Portfolio Desk →")}</button>
          <button class="pill-btn" id="btnGoAct">${t("Tüm G20 Gerçekleşmeleri →", "All G20 Actuals →")}</button>
          <button class="pill-btn" onclick="window.print()">↓ ${t("Tam Karne (PDF)", "Full Dossier (PDF)")}</button>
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

      <!-- NEW: Institutional Portfolio Manager Risk, Carry & Leverage Strip -->
      <section class="pm-dossier-box" id="secPmDossier">
        <div class="diag-head">
          <h2 class="diag-title">${t(`${c.name.tr}: Portföy Masası Risk, Carry & Kaldıraç Özeti`, `${c.name.en}: Portfolio Manager Risk, Carry & Leverage Brief`)} ${infoBadge("pm_score", true)}</h2>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${pmTagsHtml(c.pm.tags)} ${electionRiskPill(c.pm.election_risk_tier)}</div>
        </div>
        <div class="pm-dossier-grid">
          <div class="pm-mini">
            <span class="pm-mini-k">${t("PM Skoru", "PM Score")}</span>
            <span class="pm-mini-v" style="color:${c.pm.pm_score >= 65 ? "var(--green)" : c.pm.pm_score < 50 ? "var(--red)" : "var(--teal)"}">${c.pm.pm_score} <span style="font-size:.76rem;color:var(--muted)">/ 100</span></span>
            <span class="pm-mini-s">${t("M:", "F:")}${c.pm.fiscal_sub} · ${t("D:", "E:")}${c.pm.external_sub} · ${t("P:", "M:")}${c.pm.monetary_sub} · ${t("B:", "G:")}${c.pm.growth_priv_sub}</span>
          </div>
          <div class="pm-mini">
            <span class="pm-mini-k">5Y CDS &amp; Spread</span>
            <span class="pm-mini-v" style="color:${c.pm.cds_5y_bp >= 140 ? "var(--red)" : "var(--ink)"}">${c.pm.cds_5y_bp !== null ? c.pm.cds_5y_bp + " bp" : "NR"}</span>
            <span class="pm-mini-s">10Y: ${c.pm.spread_ref === "Benchmark" ? "Benchmark" : c.pm.spread_10y_bp !== null ? `${c.pm.spread_10y_bp >= 0 ? "+" : ""}${c.pm.spread_10y_bp}bp (${c.pm.spread_ref})` : "—"}</span>
          </div>
          <div class="pm-mini">
            <span class="pm-mini-k">${t("Ex-Ante / Ex-Post Reel", "Ex-Ante / Ex-Post Real")}</span>
            <span class="pm-mini-v" style="color:${realRateExAnte(c) >= 2 ? "var(--green)" : "var(--ink)"}">${signedFmt(realRateExAnte(c), 1)}% <span style="font-size:.76rem;color:var(--muted)">/ ${signedFmt(realRate(c), 1)}%</span></span>
            <span class="pm-mini-s">${t("Ef.", "Eff.")} %${fmt(effRate(c), 2)} · 10Y ${t("Reel", "Real")} ${signedFmt(c.pm.real_10y_yield, 1)}% · 2Y−Ef ${c.pm.curve_2y_policy_bp !== null ? `${c.pm.curve_2y_policy_bp >= 0 ? "+" : ""}${c.pm.curve_2y_policy_bp}bp` : "—"}</span>
          </div>
          <div class="pm-mini">
            <span class="pm-mini-k">${t("İkiz Denge & Rezerv", "Twin Bal & Buffer")}</span>
            <span class="pm-mini-v" style="color:${c.pm.twin_bal_gdp <= -6 ? "var(--red)" : c.pm.twin_bal_gdp >= 0 ? "var(--green)" : "var(--ink)"}">${signedFmt(c.pm.twin_bal_gdp, 1)}%</span>
            <span class="pm-mini-s">${fmt(c.pm.import_cover_mo, 1)} ${t("ay ith.", "mo imp.")} · ${c.pm.reserve_ccy ? t("Rezerv Para", "Res. Ccy") : (c.pm.res_st_debt_pct !== null ? `Rez/KV %${c.pm.res_st_debt_pct}` : "—")}</span>
          </div>
          <div class="pm-mini">
            <span class="pm-mini-k">${t("Toplam Borç (BIS)", "Total Debt (BIS)")}</span>
            <span class="pm-mini-v" style="color:${c.pm.total_econ_debt_gdp >= 280 ? "var(--red)" : c.pm.total_econ_debt_gdp <= 110 ? "var(--green)" : "var(--ink)"}">%${fmt(c.pm.total_econ_debt_gdp, 1)}</span>
            <span class="pm-mini-s">${t("Kamu", "Pub")} %${fmt(L.debt_gdp, 0)} · HH %${fmt(c.pm.hh_debt_gdp, 0)} · ${t("Şrk", "Crp")} %${fmt(c.pm.corp_debt_gdp, 0)}</span>
          </div>
          <div class="pm-mini">
            <span class="pm-mini-k">${t("Rejim & Kredibilite", "Regime & Credib.")}</span>
            <span class="pm-mini-v" style="font-size:.88rem">${t(c.pm.asset_bias_tr, c.pm.asset_bias_en)}</span>
            <span class="pm-mini-s">${t("Kredibilite:", "Cred:")} <strong>${c.pm.credibility_score}/100</strong> · REER ${fmt(L.reer, 1)}</span>
          </div>
        </div>
        <p class="diag-summary"><strong>${t("Sıradaki Seçim / Siyasi Takvim:", "Next Election / Political Catalyst:")}</strong> ${t(c.pm.next_election_tr, c.pm.next_election_en)} — ${t(c.pm.policy_risk_tr, c.pm.policy_risk_en)}</p>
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

      <!-- Core Public Finance Health Strip -->
      <section id="secHealth">
        <div class="grid-6">
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Brüt / Net Borç", "Gross / Net Debt")} ${infoBadge("net_debt")}</span></div><div class="lead-tile-val" style="font-size:1.22rem;color:${L.debt_gdp >= 100 ? "var(--red)" : "var(--ink)"}">%${fmt(L.debt_gdp, 1)} <span style="font-size:.86rem;color:var(--teal)">/ ${L.net_debt_gdp !== null ? "%" + fmt(L.net_debt_gdp, 1) : "—"}</span></div><div class="lead-tile-foot">${t("En düşük borç:", "Lowest debt:")} <span class="rank-pill">${rDebtLow}</span></div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Yapısal (CAPB)", "CAPB")} ${infoBadge("capb")}</span></div><div class="lead-tile-val" style="font-size:1.22rem;color:${L.capb_gdp !== null && L.capb_gdp < -2 ? "var(--red)" : "var(--teal)"}">${L.capb_gdp !== null ? signedFmt(L.capb_gdp, 1) + "%" : "—"}</div><div class="lead-tile-foot">2025: <strong>${L.capb_2025 !== null ? signedFmt(L.capb_2025, 1) + "%" : "—"}</strong> · IMF FM</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Vergi / GSYH", "Tax / GDP")} ${infoBadge("tax_gdp")}</span></div><div class="lead-tile-val" style="font-size:1.22rem">%${fmt(L.tax_gdp, 1)}</div><div class="lead-tile-foot">${t("Sıra:", "Rank:")} <span class="rank-pill">${rTaxHigh}</span> · ${L.tax_src.split(" ")[0]}</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>GFN ${infoBadge("gfn", true)}</span></div><div class="lead-tile-val" style="font-size:1.22rem;color:${L.gfn_gdp >= 20 ? "var(--red)" : "var(--ink)"}">%${fmt(L.gfn_gdp, 1)}</div><div class="lead-tile-foot">${t("Vade:", "Mat:")} ${fmt(sov.avg_maturity_yr, 1)} ${t("yıl", "yr")} · <span class="rank-pill">${rGfnHigh}</span></div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>pb − pb* ${infoBadge("fiscal_gap", true)}</span></div><div class="lead-tile-val" style="font-size:1.22rem;color:${L.fiscal_gap_pp < -0.5 ? "var(--red)" : "var(--green)"}">${signedFmt(L.fiscal_gap_pp, 1)} <span style="font-size:.82rem">p</span></div><div class="lead-tile-foot">pb*: <strong>${signedFmt(L.pb_star, 1)}%</strong> · r−g: ${signedFmt(rg, 1)}p</div></div>
          <div class="lead-tile"><div class="lead-tile-top"><span>${t("Savunma", "Defense")} ${infoBadge("defense_nato")}</span></div><div class="lead-tile-val" style="font-size:1.22rem">%${fmt(L.defense_gdp, 2)}</div><div class="lead-tile-foot">~$${fmt(L.defense_usd_b, 0)} mr · ${L.defense_src}</div></div>
        </div>
      </section>

      <!-- COFOG Spending Composition + Core KPIs -->
      <section class="card" id="secCofog">
        <div class="card-head">
          <div>
            <h2 class="card-title">${t("Kamu Harcaması Fonksiyonel Dağılımı (COFOG · 100 Kare = %100)", "Functional Public Spending Composition (COFOG · 100 Squares = 100%)")} ${infoBadge("cofog")}</h2>
            <p class="card-sub">${t(`2026 genel devlet harcaması: ~$${fmt(expUsdB, 0)} mr USD (%${fmt(L.exp_gdp, 1)} GSYH) · Kilitli Pay (Faiz+Sosyal): %${L.rigid_share_pct} · Üretken Pay (Altyapı+Eğt+Sağlık): %${L.productive_share_pct}`, `2026 general govt outlays: ~$${fmt(expUsdB, 0)}B (${fmt(L.exp_gdp, 1)}% GDP) · Rigid Share: ${L.rigid_share_pct}% · Productive Share: ${L.productive_share_pct}%`)}</p>
          </div>
        </div>
        <div class="hero-split">
          <div><div class="waffle-grid" id="waffleGrid"></div><p style="font-size:.73rem;color:var(--muted);margin:10px 0 0">${t("Her kare toplam harcamanın %1'ini gösterir. Vurgulamak için satırların üzerine gelin.", "Each square equals 1% of public outlays. Hover legend items to highlight.")}</p></div>
          <div class="waffle-legend" id="waffleLegend"></div>
          <div class="kpi-stack">
            <div class="kpi-block"><div class="kpi-lbl">${t("Nominal GSYH & Kişi Başı", "Nominal GDP & Per Capita")}</div><div class="kpi-val">$${fmt(L.gdp_usd_b, 0)} ${t("mr", "B")}</div><div class="kpi-note">${t("Kişi başı:", "Per capita:")} <strong>$${fmt(pc, 0)}</strong> · ${t("Nüfus:", "Pop:")} ${fmt(c.pop_m, 1)} mn${L.ppp_world_share ? ` · PPP: %${fmt(L.ppp_world_share, 1)}` : ""}</div></div>
            <div class="kpi-block"><div class="kpi-lbl">${t("Para Politikası & Efektif Fonlama", "Monetary Policy & Effective Funding")} ${infoBadge("effective_funding")}</div><div class="kpi-val">%${fmt(effRate(c), 2)} <span style="font-size:.86rem;color:${realRateExAnte(c) >= 0 ? "var(--teal)" : "var(--red)"}">(${t("Ex-Ante", "Ex-Ante")} ${signedFmt(realRateExAnte(c), 1)}% · Ex-Post ${signedFmt(rr, 1)}%)</span></div><div class="kpi-note">${t(c.monetary.last_move_tr, c.monetary.last_move_en)} · ${t("12A Bekl.", "12M Exp.")}: %${fmt(L.cpi_exp_12m, 2)} (${t(L.cpi_exp_src_tr, L.cpi_exp_src_en)})</div></div>
            <div class="kpi-block"><div class="kpi-lbl">${t("Tahvil Eğrisi & Dış Tamponlar", "Yield Curve & FX Buffers")}</div><div class="kpi-val">10Y %${fmt(L.y10, 2)} <span style="font-size:.86rem;color:${sp < 0 ? "var(--red)" : "var(--teal)"}">(${sp >= 0 ? "+" : ""}${sp} bp)</span></div><div class="kpi-note">${t("Rezerv (WB/MB):", "Reserves:")} <strong>$${fmt(L.reserves_b, 1)} mr</strong> · ${t("Cari:", "CA:")} ${signedFmt(L.ca_gdp, 1)}%</div></div>
            <div class="kpi-block"><div class="kpi-lbl">${t("Öncü Döngü & Aktif Mali Kural", "Leading Cycle & Fiscal Rule")}</div><div class="kpi-val" style="font-size:1.05rem">CLI ${fmt(L.cli, 1)} · PMI ${fmt(L.pmi, 1)} <span style="font-size:.85rem;color:${lScore >= 0 ? "var(--teal)" : "var(--red)"}">(${lScore >= 0 ? "+" : ""}${lScore})</span></div><div class="kpi-note">${t(sov.fiscal_rule_tr, sov.fiscal_rule_en)}</div></div>
          </div>
        </div>
      </section>

      <div class="editorial-note" style="margin-bottom:18px"><strong>${t("Analist Değerlendirmesi:", "Analyst Assessment:")}</strong> ${c.notes[state.lang]}</div>

      <div id="secCharts">${renderUnitBarHtml()}</div>

      <div class="grid-2" id="secChartsGrid">
        <section class="card" id="ccFiscalCard"><div class="card-head"><div><h2 class="card-title">${t("Bütçe Dengesi: Gerçekleşme vs Hedef (2019–2027B)", "Fiscal Balance: Actual vs Plan (2019–2027B)")} ${infoBadge("y2026t")}</h2><p class="card-sub" id="ccFiscalSub"></p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccFiscalHost"></div><div class="chart-table-box" style="display:none"></div><div class="chart-footnote"><span>${t("Sarı eşkenarlar 2025 & 2026 başlangıç bütçe hedeflerini; çubuklar 2019–2025 IMF Fiscal Monitor kesinleşenleri ile 2026T (yıl sonu tahmini) ve 2027B bütçesini gösterir.", "Amber diamonds mark 2025 & 2026 initial budget plans; bars show 2019–2025 IMF FM actuals, 2026E full-year estimate & 2027B budget.")}</span></div></section>
        <section class="card" id="ccRevExpCard"><div class="card-head"><div><h2 class="card-title">${t("Kamu Geliri vs Kamu Harcaması (2019–2027B)", "Government Revenue vs Expenditure (2019–2027B)")}</h2><p class="card-sub" id="ccRevExpSub"></p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="chart-legend-bar"><span class="lg-item"><span class="lg-dot" style="background:#0b5d63"></span> ${t("Gelir", "Revenue")}</span><span class="lg-item"><span class="lg-dot" style="background:#c8102e"></span> ${t("Harcama", "Expenditure")}</span></div><div class="svg-host" id="ccRevExpHost"></div><div class="chart-table-box" style="display:none"></div></section>
        <section class="card" id="ccDebtCard"><div class="card-head"><div><h2 class="card-title">${t("Brüt Kamu Borç Stoku (2019–2027B)", "Gross Public Debt Trajectory (2019–2027B)")} ${infoBadge("debt_gdp")}</h2><p class="card-sub" id="ccDebtSub"></p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccDebtHost"></div><div class="chart-table-box" style="display:none"></div></section>
        <section class="card" id="ccPrimCard"><div class="card-head"><div><h2 class="card-title">${t("Faiz Dışı Denge & Net Faiz Yükü (2019–2027B)", "Primary Balance & Interest Burden (2019–2027B)")} ${infoBadge("primary_bal")}</h2><p class="card-sub">${t("GSYH'ye oran (%) — Faiz dışı disiplin vs borç faizi faturası", "% of GDP — Primary discipline vs sovereign interest bill")}</p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccPrimHost"></div><div class="chart-table-box" style="display:none"></div></section>
        <section class="card" id="ccMacroCard"><div class="card-head"><div><h2 class="card-title">${t("Büyüme, Enflasyon ve Politika Faizi (2019–2027B)", "Growth, Inflation & Policy Rate (2019–2027B)")}</h2><p class="card-sub">${t("Makro-parasal politika dengesi (%)", "Macro-monetary policy mix (%)")}</p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccMacroHost"></div><div class="chart-table-box" style="display:none"></div></section>
        <section class="card" id="ccCaCard"><div class="card-head"><div><h2 class="card-title">${t("Cari İşlemler Dengesi (2019–2027B)", "Current Account Balance (2019–2027B)")}</h2><p class="card-sub" id="ccCaSub"></p></div><div class="card-tools"><button class="pill-btn" data-act="table">${t("Tablo", "Table")}</button><button class="pill-btn" data-act="csv">CSV</button><button class="pill-btn" data-act="png">PNG</button></div></div><div class="svg-host" id="ccCaHost"></div><div class="chart-table-box" style="display:none"></div></section>
      </div>

      <section class="card" id="secAnnual">
        <div class="card-head">
          <div><h2 class="card-title">${t(`${c.name.tr}: 2019–2027 Yıllık Kesin Gerçekleşme & Tahmin Tablosu`, `${c.name.en}: 2019–2027 Annual Actuals & Forecast Table`)}</h2><p class="card-sub">${t("Tüm sütunlar tıklanarak sıralanabilir · IMF WEO & Fiscal Monitor (Eki 2026)", "Click any column header to sort · IMF WEO & Fiscal Monitor (Oct 2026)")}</p></div>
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
    const revExpSvg = C.renderGroupedBarChart(document.getElementById("ccRevExpHost"), { labels: yrs, series: [{ name: t("Kamu Geliri", "Revenue"), color: "#0b5d63", values: revS.values }, { name: t("Kamu Harcaması", "Expenditure"), color: "#c8102e", values: expS.values }], unit: revS.unit, dec: revS.dec, lang: state.lang, forecastFromIdx: fcIdx });
    attachChartTools(document.getElementById("ccRevExpCard"), () => revExpSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Gelir", "Rev")} (${revS.unit})`, `${t("Harcama", "Exp")} (${expS.unit})`], rows: yrs.map((y, i) => [y, revS.values[i], expS.values[i]]) }), `${c.code.toLowerCase()}-gelir-harcama`, { title: `${c.name[state.lang]}: ${t("Gelir vs Harcama", "Revenue vs Expenditure")}`, sub: revS.unit });

    const debtS = transformSeries(c, "debt_gdp");
    document.getElementById("ccDebtSub").textContent = `${t("Birim:", "Unit:")} ${debtS.unit}`;
    const debtSvg = C.renderBarChart(document.getElementById("ccDebtHost"), { labels: yrs, values: debtS.values, unit: debtS.unit, color: "#c8102e", forecastFromIdx: fcIdx, dec: debtS.dec, lang: state.lang });
    attachChartTools(document.getElementById("ccDebtCard"), () => debtSvg, () => ({ headers: [t("Yıl", "Year"), `${t("Brüt Borç", "Gross Debt")} (${debtS.unit})`], rows: yrs.map((y, i) => [y, debtS.values[i]]) }), `${c.code.toLowerCase()}-kamu-borcu`, { title: `${c.name[state.lang]}: ${t("Kamu Borç Stoku", "Public Debt")}`, sub: debtS.unit });

    const primSeries = [{ name: t("Faiz Dışı Denge", "Primary Balance"), shortName: t("F.Dışı", "Primary"), color: "#0b5d63", values: c.series.primary_bal }, { name: t("Net Faiz Yükü", "Interest Cost"), shortName: t("Faiz", "Interest"), color: "#d97706", values: c.series.interest_gdp }];
    const primSvg = C.renderLineChart(document.getElementById("ccPrimHost"), { labels: yrs, series: primSeries, unit: "% GSYH", dec: 1, lang: state.lang, refLine: 0, forecastFromIdx: fcIdx, height: 275 });
    attachChartTools(document.getElementById("ccPrimCard"), () => primSvg, () => ({ headers: [t("Yıl", "Year"), t("Faiz Dışı (%)", "Primary (%)"), t("Faiz Gideri (%)", "Interest (%)")], rows: yrs.map((y, i) => [y, c.series.primary_bal[i], c.series.interest_gdp[i]]) }), `${c.code.toLowerCase()}-faiz-disi`, { title: `${c.name[state.lang]}: ${t("Faiz Dışı Denge & Faiz Yükü", "Primary Balance & Interest")}` });

    const macroSeries = [{ name: t("Reel Büyüme", "Real Growth"), shortName: t("Büyüme", "Growth"), color: "#0b5d63", values: c.series.gdp_growth }, { name: t("TÜFE Enflasyon", "CPI Inflation"), shortName: t("TÜFE", "CPI"), color: "#c8102e", values: c.series.cpi }, { name: t("Politika Faizi", "Policy Rate"), shortName: t("Faiz", "Policy"), color: "#1d4ed8", values: c.series.policy_rate }];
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
    const annWrap = document.getElementById("ccAnnualTable");
    annWrap.innerHTML = `<table class="g20-table"><thead><tr><th class="sticky-col">${t("Gösterge", "Indicator")}</th>${yrs.map((y, i) => `<th class="num">${y}${i === 7 ? "T" : i === 8 ? "B" : ""}</th>`).join("")}</tr></thead><tbody>${annualRows.map(([lbl, arr, dec]) => `<tr><td class="sticky-col"><strong>${lbl}</strong></td>${arr.map((v) => `<td class="num">${fmt(v, dec)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    attachSimpleTableSort(annWrap.querySelector("table"));

    document.getElementById("btnDlCountryCsv").addEventListener("click", () => {
      C.downloadCsv([t("Gösterge", "Indicator"), ...yrs.map((y, i) => `${y}${i === 7 ? "T" : i === 8 ? "B" : ""}`)], annualRows.map(([lbl, arr]) => [lbl, ...arr]), `${c.code.toLowerCase()}-2019-2027`);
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
        <p class="hero-lead">${t("OECD Bileşik Öncü Göstergesi (CLI), 3 aylık ivme, imalat PMI, 10Y–2Y getiri eğrisi ve 14 Aralık 2026 merkez bankası kararlarıyla güncellenen reel politika faizleri.", "Real-time cyclical positioning via OECD CLI level & momentum, PMI, 10Y–2Y yield curves, and Dec 14, 2026 central bank real policy rates.")}</p>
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
    document.querySelectorAll("#cycleRealSeg button").forEach((b) => b.addEventListener("click", () => { state.realRateMode = b.dataset.rrm; renderCycleView(root); }));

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
      { key: "interest_gdp", info: "interest_rev", label: t("Faiz Gideri (% GSYH)", "Interest Cost (% GDP)") },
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
          <button type="button" class="pill-btn teal" id="btnShareCmp">${t("Kıyaslama Linkini Kopyala", "Copy Shareable Link")}</button>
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
        <p class="hero-lead">${t("Tüm makro-mali seriler doğrudan birincil kurumlardan (IMF DataMapper Fiscal Monitor & WEO API, OECD Revenue Statistics 2026, NATO/SIPRI 2026, Dünya Bankası WDI ve 20 ulusal hazine) çekilerek doğrulanmıştır.", "Every fiscal and macro series is audited directly against primary institutions: IMF Fiscal Monitor & WEO API, OECD Revenue Statistics 2026, NATO/SIPRI 2026, World Bank WDI, and 20 national Treasuries.")}</p>
      </section>
      <div class="grid-2">
        <section class="card">
          <h2 class="card-title" style="margin-bottom:12px">${t("Birincil Resmî Veri Kaynakları", "Primary Official Data Sources")}</h2>
          <ul style="padding-left:18px;margin:0;line-height:1.85;font-size:.87rem">${DATA.meta.sources.map((s) => `<li><strong>${s.id}:</strong> <a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></li>`).join("")}</ul>
          <div class="editorial-note" style="margin-top:14px">
            <strong>${t("Genel Devlet vs Merkezi Bütçe Kapsam Şeffaflığı:", "General Government vs Central Budget Scope:")}</strong>
            ${t("Ülkeler arası kıyaslamalarda (GSYH oranları, Brüt/Net Borç ve CAPB) IMF Fiscal Monitor'ün standart 'Genel Devlet' tanımı esastır. Yıl içi (YTD) yerel para birimi kartları ise doğrudan ulusal hazinelerin son resmî bültenlerine bağlanır. Savunma harcamaları NATO 2026 ve SIPRI 2025/26 kaynaklıdır.", "Cross-country % GDP ratios, Gross/Net Debt, and CAPB follow IMF Fiscal Monitor harmonized 'General Government' standards. YTD cards link directly to national Treasury monthly releases. Defense figures follow NATO 2026 and SIPRI 2025/26.")}
          </div>
        </section>
        <section class="card">
          <h2 class="card-title" style="margin-bottom:12px">${t("Canlı IMF Fiscal Monitor API Senkronizasyonu & Açık Veri", "Live IMF Fiscal Monitor Sync & Open Data")}</h2>
          <p style="font-size:.87rem;color:var(--ink-2);margin-top:0">${t("Hem Python veri boru hattı (scripts/fetch_g20_data.py) hem de tarayıcı içi canlı düğme doğrudan IMF Fiscal Monitor resmi kodlarını sorgular.", "Both the Python refresh script and live browser sync query live IMF Fiscal Monitor primary codes.")}</p>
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

  /* ---------- Live IMF Sync & Downloads ---------- */
  async function tryLiveBrowserSync() {
    showToast(t("IMF Fiscal Monitor canlı API bağlantısı deneniyor...", "Connecting to live IMF Fiscal Monitor API..."));
    const imfMap = { USA: "USA", CHN: "CHN", EUN: "EURO", DEU: "DEU", JPN: "JPN", IND: "IND", GBR: "GBR", FRA: "FRA", ITA: "ITA", CAN: "CAN", BRA: "BRA", KOR: "KOR", MEX: "MEX", AUS: "AUS", RUS: "RUS", TUR: "TUR", IDN: "IDN", SAU: "SAU", ARG: "ARG", ZAF: "ZAF" };
    const codes = Object.values(imfMap).join("/");
    const indicators = [["G_XWDG_G01_GDP_PT", "debt_gdp"], ["GGXWDN_G01_GDP_PT", "net_debt_gdp"], ["GGXCNL_G01_GDP_PT", "fiscal_bal"], ["GGXONLB_G01_GDP_PT", "primary_bal"], ["GGR_G01_GDP_PT", "rev_gdp"], ["G_X_G01_GDP_PT", "exp_gdp"], ["GGCBP_G01_PGDP_PT", "capb_gdp"], ["NGDP_RPCH", "gdp_growth"], ["PCPIPCH", "cpi"]];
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
      if (updated > 0) { showToast(t(`Canlı IMF Fiscal Monitor senkronizasyonu tamam: ${updated} veri noktası güncellendi.`, `Live IMF FM sync complete: ${updated} points refreshed.`)); renderApp(); }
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
    const headers = ["ISO3", "Country", "SP_Rating", "GDP_USD_B", "Act2025", "Plan2026", "Track2026", "Dev2026_pp", "CAPB", "GrossDebt", "NetDebt", "GFN", "FiscalGap_pp", "TaxToGDP", "Defense_PctGDP", "RigidShare_Pct", "ProdShare_Pct", "RateShock100bp_3Y", "FXShock20pct_pp", "PolicyRate", "CPI", "Growth"];
    const rows = DATA.countries.map((c) => [c.code, c.name[state.lang], c.sovereign.sp, c.latest.gdp_usd_b, c.fiscal_actuals.y2025_act.bal, c.fiscal_actuals.y2026_budget, c.fiscal_actuals.y2026_est, c.fiscal_actuals.y2026_dev_pp, c.latest.capb_gdp ?? "", c.latest.debt_gdp, c.latest.net_debt_gdp ?? "", c.latest.gfn_gdp, c.latest.fiscal_gap_pp, c.latest.tax_gdp, c.latest.defense_gdp, c.latest.rigid_share_pct, c.latest.productive_share_pct, c.stress.rate_shock_100bp_3y, c.stress.fx_shock_20pct, c.latest.policy_rate, c.latest.cpi, c.latest.gdp_growth]);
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
    const headers = ["ISO3", "Country", "PM_Score", "Fiscal_30", "External_25", "Monetary_25", "GrowthPriv_20", "SP", "CDS_5Y_bp", "HeadlinePolicy", "EffectiveFunding", "CPI_Latest", "CPI_Exp12M", "Real_ExAnte_Eff", "Real_ExPost_Eff", "Y2", "Y10", "Curve_2Y_Eff_bp", "Real_10Y_Pct", "TwinBal_PctGDP", "BIS_REER", "ImportCover_Mo", "Res_ST_Debt_Pct", "PublicDebt_PctGDP", "HouseholdDebt_BIS", "CorpDebt_BIS", "TotalEconDebt_PctGDP", "MacroRegime", "Credibility_100", "NextElection"];
    const rows = DATA.countries.map((c) => {
      const m = c.pm, L = c.latest;
      return [c.code, c.name[state.lang], m.pm_score, m.fiscal_sub, m.external_sub, m.monetary_sub, m.growth_priv_sub, c.sovereign.sp, m.cds_5y_bp ?? "NR", L.policy_rate, effRate(c), L.cpi, L.cpi_exp_12m, realRateExAnte(c), realRate(c), L.y2, L.y10, m.curve_2y_policy_bp ?? "", m.real_10y_yield, m.twin_bal_gdp, L.reer, m.import_cover_mo, m.reserve_ccy ? "ReserveCcy" : (m.res_st_debt_pct ?? ""), L.debt_gdp, m.hh_debt_gdp, m.corp_debt_gdp, m.total_econ_debt_gdp, t(m.regime_tr, m.regime_en), m.credibility_score, t(m.next_election_tr, m.next_election_en)];
    });
    C.downloadCsv(headers, rows, `g20-portfoy-masasi-${DATA.meta.updated_at}`);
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

  /* ---------- Routing & Chrome ---------- */
  function parseHash() {
    const full = (window.location.hash || "#genel").replace(/^#\/?/, "");
    const [pathPart, qsPart] = full.split("?");
    const [v, arg] = pathPart.split("/");
    if (v === "ulke") {
      state.view = "ulke";
      if (arg && DATA.countries.some((c) => c.code === arg.toUpperCase())) state.country = arg.toUpperCase();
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
  function navigate(hash) { window.location.hash = "#" + hash; }

  function renderChrome() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.lang = state.lang;
    const navMap = { genel: t("Genel Bakış", "Overview"), gerceklesme: t("Bütçe & Gerçekleşme", "Budgets & Actuals"), portfoy: t("Portföy Masası", "Portfolio Desk"), ulke: t("Ülke Karnesi", "Dossier"), dongu: t("Döngü", "Cycle"), kiyasla: t("Kıyasla", "Compare"), yontem: t("Yöntem", "Method") };
    document.querySelectorAll(".nav-btn[data-view]").forEach((b) => { b.textContent = navMap[b.dataset.view]; b.classList.toggle("active", state.view === b.dataset.view); });
    document.getElementById("brandTitle").textContent = t("G20 Kamu Hesabı", "G20 Public Finance");
    document.getElementById("brandSub").textContent = t("BÜTÇE, GERÇEKLEŞME & PORTFÖY", "BUDGETS, ACTUALS & PM DESK");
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
    else if (state.view === "portfoy") renderPortfolioDesk(root);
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
      else if (e.key === "Escape") { closeSearchModal(); closePopover(); }
    });
    window.addEventListener("hashchange", () => { parseHash(); renderApp(); });
    renderApp();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
