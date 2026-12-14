/* ==========================================================================
   G20 Makro & Kamu Hesabı — Sıfır Dış Kütüphaneli Özel SVG Grafik Motoru
   Waffle, Sütun (taralı tahmin), Çoklu Çizgi, 4-Kadran Döngü Saati,
   G20 Dünya Haritası, Yatay Sıralama + CSV / PNG / Tablo ihracı
   ========================================================================== */
window.G20Charts = (function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  let tooltipEl = null;

  function ensureTooltip() {
    if (!tooltipEl) {
      tooltipEl = document.createElement("div");
      tooltipEl.className = "svg-tooltip";
      document.body.appendChild(tooltipEl);
    }
    return tooltipEl;
  }

  function showTip(evt, html) {
    const t = ensureTooltip();
    t.innerHTML = html;
    t.style.display = "block";
    const pad = 14;
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    const rect = t.getBoundingClientRect();
    if (x + rect.width > window.innerWidth - 10) x = evt.clientX - rect.width - pad;
    if (y + rect.height > window.innerHeight - 10) y = evt.clientY - rect.height - pad;
    t.style.left = Math.max(8, x) + "px";
    t.style.top = Math.max(8, y) + "px";
  }

  function hideTip() {
    if (tooltipEl) tooltipEl.style.display = "none";
  }

  function el(tag, attrs, parent) {
    const node = document.createElementNS(NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== undefined && v !== null) node.setAttribute(k, String(v));
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function fmt(v, dec = 1, lang = "tr") {
    if (v === null || v === undefined || Number.isNaN(v)) return "—";
    return Number(v).toLocaleString(lang === "tr" ? "tr-TR" : "en-US", {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
  }

  /* ---------- PNG & CSV DIŞA AKTARIM ---------- */
  function exportSvgToPng(svgNode, filename) {
    if (!svgNode) return;
    const clone = svgNode.cloneNode(true);
    const vb = svgNode.viewBox.baseVal;
    const w = vb && vb.width ? vb.width : 800;
    const h = vb && vb.height ? vb.height : 360;
    clone.setAttribute("width", w * 2);
    clone.setAttribute("height", h * 2);

    const bg = document.documentElement.getAttribute("data-theme") === "dark" ? "#171a21" : "#ffffff";
    const bgRect = el("rect", { x: 0, y: 0, width: w, height: h, fill: bg });
    clone.insertBefore(bgRect, clone.firstChild);

    const xml = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement("canvas");
      canvas.width = w * 2;
      canvas.height = h * 2;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = (filename || "g20-grafik") + ".png";
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    img.src = url;
  }

  function downloadCsv(headers, rows, filename) {
    const esc = (s) => {
      const str = String(s ?? "");
      return /[",;\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
    };
    const csv = "\uFEFF" + [headers.map(esc).join(","), ...rows.map((r) => r.map(esc).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (filename || "g20-veri") + ".csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  /* ---------- 1. 10x10 WAFFLE GRAFİĞİ ---------- */
  function renderWaffle(gridEl, legendEl, waffleObj, categories, expGdp, gdpUsdB, lang) {
    gridEl.innerHTML = "";
    legendEl.innerHTML = "";
    const cells = [];
    categories.forEach((cat) => {
      const count = Math.max(0, Math.round(waffleObj[cat.key] || 0));
      for (let i = 0; i < count; i++) cells.push(cat);
    });
    while (cells.length < 100) cells.push(categories[categories.length - 1]);
    cells.length = 100;

    const totalExpUsd = (gdpUsdB * expGdp) / 100;
    const cellNodes = [];

    cells.forEach((cat) => {
      const d = document.createElement("div");
      d.className = "waffle-cell";
      d.style.background = cat.color;
      d.dataset.cat = cat.key;
      const lbl = lang === "tr" ? cat.label_tr : cat.label_en;
      const pct = waffleObj[cat.key] || 0;
      const usdB = (totalExpUsd * pct) / 100;
      d.addEventListener("pointermove", (e) => {
        showTip(e, `<strong>${lbl}</strong><br>${lang === "tr" ? "Harcama payı" : "Spending share"}: <b>%${pct}</b><br>~${fmt(usdB, 0, lang)} ${lang === "tr" ? "mr USD" : "B USD"}`);
      });
      d.addEventListener("pointerleave", hideTip);
      gridEl.appendChild(d);
      cellNodes.push(d);
    });

    const highlight = (key) => {
      cellNodes.forEach((n) => n.classList.toggle("dim", Boolean(key) && n.dataset.cat !== key));
    };

    categories.forEach((cat) => {
      const pct = waffleObj[cat.key] || 0;
      const usdB = (totalExpUsd * pct) / 100;
      const item = document.createElement("div");
      item.className = "wl-item";
      const lbl = lang === "tr" ? cat.label_tr : cat.label_en;
      item.innerHTML = `
        <div class="wl-left">
          <span class="wl-dot" style="background:${cat.color}"></span>
          <div>
            <span class="wl-name">${lbl}</span>
            <span class="wl-sub">~${fmt(usdB, 0, lang)} ${lang === "tr" ? "milyar USD" : "B USD"} (${lang === "tr" ? "GSYH %" : "% GDP "}${fmt((expGdp * pct) / 100, 1, lang)})</span>
          </div>
        </div>
        <span class="wl-pct">${lang === "tr" ? "%" + pct : pct + "%"}</span>
      `;
      item.addEventListener("mouseenter", () => highlight(cat.key));
      item.addEventListener("mouseleave", () => highlight(null));
      legendEl.appendChild(item);
    });
  }

  /* ---------- 2. SÜTUN GRAFİĞİ (POZİTİF/NEGATİF + TARALI TAHMİN) ---------- */
  function renderBarChart(container, cfg) {
    const {
      labels, values, unit = "%", color = "#c8102e", negColor = "#c8102e", posColor = "#0b5d63",
      diverging = false, forecastFromIdx = 99, dec = 1, lang = "tr", height = 270
    } = cfg;
    container.innerHTML = "";
    const W = 680, H = height;
    const pad = { top: 24, right: 18, bottom: 34, left: 48 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const defs = el("defs", {}, svg);
    const patId = "hatch_" + Math.random().toString(36).slice(2, 8);
    const pat = el("pattern", { id: patId, width: 7, height: 7, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, defs);
    el("rect", { width: 7, height: 7, fill: "rgba(255,255,255,0.18)" }, pat);
    el("line", { x1: 0, y1: 0, x2: 0, y2: 7, stroke: "rgba(255,255,255,0.55)", "stroke-width": 2.4 }, pat);

    const nums = values.filter((v) => v !== null && !Number.isNaN(v));
    let minV = Math.min(0, ...nums);
    let maxV = Math.max(0, ...nums);
    if (minV === maxV) { maxV += 1; }
    const span = maxV - minV;
    minV = minV < 0 ? minV - span * 0.14 : 0;
    maxV = maxV > 0 ? maxV + span * 0.14 : 0;

    const yOf = (v) => pad.top + ((maxV - v) / (maxV - minV)) * ch;
    const zeroY = yOf(0);
    const ink = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim() || "#64748b";
    const gridCol = getComputedStyle(document.documentElement).getPropertyValue("--border").trim() || "#e3e1d9";

    // Y gridlines
    const ticks = 5;
    for (let i = 0; i <= ticks; i++) {
      const val = minV + ((maxV - minV) * i) / ticks;
      const y = yOf(val);
      el("line", { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridCol, "stroke-dasharray": val === 0 ? "" : "3,3" }, svg);
      const t = el("text", { x: pad.left - 7, y: y + 4, "text-anchor": "end", fill: ink, "font-size": 11, "font-variant-numeric": "tabular-nums" }, svg);
      t.textContent = fmt(val, Math.abs(maxV - minV) < 5 ? 1 : 0, lang);
    }

    // Zero baseline
    el("line", { x1: pad.left, y1: zeroY, x2: W - pad.right, y2: zeroY, stroke: ink, "stroke-width": 1.2 }, svg);

    const slot = cw / labels.length;
    const barW = Math.min(46, slot * 0.62);

    values.forEach((v, i) => {
      const cx = pad.left + slot * i + slot / 2;
      const isFc = i >= forecastFromIdx;
      const fillCol = diverging ? (v >= 0 ? posColor : negColor) : color;
      const yVal = yOf(v);
      const yTop = Math.min(zeroY, yVal);
      const bh = Math.max(2, Math.abs(yVal - zeroY));

      const g = el("g", { style: "cursor:pointer" }, svg);
      el("rect", {
        x: cx - barW / 2, y: yTop, width: barW, height: bh, rx: 3,
        fill: fillCol, opacity: isFc ? 0.8 : 0.94
      }, g);
      if (isFc) {
        el("rect", { x: cx - barW / 2, y: yTop, width: barW, height: bh, rx: 3, fill: `url(#${patId})` }, g);
      }

      const valTxt = el("text", {
        x: cx,
        y: v >= 0 ? yTop - 6 : yTop + bh + 13,
        "text-anchor": "middle",
        fill: getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#14161a",
        "font-size": 10.5,
        "font-weight": 700
      }, g);
      valTxt.textContent = fmt(v, dec, lang);

      const xTxt = el("text", {
        x: cx, y: H - 10, "text-anchor": "middle", fill: ink, "font-size": 11,
        "font-weight": isFc ? 700 : 500
      }, svg);
      xTxt.textContent = isFc ? `${labels[i]}T` : String(labels[i]);

      g.addEventListener("pointermove", (e) => {
        const fcNote = isFc ? ` <span style="opacity:.75">(${lang === "tr" ? "IMF Tahmin" : "IMF Forecast"})</span>` : "";
        showTip(e, `<strong>${labels[i]}${fcNote}</strong><br>${fmt(v, dec, lang)} ${unit}`);
      });
      g.addEventListener("pointerleave", hideTip);
    });

    return svg;
  }

  /* ---------- 3. ÇOKLU ÇİZGİ GRAFİĞİ ---------- */
  function renderLineChart(container, cfg) {
    const {
      labels, series, unit = "%", dec = 1, lang = "tr", height = 290, refLine = null
    } = cfg;
    container.innerHTML = "";
    const W = 720, H = height;
    const pad = { top: 24, right: 20, bottom: 38, left: 52 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const allVals = series.flatMap((s) => s.values).filter((v) => v !== null && !Number.isNaN(v));
    if (refLine !== null) allVals.push(refLine);
    let minV = Math.min(...allVals);
    let maxV = Math.max(...allVals);
    const span = Math.max(1, maxV - minV);
    minV -= span * 0.12;
    maxV += span * 0.12;

    const xOf = (i) => pad.left + (labels.length === 1 ? cw / 2 : (i / (labels.length - 1)) * cw);
    const yOf = (v) => pad.top + ((maxV - v) / (maxV - minV)) * ch;

    const ink = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim() || "#64748b";
    const gridCol = getComputedStyle(document.documentElement).getPropertyValue("--border").trim() || "#e3e1d9";

    for (let i = 0; i <= 4; i++) {
      const val = minV + ((maxV - minV) * i) / 4;
      const y = yOf(val);
      el("line", { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridCol, "stroke-dasharray": "3,3" }, svg);
      const t = el("text", { x: pad.left - 8, y: y + 4, "text-anchor": "end", fill: ink, "font-size": 11 }, svg);
      t.textContent = fmt(val, Math.abs(maxV - minV) < 6 ? 1 : 0, lang);
    }

    if (refLine !== null) {
      const ry = yOf(refLine);
      el("line", { x1: pad.left, y1: ry, x2: W - pad.right, y2: ry, stroke: ink, "stroke-width": 1.3, "stroke-dasharray": "5,4" }, svg);
    }

    labels.forEach((lbl, i) => {
      const t = el("text", { x: xOf(i), y: H - 12, "text-anchor": "middle", fill: ink, "font-size": 11 }, svg);
      t.textContent = String(lbl);
    });

    series.forEach((s) => {
      const pts = s.values.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");
      el("polyline", {
        points: pts,
        fill: "none",
        stroke: s.color,
        "stroke-width": s.dashed ? 2.2 : 2.8,
        "stroke-dasharray": s.dashed ? "6,4" : "",
        "stroke-linejoin": "round",
        "stroke-linecap": "round"
      }, svg);

      s.values.forEach((v, i) => {
        el("circle", { cx: xOf(i), cy: yOf(v), r: 3.6, fill: s.color, stroke: "#fff", "stroke-width": 1.2 }, svg);
      });
    });

    // Hover columns
    const guide = el("line", { x1: 0, y1: pad.top, x2: 0, y2: H - pad.bottom, stroke: ink, "stroke-dasharray": "2,2", opacity: 0 }, svg);
    labels.forEach((lbl, i) => {
      const slot = cw / Math.max(1, labels.length - 1);
      const rx = Math.max(pad.left, xOf(i) - slot / 2);
      const rw = Math.min(W - pad.right - rx, i === 0 || i === labels.length - 1 ? slot / 2 : slot);
      const hit = el("rect", { x: rx, y: pad.top, width: Math.max(14, rw), height: ch, fill: "transparent", style: "cursor:crosshair" }, svg);
      hit.addEventListener("pointermove", (e) => {
        guide.setAttribute("x1", xOf(i));
        guide.setAttribute("x2", xOf(i));
        guide.setAttribute("opacity", 0.7);
        const lines = series.map((s) => `<span style="color:${s.color}">●</span> ${s.name}: <b>${fmt(s.values[i], dec, lang)} ${unit}</b>`).join("<br>");
        showTip(e, `<strong>${lbl}</strong><br>${lines}`);
      });
      hit.addEventListener("pointerleave", () => {
        guide.setAttribute("opacity", 0);
        hideTip();
      });
    });

    return svg;
  }

  /* ---------- 4. 4-KADRANLI G20 DÖNGÜ SAATİ (BUSINESS CYCLE CLOCK) ---------- */
  function renderCycleClock(container, countries, lang, onSelect) {
    container.innerHTML = "";
    const W = 820, H = 450;
    const pad = { top: 34, right: 32, bottom: 48, left: 58 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);

    const minX = 98.4, maxX = 102.0;
    const minY = -0.75, maxY = 0.85;
    const xOf = (v) => pad.left + ((Math.min(maxX, Math.max(minX, v)) - minX) / (maxX - minX)) * cw;
    const yOf = (v) => pad.top + ((maxY - Math.min(maxY, Math.max(minY, v))) / (maxY - minY)) * ch;

    const cx0 = xOf(100.0);
    const cy0 = yOf(0.0);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";

    // 4 quadrant fills
    const quads = [
      { x: cx0, y: pad.top, w: W - pad.right - cx0, h: cy0 - pad.top, fill: isDark ? "rgba(52,211,153,0.08)" : "rgba(15,118,110,0.07)", title: lang === "tr" ? "GENİŞLEME (Trend Üstü & Yükselen)" : "EXPANSION (Above Trend & Rising)", col: "#0f766e", tx: W - pad.right - 12, ty: pad.top + 20, anchor: "end" },
      { x: pad.left, y: pad.top, w: cx0 - pad.left, h: cy0 - pad.top, fill: isDark ? "rgba(96,165,250,0.08)" : "rgba(29,78,216,0.06)", title: lang === "tr" ? "TOPARLANMA (Trend Altı & Yükselen)" : "RECOVERY (Below Trend & Rising)", col: "#1d4ed8", tx: pad.left + 12, ty: pad.top + 20, anchor: "start" },
      { x: pad.left, y: cy0, w: cx0 - pad.left, h: H - pad.bottom - cy0, fill: isDark ? "rgba(220,38,62,0.10)" : "rgba(200,16,46,0.07)", title: lang === "tr" ? "DARALMA / SOĞUMA (Trend Altı & Düşen)" : "CONTRACTION (Below Trend & Falling)", col: "#c8102e", tx: pad.left + 12, ty: H - pad.bottom - 12, anchor: "start" },
      { x: cx0, y: cy0, w: W - pad.right - cx0, h: H - pad.bottom - cy0, fill: isDark ? "rgba(251,191,36,0.08)" : "rgba(180,83,9,0.07)", title: lang === "tr" ? "YAVAŞLAMA (Trend Üstü & Düşen)" : "SLOWDOWN (Above Trend & Falling)", col: "#b45309", tx: W - pad.right - 12, ty: H - pad.bottom - 12, anchor: "end" }
    ];

    quads.forEach((q) => {
      el("rect", { x: q.x, y: q.y, width: q.w, height: q.h, fill: q.fill }, svg);
      const t = el("text", { x: q.tx, y: q.ty, "text-anchor": q.anchor, fill: q.col, "font-size": 11, "font-weight": 700, "letter-spacing": "0.03em" }, svg);
      t.textContent = q.title;
    });

    const borderCol = getComputedStyle(document.documentElement).getPropertyValue("--border-strong").trim() || "#cfcbbd";
    const ink = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim() || "#64748b";
    el("rect", { x: pad.left, y: pad.top, width: cw, height: ch, fill: "none", stroke: borderCol }, svg);
    el("line", { x1: cx0, y1: pad.top, x2: cx0, y2: H - pad.bottom, stroke: ink, "stroke-width": 1.4, "stroke-dasharray": "4,3" }, svg);
    el("line", { x1: pad.left, y1: cy0, x2: W - pad.right, y2: cy0, stroke: ink, "stroke-width": 1.4, "stroke-dasharray": "4,3" }, svg);

    // Axis ticks & labels
    [98.5, 99.0, 99.5, 100.0, 100.5, 101.0, 101.5, 102.0].forEach((xv) => {
      const tx = el("text", { x: xOf(xv), y: H - 24, "text-anchor": "middle", fill: ink, "font-size": 10.5 }, svg);
      tx.textContent = fmt(xv, 1, lang);
    });
    [-0.6, -0.3, 0, 0.3, 0.6].forEach((yv) => {
      const ty = el("text", { x: pad.left - 8, y: yOf(yv) + 4, "text-anchor": "end", fill: ink, "font-size": 10.5 }, svg);
      ty.textContent = (yv > 0 ? "+" : "") + fmt(yv, 1, lang);
    });

    const xl = el("text", { x: pad.left + cw / 2, y: H - 6, "text-anchor": "middle", fill: ink, "font-size": 11.5, "font-weight": 600 }, svg);
    xl.textContent = lang === "tr" ? "OECD Bileşik Öncü Gösterge Seviyesi (CLI, 100 = Uzun Dönem Trend)" : "OECD Composite Leading Indicator Level (CLI, 100 = Trend)";
    const yl = el("text", {
      x: 16, y: pad.top + ch / 2, "text-anchor": "middle", fill: ink, "font-size": 11.5, "font-weight": 600,
      transform: `rotate(-90 16 ${pad.top + ch / 2})`
    }, svg);
    yl.textContent = lang === "tr" ? "3 Aylık İvme (Momentum)" : "3-Month Momentum";

    countries.forEach((c) => {
      const x = xOf(c.latest.cli);
      const y = yOf(c.latest.cli_mom);
      const r = Math.max(10, Math.min(24, 7 + Math.sqrt(c.latest.gdp_usd_b) * 0.085));
      const col = c.latest.cli >= 100
        ? (c.latest.cli_mom >= 0 ? "#0f766e" : "#b45309")
        : (c.latest.cli_mom >= 0 ? "#1d4ed8" : "#c8102e");

      const g = el("g", { style: "cursor:pointer" }, svg);
      el("circle", { cx: x, cy: y, r, fill: col, "fill-opacity": 0.84, stroke: "#fff", "stroke-width": 1.8 }, g);
      const lbl = el("text", { x, y: y + 3.5, "text-anchor": "middle", fill: "#fff", "font-size": r > 15 ? 9.5 : 8.5, "font-weight": 800 }, g);
      lbl.textContent = c.code;

      g.addEventListener("pointermove", (e) => {
        const sp = Math.round((c.latest.y10 - c.latest.y2) * 100);
        showTip(e, `
          <strong>${c.flag} ${c.name[lang]} (${c.code})</strong><br>
          CLI: <b>${fmt(c.latest.cli, 1, lang)}</b> (${c.latest.cli_mom >= 0 ? "+" : ""}${fmt(c.latest.cli_mom, 1, lang)})<br>
          PMI: <b>${fmt(c.latest.pmi, 1, lang)}</b> · 10Y–2Y: <b>${sp >= 0 ? "+" : ""}${sp} bp</b><br>
          ${lang === "tr" ? "2026 Büyüme" : "2026 Growth"}: <b>%${fmt(c.latest.gdp_growth, 1, lang)}</b><br>
          <span style="opacity:.75">${lang === "tr" ? "Karneyi açmak için tıklayın" : "Click to open country card"}</span>
        `);
      });
      g.addEventListener("pointerleave", hideTip);
      g.addEventListener("click", () => onSelect && onSelect(c.code));
    });

    return svg;
  }

  /* ---------- 5. İNTERAKTİF G20 DÜNYA HARİTASI ---------- */
  function renderG20Map(container, countries, metricCfg, lang, onSelect) {
    container.innerHTML = "";
    const W = 940, H = 430;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const landFill = isDark ? "#232834" : "#eceae3";
    const landStroke = isDark ? "#333b4d" : "#d6d3c8";

    // Stilize temiz kıta silüetleri (sıfır dış topojson bağımlılığı)
    const continents = [
      "M95,70 L270,65 L310,120 L275,185 L230,225 L195,235 L165,195 L130,140 Z",
      "M255,250 L335,260 L368,315 L320,405 L282,400 L265,330 L245,280 Z",
      "M440,85 L560,72 L580,145 L535,172 L475,170 L445,140 Z",
      "M445,188 L545,188 L595,245 L565,375 L515,382 L475,305 L435,245 Z",
      "M565,72 L835,80 L860,175 L795,245 L725,265 L655,255 L585,220 L565,155 Z",
      "M725,278 L805,282 L810,302 L735,300 Z",
      "M760,320 L862,320 L875,378 L815,392 L760,368 Z"
    ];
    continents.forEach((d) => {
      el("path", { d, fill: landFill, stroke: landStroke, "stroke-width": 1.2, "stroke-linejoin": "round" }, svg);
    });

    [130, 225, 320].forEach((y) => {
      el("line", { x1: 30, y1: y, x2: W - 30, y2: y, stroke: landStroke, "stroke-dasharray": "2,4", opacity: 0.5 }, svg);
    });

    const vals = countries.map((c) => metricCfg.get(c));
    const minV = Math.min(...vals);
    const maxV = Math.max(...vals);

    function colorFor(val) {
      if (metricCfg.colorFn) return metricCfg.colorFn(val);
      const t = maxV === minV ? 0.5 : (val - minV) / (maxV - minV);
      if (metricCfg.higherBad) {
        if (t > 0.66) return "#c8102e";
        if (t > 0.35) return "#d97706";
        return "#0b5d63";
      } else {
        if (t > 0.66) return "#0b5d63";
        if (t > 0.35) return "#2563eb";
        return "#c8102e";
      }
    }

    countries.forEach((c) => {
      const [cx, cy] = c.coords;
      const val = metricCfg.get(c);
      const fill = colorFor(val);
      const r = Math.max(13, Math.min(24, 10 + Math.sqrt(c.latest.gdp_usd_b) * 0.08));

      const g = el("g", { style: "cursor:pointer" }, svg);
      el("circle", { cx, cy, r: r + 3, fill, opacity: 0.18 }, g);
      el("circle", { cx, cy, r, fill, stroke: "#fff", "stroke-width": 1.8 }, g);
      const txt = el("text", { x: cx, y: cy + 3.5, "text-anchor": "middle", fill: "#fff", "font-size": 9, "font-weight": 800 }, g);
      txt.textContent = c.code;

      g.addEventListener("pointermove", (e) => {
        showTip(e, `
          <strong>${c.flag} ${c.name[lang]}</strong><br>
          ${metricCfg.label}: <b>${metricCfg.fmt(val, lang)}</b><br>
          GSYH: <b>$${fmt(c.latest.gdp_usd_b, 0, lang)} mr</b> · CLI: <b>${fmt(c.latest.cli, 1, lang)}</b><br>
          <span style="opacity:.75">${lang === "tr" ? "Ülke karnesini aç" : "Open country card"}</span>
        `);
      });
      g.addEventListener("pointerleave", hideTip);
      g.addEventListener("click", () => onSelect && onSelect(c.code));
    });

    return svg;
  }

  /* ---------- 6. YATAY SIRALAMA ÇUBUK GRAFİĞİ ---------- */
  function renderHorizontalBars(container, items, cfg) {
    const { unit = "%", dec = 1, lang = "tr", diverging = false, posColor = "#0b5d63", negColor = "#c8102e", color = "#c8102e", onSelect } = cfg;
    container.innerHTML = "";
    const rowH = 26;
    const W = 640;
    const H = Math.max(180, items.length * rowH + 34);
    const pad = { top: 12, right: 56, bottom: 18, left: 132 };
    const cw = W - pad.left - pad.right;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const vals = items.map((d) => d.value);
    const minV = Math.min(0, ...vals);
    const maxV = Math.max(0, ...vals);
    const span = Math.max(1, maxV - minV);
    const xOf = (v) => pad.left + ((v - minV) / span) * cw;
    const zeroX = xOf(0);

    const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#14161a";
    const muted = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim() || "#64748b";
    el("line", { x1: zeroX, y1: pad.top, x2: zeroX, y2: H - pad.bottom, stroke: muted, "stroke-width": 1.1 }, svg);

    items.forEach((item, i) => {
      const y = pad.top + i * rowH;
      const vx = xOf(item.value);
      const bx = Math.min(zeroX, vx);
      const bw = Math.max(2, Math.abs(vx - zeroX));
      const fill = diverging ? (item.value >= 0 ? posColor : negColor) : color;

      const g = el("g", { style: onSelect ? "cursor:pointer" : "" }, svg);
      const lbl = el("text", { x: pad.left - 8, y: y + 16, "text-anchor": "end", fill: ink, "font-size": 11.5, "font-weight": 600 }, g);
      lbl.textContent = item.label;

      el("rect", { x: bx, y: y + 4, width: bw, height: 16, rx: 3, fill, opacity: 0.9 }, g);

      const vt = el("text", {
        x: item.value >= 0 ? bx + bw + 6 : bx - 6,
        y: y + 16,
        "text-anchor": item.value >= 0 ? "start" : "end",
        fill: ink,
        "font-size": 11,
        "font-weight": 700
      }, g);
      vt.textContent = `${fmt(item.value, dec, lang)}${unit}`;

      if (onSelect && item.code) {
        g.addEventListener("click", () => onSelect(item.code));
      }
      g.addEventListener("pointermove", (e) => {
        showTip(e, `<strong>${item.label}</strong><br>${fmt(item.value, dec, lang)} ${unit}`);
      });
      g.addEventListener("pointerleave", hideTip);
    });

    return svg;
  }

  return {
    fmt,
    exportSvgToPng,
    downloadCsv,
    renderWaffle,
    renderBarChart,
    renderLineChart,
    renderCycleClock,
    renderG20Map,
    renderHorizontalBars
  };
})();
