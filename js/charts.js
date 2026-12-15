/* =========================================================================
   G20 Kamu Hesabı — Publication-Grade SVG Chart, Map & Editorial PNG Engine
   Zero external dependencies · Collision-free labels · Anti-clip margins
   ========================================================================= */
(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, parent) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== null && v !== undefined) node.setAttribute(k, String(v));
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function cssVar(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }

  function fmt(n, dec = 1, lang = "tr") {
    if (n === null || n === undefined || Number.isNaN(n)) return "—";
    return Number(n).toLocaleString(lang === "tr" ? "tr-TR" : "en-US", {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
  }

  function signedFmt(n, dec = 1, lang = "tr") {
    if (n === null || n === undefined || Number.isNaN(n)) return "—";
    const s = fmt(Math.abs(n), dec, lang);
    return n > 0 ? `+${s}` : n < 0 ? `−${s}` : s;
  }

  /* ---------- Global Floating Tooltip ---------- */
  let tipEl = null;
  function getTip() {
    if (!tipEl) {
      tipEl = document.createElement("div");
      tipEl.className = "chart-tooltip";
      document.body.appendChild(tipEl);
    }
    return tipEl;
  }
  function showTip(evt, html) {
    const t = getTip();
    t.innerHTML = html;
    t.classList.add("visible");
    const pad = 14;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = t.getBoundingClientRect();
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    if (x + rect.width > vw - 10) x = Math.max(10, evt.clientX - rect.width - pad);
    if (y + rect.height > vh - 10) y = Math.max(10, evt.clientY - rect.height - pad);
    t.style.left = x + "px";
    t.style.top = y + "px";
  }
  function hideTip() {
    if (tipEl) tipEl.classList.remove("visible");
  }

  /* ---------- Iterative 2D Label Collision Solver ---------- */
  function resolveLabelCollisions(nodes, bounds, iters = 34) {
    // nodes: [{ x, y, ax, ay, w, h }]
    for (let step = 0; step < iters; step++) {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const minX = (a.w + b.w) / 2 + 4;
          const minY = (a.h + b.h) / 2 + 3;
          if (Math.abs(dx) < minX && Math.abs(dy) < minY) {
            const penX = minX - Math.abs(dx);
            const penY = minY - Math.abs(dy);
            if (penY <= penX) {
              const push = (penY / 2) + 0.6;
              const dir = dy >= 0 ? 1 : -1;
              a.y += dir * push;
              b.y -= dir * push;
            } else {
              const push = (penX / 2) + 0.6;
              const dir = dx >= 0 ? 1 : -1;
              a.x += dir * push;
              b.x -= dir * push;
            }
          }
        }
      }
      // Gentle spring back toward anchor + strict bounds clamp
      for (const n of nodes) {
        n.x += (n.ax - n.x) * 0.06;
        n.y += (n.ay - n.y) * 0.06;
        n.x = Math.max(bounds.minX + n.w / 2, Math.min(bounds.maxX - n.w / 2, n.x));
        n.y = Math.max(bounds.minY + n.h / 2, Math.min(bounds.maxY - n.h / 2, n.y));
      }
    }
  }

  /* ---------- Color Scale Helper ---------- */
  function mapColor(val, cfg) {
    if (val === null || val === undefined || Number.isNaN(val)) return cssVar("--map-land", "#e4e2d9");
    const { domain, stops } = cfg;
    // stops: [good, midGood, mid, midBad, bad] (5-step editorial choropleth)
    const t = Math.max(0, Math.min(1, (val - domain[0]) / Math.max(0.0001, domain[1] - domain[0])));
    const idx = Math.min(stops.length - 1, Math.floor(t * stops.length));
    return stops[idx];
  }

  /* ---------- 1. REAL NATURAL EARTH CHOROPLETH MAP + EUROPE INSET ---------- */
  function renderG20Map(worldHost, europeHost, countries, metricCfg, lang, onSelect) {
    worldHost.innerHTML = "";
    if (europeHost) europeHost.innerHTML = "";
    const geo = window.G20_WORLD_MAP;
    if (!geo) return null;

    const byCode = Object.fromEntries(countries.map((c) => [c.code, c]));
    const landBg = cssVar("--map-land", "#e4e2d9");
    const strokeCol = cssVar("--map-stroke", "#ffffff");
    const ink = cssVar("--ink", "#14161a");
    const surface = cssVar("--surface", "#ffffff");
    const borderStrong = cssVar("--border-strong", "#ccc8bc");

    const buildTip = (c) => {
      const val = metricCfg.get(c);
      const act = c.fiscal_actuals;
      const extraLine = metricCfg.tipExtra ? `<div style="margin-top:3px;opacity:.92">${metricCfg.tipExtra(c)}</div>` : "";
      const ytdLine = act && act.ytd
        ? `<div style="margin-top:4px;padding-top:4px;border-top:1px solid rgba(255,255,255,0.16);opacity:.9">${act.ytd.period_tr ? (lang === "tr" ? act.ytd.period_tr : act.ytd.period_en) : ""}: <b>${act.ytd.bal_local}</b></div>`
        : "";
      return `<strong>${c.name[lang]} (${c.code})</strong><br>${metricCfg.label}: <b>${metricCfg.fmt(val)}</b>${extraLine}<br>${lang === "tr" ? "Borç" : "Debt"}: %${fmt(c.latest.debt_gdp, 1, lang)} · ${lang === "tr" ? "Kredi Notu" : "Rating"}: ${c.sovereign.sp}${ytdLine}`;
    };

    /* --- Main World Map (Robinson 960x470) --- */
    const W = geo.world.width, H = geo.world.height;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": metricCfg.label }, worldHost);

    // Subtle ocean graticule lines
    for (let y = 85; y < H - 40; y += 90) {
      el("line", { x1: 18, y1: y, x2: W - 18, y2: y, stroke: borderStrong, "stroke-opacity": 0.25, "stroke-dasharray": "3,5" }, svg);
    }

    // Background non-G20 countries
    el("path", { d: geo.world.bg, fill: landBg, stroke: strokeCol, "stroke-width": 0.45 }, svg);

    // EU-27 non-G20 member states -> clickable for EUN
    const euC = byCode.EUN;
    const euFill = mapColor(metricCfg.get(euC), metricCfg);
    const euPath = el("path", {
      d: geo.world.euOther, fill: euFill, stroke: strokeCol, "stroke-width": 0.55,
      opacity: 0.88, style: "cursor:pointer;transition:opacity .14s"
    }, svg);
    euPath.addEventListener("pointermove", (e) => { euPath.setAttribute("opacity", "1"); showTip(e, buildTip(euC)); });
    euPath.addEventListener("pointerleave", () => { euPath.setAttribute("opacity", "0.88"); hideTip(); });
    euPath.addEventListener("click", () => onSelect("EUN"));

    // Individual 19 G20 countries
    for (const [code, dPath] of Object.entries(geo.world.g20)) {
      const c = byCode[code];
      if (!c) continue;
      const fill = mapColor(metricCfg.get(c), metricCfg);
      const p = el("path", {
        d: dPath, fill, stroke: strokeCol, "stroke-width": 0.7,
        style: "cursor:pointer;transition:filter .14s"
      }, svg);
      p.addEventListener("pointermove", (e) => { p.style.filter = "brightness(1.12)"; showTip(e, buildTip(c)); });
      p.addEventListener("pointerleave", () => { p.style.filter = ""; hideTip(); });
      p.addEventListener("click", () => onSelect(code));
    }

    // Europe zoom highlight box on World Map
    el("rect", {
      x: 432, y: 80, width: 128, height: 84, rx: 5,
      fill: "none", stroke: "#c8102e", "stroke-width": 1.3, "stroke-dasharray": "4,3", opacity: 0.9
    }, svg);
    const ezTxt = lang === "tr" ? "AVRUPA YAKINLAŞTIRMA →" : "EUROPE INSET →";
    const ezW = ezTxt.length * 5.8 + 12;
    el("rect", {
      x: 432, y: 61, width: ezW, height: 15, rx: 3,
      fill: surface, "fill-opacity": 0.94, stroke: "#c8102e", "stroke-width": 0.8
    }, svg);
    const ezLbl = el("text", { x: 438, y: 71.5, fill: "#c8102e", "font-size": 8.8, "font-weight": 700, "letter-spacing": "0.03em" }, svg);
    ezLbl.textContent = ezTxt;

    // Crisp non-Europe callout pill labels (Europe countries are labeled cleanly in the inset!)
    const WORLD_TAG_POS = {
      CAN: [224, 96], USA: [232, 166], MEX: [215, 224], BRA: [344, 304], ARG: [305, 386],
      RUS: [678, 86], SAU: [596, 212], ZAF: [544, 368], IND: [684, 228],
      CHN: [744, 174], KOR: [805, 160], JPN: [864, 180], IDN: [780, 294], AUS: [816, 356]
    };

    for (const [code, [tx, ty]] of Object.entries(WORLD_TAG_POS)) {
      const c = byCode[code];
      if (!c) continue;
      const val = metricCfg.get(c);
      const g = el("g", { style: "cursor:pointer" }, svg);
      const txtStr = `${code} ${metricCfg.shortFmt(val)}`;
      const pillW = Math.max(46, txtStr.length * 6.0 + 10);
      el("rect", {
        x: tx - pillW / 2, y: ty - 9.5, width: pillW, height: 18, rx: 4,
        fill: surface, "fill-opacity": 0.92, stroke: borderStrong, "stroke-width": 0.9
      }, g);
      const dotCol = mapColor(val, metricCfg);
      el("circle", { cx: tx - pillW / 2 + 6, cy: ty - 0.5, r: 3, fill: dotCol }, g);
      const t = el("text", {
        x: tx + 3, y: ty + 3, "text-anchor": "middle", fill: ink,
        "font-size": 9.5, "font-weight": 700, "font-variant-numeric": "tabular-nums"
      }, g);
      t.textContent = txtStr;
      g.addEventListener("pointermove", (e) => showTip(e, buildTip(c)));
      g.addEventListener("pointerleave", hideTip);
      g.addEventListener("click", () => onSelect(code));
    }

    /* --- Docked Europe Zoom Inset (300x210, clipped cleanly) --- */
    if (europeHost) {
      const EW = geo.europe.width, EH = geo.europe.height;
      const esvg = el("svg", { viewBox: `0 0 ${EW} ${EH}`, role: "img", "aria-label": "Europe G20 Inset" }, europeHost);
      const clipId = "euClip_" + Math.random().toString(36).slice(2, 7);
      const defs = el("defs", {}, esvg);
      const cp = el("clipPath", { id: clipId }, defs);
      el("rect", { x: 0, y: 0, width: EW, height: EH, rx: 4 }, cp);
      const layer = el("g", { "clip-path": `url(#${clipId})` }, esvg);

      el("path", { d: geo.europe.bg, fill: landBg, stroke: strokeCol, "stroke-width": 0.6 }, layer);
      const eEu = el("path", {
        d: geo.europe.euOther, fill: euFill, stroke: strokeCol, "stroke-width": 0.7,
        opacity: 0.88, style: "cursor:pointer"
      }, layer);
      eEu.addEventListener("pointermove", (e) => { eEu.setAttribute("opacity", "1"); showTip(e, buildTip(euC)); });
      eEu.addEventListener("pointerleave", () => { eEu.setAttribute("opacity", "0.88"); hideTip(); });
      eEu.addEventListener("click", () => onSelect("EUN"));

      for (const [code, dPath] of Object.entries(geo.europe.g20)) {
        const c = byCode[code];
        if (!c) continue;
        const fill = mapColor(metricCfg.get(c), metricCfg);
        const p = el("path", { d: dPath, fill, stroke: strokeCol, "stroke-width": 0.9, style: "cursor:pointer" }, layer);
        p.addEventListener("pointermove", (e) => { p.style.filter = "brightness(1.12)"; showTip(e, buildTip(c)); });
        p.addEventListener("pointerleave", () => { p.style.filter = ""; hideTip(); });
        p.addEventListener("click", () => onSelect(code));
      }

      // Collision-free manual coordinates inside 300x210 Europe inset
      const EU_TAGS = {
        GBR: [48, 66], FRA: [74, 128], DEU: [122, 86], ITA: [130, 162], EUN: [188, 92], TUR: [242, 168]
      };
      for (const [code, [tx, ty]] of Object.entries(EU_TAGS)) {
        const c = byCode[code];
        if (!c) continue;
        const val = metricCfg.get(c);
        const g = el("g", { style: "cursor:pointer" }, layer);
        const txtStr = `${code} ${metricCfg.shortFmt(val)}`;
        const pw = Math.max(48, txtStr.length * 5.8 + 10);
        el("rect", {
          x: tx - pw / 2, y: ty - 9, width: pw, height: 17, rx: 3.5,
          fill: surface, "fill-opacity": 0.94, stroke: code === "TUR" ? "#c8102e" : borderStrong, "stroke-width": code === "TUR" ? 1.2 : 0.9
        }, g);
        const t = el("text", {
          x: tx, y: ty + 3, "text-anchor": "middle", fill: ink,
          "font-size": 9, "font-weight": 700, "font-variant-numeric": "tabular-nums"
        }, g);
        t.textContent = txtStr;
        g.addEventListener("pointermove", (e) => showTip(e, buildTip(c)));
        g.addEventListener("pointerleave", hideTip);
        g.addEventListener("click", () => onSelect(code));
      }
    }

    return svg;
  }

  /* ---------- 2. 10x10 COFOG WAFFLE CHART ---------- */
  function renderWaffle(gridEl, legendEl, waffleObj, categories, expGdp, gdpUsdB, lang, fxOpts = null) {
    gridEl.innerHTML = "";
    legendEl.innerHTML = "";
    const cells = [];
    categories.forEach((cat) => {
      const count = waffleObj[cat.key] || 0;
      for (let i = 0; i < count; i++) cells.push(cat);
    });
    const fxRate = fxOpts && fxOpts.rate ? fxOpts.rate : 1;
    const fxCode = fxOpts && fxOpts.code ? fxOpts.code : "USD";
    const fmtAmt = (valB) => {
      const v = valB * fxRate;
      const uTr = lang === "tr" ? "tr" : "T";
      const uMr = lang === "tr" ? "mr" : "B";
      if (v >= 1000) return `~${fmt(v / 1000, v >= 10000 ? 1 : 2, lang)} ${uTr} ${fxCode}`;
      return `~${fmt(v, v < 10 ? 1 : 0, lang)} ${uMr} ${fxCode}`;
    };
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
        showTip(e, `<strong>${lbl}</strong><br>${lang === "tr" ? "Harcama payı" : "Spending share"}: <b>${lang === "tr" ? "%" + pct : pct + "%"}</b><br>${fmtAmt(usdB)}`);
      });
      d.addEventListener("pointerleave", hideTip);
      gridEl.appendChild(d);
      cellNodes.push(d);
    });
    const highlight = (key) => cellNodes.forEach((n) => n.classList.toggle("dim", Boolean(key) && n.dataset.cat !== key));
    const maxPct = Math.max(1, ...categories.map((cat) => waffleObj[cat.key] || 0));
    categories.forEach((cat) => {
      const pct = waffleObj[cat.key] || 0;
      const usdB = (totalExpUsd * pct) / 100;
      const barW = Math.round((pct / maxPct) * 100);
      const item = document.createElement("div");
      item.className = "wl-item";
      const lbl = lang === "tr" ? cat.label_tr : cat.label_en;
      item.innerHTML = `
        <div class="wl-left">
          <span class="wl-dot" style="background:${cat.color}"></span>
          <div>
            <span class="wl-name">${lbl}</span>
            <span class="wl-sub">${fmtAmt(usdB)} · ${lang === "tr" ? "GSYH %" : "% GDP "}${fmt((expGdp * pct) / 100, 1, lang)}</span>
          </div>
        </div>
        <div class="wl-right">
          <span class="wl-bar-track"><span class="wl-bar-fill" style="width:${barW}%;background:${cat.color}"></span></span>
          <span class="wl-pct">${lang === "tr" ? "%" + pct : pct + "%"}</span>
        </div>
      `;
      item.addEventListener("mouseenter", () => highlight(cat.key));
      item.addEventListener("mouseleave", () => highlight(null));
      legendEl.appendChild(item);
    });
  }

  /* ---------- 3. BAR CHART (SOLID ACTUALS + HATCHED FORECAST + OPTIONAL BUDGET TARGET DOTS) ---------- */
  function renderBarChart(container, cfg) {
    const {
      labels, values, targetDots = null, unit = "%", color = "#c8102e", negColor = "#c8102e", posColor = "#0b5d63",
      diverging = false, forecastFromIdx = 99, dec = 1, lang = "tr", height = 275
    } = cfg;
    container.innerHTML = "";
    const W = 680, H = height;
    const allNums = [...values, ...(targetDots || [])].filter((v) => v !== null && v !== undefined && !Number.isNaN(v));
    let minV = Math.min(0, ...allNums);
    let maxV = Math.max(0, ...allNums);
    if (minV === maxV) maxV += 1;
    const span = maxV - minV;
    const extraPad = targetDots ? 0.25 : 0.18;
    minV = minV < 0 ? minV - span * extraPad : 0;
    maxV = maxV > 0 ? maxV + span * extraPad : 0;

    // Dynamic left margin from longest Y-axis tick
    const sampleTick = fmt(Math.max(Math.abs(minV), Math.abs(maxV)), Math.abs(maxV - minV) < 5 ? 1 : 0, lang);
    const pad = { top: 26, right: 20, bottom: 36, left: Math.max(48, sampleTick.length * 7.5 + 16) };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const defs = el("defs", {}, svg);
    const patId = "hatch_" + Math.random().toString(36).slice(2, 8);
    const pat = el("pattern", { id: patId, width: 7, height: 7, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, defs);
    el("rect", { width: 7, height: 7, fill: "rgba(255,255,255,0.16)" }, pat);
    el("line", { x1: 0, y1: 0, x2: 0, y2: 7, stroke: "rgba(255,255,255,0.58)", "stroke-width": 2.3 }, pat);

    const yOf = (v) => pad.top + ((maxV - v) / (maxV - minV)) * ch;
    const zeroY = yOf(0);
    const muted = cssVar("--muted", "#646c79");
    const ink = cssVar("--ink", "#14161a");
    const gridCol = cssVar("--border", "#e2dfd6");

    // Soft shaded forecast zone
    if (forecastFromIdx < labels.length) {
      const slot = cw / labels.length;
      const fx = pad.left + slot * forecastFromIdx;
      el("rect", { x: fx, y: pad.top, width: W - pad.right - fx, height: ch, fill: cssVar("--surface-2", "#f2f0e9"), opacity: 0.55 }, svg);
      el("line", { x1: fx, y1: pad.top, x2: fx, y2: H - pad.bottom, stroke: muted, "stroke-dasharray": "4,3", "stroke-width": 1 }, svg);
    }

    const ticks = 4;
    for (let i = 0; i <= ticks; i++) {
      const val = minV + ((maxV - minV) * i) / ticks;
      const y = yOf(val);
      el("line", { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridCol, "stroke-dasharray": Math.abs(val) < 0.001 ? "" : "3,3" }, svg);
      const t = el("text", { x: pad.left - 8, y: y + 4, "text-anchor": "end", fill: muted, "font-size": 10.5, "font-variant-numeric": "tabular-nums" }, svg);
      t.textContent = fmt(val, Math.abs(maxV - minV) < 5 ? 1 : 0, lang);
    }
    el("line", { x1: pad.left, y1: zeroY, x2: W - pad.right, y2: zeroY, stroke: muted, "stroke-width": 1.2 }, svg);

    const slot = cw / labels.length;
    const barW = Math.min(42, slot * 0.62);

    values.forEach((v, i) => {
      const cx = pad.left + slot * i + slot / 2;
      const isFc = i >= forecastFromIdx;
      const fillCol = diverging ? (v >= 0 ? posColor : negColor) : color;
      const yVal = yOf(v);
      const yTop = Math.min(zeroY, yVal);
      const bh = Math.max(2, Math.abs(yVal - zeroY));

      const g = el("g", { style: "cursor:pointer" }, svg);
      el("rect", { x: cx - barW / 2, y: yTop, width: barW, height: bh, rx: 3, fill: fillCol, opacity: isFc ? 0.84 : 0.95 }, g);
      if (isFc) el("rect", { x: cx - barW / 2, y: yTop, width: barW, height: bh, rx: 3, fill: `url(#${patId})` }, g);

      // Optional target diamond marker (drawn first, and value label positioned strictly clear of it!)
      let ty = null;
      if (targetDots && targetDots[i] !== null && targetDots[i] !== undefined) {
        ty = yOf(targetDots[i]);
        // Subtle crisp horizontal tick + diamond so target stands out cleanly
        el("line", { x1: cx - barW * 0.56, y1: ty, x2: cx + barW * 0.56, y2: ty, stroke: "#f59e0b", "stroke-width": 1.4, opacity: 0.9 }, g);
        el("polygon", {
          points: `${cx},${ty - 4.8} ${cx + 4.8},${ty} ${cx},${ty + 4.8} ${cx - 4.8},${ty}`,
          fill: "#f59e0b", stroke: "#111827", "stroke-width": 1.15
        }, g);
      }

      // Value label guaranteed collision-free against target diamond & clamped inside SVG
      let rawY = v >= 0 ? yTop - 7 : yTop + bh + 13;
      if (ty !== null && Math.abs(ty - rawY) < 15) {
        if (v < 0) {
          // Push label strictly below the diamond (or inside upper bar if no room below)
          const belowDiamond = Math.max(yTop + bh + 13, ty + 16);
          rawY = belowDiamond <= H - pad.bottom - 3 ? belowDiamond : Math.max(pad.top + 10, zeroY - 6);
        } else {
          const aboveDiamond = Math.min(yTop - 7, ty - 11);
          rawY = aboveDiamond >= pad.top + 9 ? aboveDiamond : zeroY + 13;
        }
      }
      const clampedY = Math.max(pad.top + 9, Math.min(H - pad.bottom - 3, rawY));
      const valTxt = el("text", {
        x: cx, y: clampedY, "text-anchor": "middle", fill: ink,
        "font-size": 10, "font-weight": 700, "font-variant-numeric": "tabular-nums"
      }, g);
      valTxt.textContent = fmt(v, dec, lang);

      const xTxt = el("text", {
        x: cx, y: H - 10, "text-anchor": "middle", fill: muted, "font-size": 10.5,
        "font-weight": isFc ? 700 : 500
      }, svg);
      const suffix = i === labels.length - 1 && isFc ? "B" : (isFc ? "T" : "");
      xTxt.textContent = `${labels[i]}${suffix}`;

      g.addEventListener("pointermove", (e) => {
        const tag = isFc
          ? (i === labels.length - 1 ? (lang === "tr" ? "Bütçe / Hedef" : "Budget / Target") : (lang === "tr" ? "2026 YTD / Tahmin" : "2026 YTD / Est."))
          : (lang === "tr" ? "Kesin Gerçekleşme" : "Actual Outturn");
        const tLine = targetDots && targetDots[i] !== null && targetDots[i] !== undefined
          ? `<br>${lang === "tr" ? "Başlangıç Bütçe Hedefi" : "Initial Budget Target"}: <b>${fmt(targetDots[i], dec, lang)} ${unit}</b>`
          : "";
        showTip(e, `<strong>${labels[i]} (${tag})</strong><br>${fmt(v, dec, lang)} ${unit}${tLine}`);
      });
      g.addEventListener("pointerleave", hideTip);
    });

    return svg;
  }

  /* ---------- 4. GROUPED BAR CHART (BUDGET vs ACTUAL / REVENUE vs EXPENDITURE) ---------- */
  function renderGroupedBarChart(container, cfg) {
    const {
      labels, series, unit = "%", dec = 1, lang = "tr", height = 275, forecastFromIdx = 99
    } = cfg;
    // series: [{ name, color, values }] (2 series side-by-side)
    container.innerHTML = "";
    const W = 680, H = height;
    const allVals = series.flatMap((s) => s.values).filter((v) => v !== null && !Number.isNaN(v));
    let minV = Math.min(0, ...allVals);
    let maxV = Math.max(0, ...allVals);
    const span = Math.max(1, maxV - minV);
    minV = minV < 0 ? minV - span * 0.14 : 0;
    maxV = maxV > 0 ? maxV + span * 0.14 : 0;

    const sampleTick = fmt(Math.max(Math.abs(minV), Math.abs(maxV)), 0, lang);
    const pad = { top: 20, right: 18, bottom: 34, left: Math.max(46, sampleTick.length * 7.5 + 14) };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const defs = el("defs", {}, svg);
    const patId = "ghatch_" + Math.random().toString(36).slice(2, 7);
    const pat = el("pattern", { id: patId, width: 6, height: 6, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, defs);
    el("line", { x1: 0, y1: 0, x2: 0, y2: 6, stroke: "rgba(255,255,255,0.52)", "stroke-width": 2 }, pat);

    const yOf = (v) => pad.top + ((maxV - v) / (maxV - minV)) * ch;
    const zeroY = yOf(0);
    const muted = cssVar("--muted", "#646c79");
    const gridCol = cssVar("--border", "#e2dfd6");

    if (forecastFromIdx < labels.length) {
      const slot = cw / labels.length;
      const fx = pad.left + slot * forecastFromIdx;
      el("rect", { x: fx, y: pad.top, width: W - pad.right - fx, height: ch, fill: cssVar("--surface-2", "#f2f0e9"), opacity: 0.55 }, svg);
    }

    for (let i = 0; i <= 4; i++) {
      const val = minV + ((maxV - minV) * i) / 4;
      const y = yOf(val);
      el("line", { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridCol, "stroke-dasharray": "3,3" }, svg);
      const t = el("text", { x: pad.left - 8, y: y + 4, "text-anchor": "end", fill: muted, "font-size": 10.5 }, svg);
      t.textContent = fmt(val, Math.abs(maxV - minV) < 6 ? 1 : 0, lang);
    }
    el("line", { x1: pad.left, y1: zeroY, x2: W - pad.right, y2: zeroY, stroke: muted, "stroke-width": 1.1 }, svg);

    const slot = cw / labels.length;
    const groupW = Math.min(46, slot * 0.72);
    const subW = (groupW - 3) / series.length;

    labels.forEach((lbl, i) => {
      const gx = pad.left + slot * i + (slot - groupW) / 2;
      const isFc = i >= forecastFromIdx;
      const g = el("g", { style: "cursor:pointer" }, svg);

      series.forEach((s, si) => {
        const v = s.values[i];
        const yVal = yOf(v);
        const yTop = Math.min(zeroY, yVal);
        const bh = Math.max(2, Math.abs(yVal - zeroY));
        const bx = gx + si * (subW + 3);
        el("rect", { x: bx, y: yTop, width: subW, height: bh, rx: 2.5, fill: s.color, opacity: isFc ? 0.82 : 0.94 }, g);
        if (isFc) el("rect", { x: bx, y: yTop, width: subW, height: bh, rx: 2.5, fill: `url(#${patId})` }, g);
      });

      const xTxt = el("text", {
        x: gx + groupW / 2, y: H - 10, "text-anchor": "middle", fill: muted, "font-size": 10.5,
        "font-weight": isFc ? 700 : 500
      }, svg);
      xTxt.textContent = isFc ? `${lbl}${i === labels.length - 1 ? "B" : "T"}` : String(lbl);

      g.addEventListener("pointermove", (e) => {
        const rows = series.map((s) => `<span style="color:${s.color}">●</span> ${s.name}: <b>${fmt(s.values[i], dec, lang)} ${unit}</b>`).join("<br>");
        const diff = series.length === 2 ? `<br>${lang === "tr" ? "Fark" : "Spread"}: <b>${signedFmt(series[0].values[i] - series[1].values[i], dec, lang)} ${unit}</b>` : "";
        showTip(e, `<strong>${lbl}</strong><br>${rows}${diff}`);
      });
      g.addEventListener("pointerleave", hideTip);
    });

    return svg;
  }

  /* ---------- 5. LINE CHART (ANTI-COLLISION END LABELS + FORECAST SHADING) ---------- */
  function renderLineChart(container, cfg) {
    const {
      labels, series, unit = "%", dec = 1, lang = "tr", height = 300, refLine = null, forecastFromIdx = 99
    } = cfg;
    container.innerHTML = "";
    const W = 720, H = height;
    const allVals = series.flatMap((s) => s.values).filter((v) => v !== null && !Number.isNaN(v));
    if (refLine !== null) allVals.push(refLine);
    let minV = Math.min(...allVals);
    let maxV = Math.max(...allVals);
    const span = Math.max(1, maxV - minV);
    minV -= span * 0.14;
    maxV += span * 0.14;

    const maxTickLen = fmt(Math.max(Math.abs(minV), Math.abs(maxV)), 1, lang).length;
    const maxEndLblLen = Math.max(...series.map((s) => (s.shortName || s.name).length), 6);
    const pad = {
      top: 22,
      right: Math.min(138, Math.max(76, maxEndLblLen * 6.4 + 26)),
      bottom: 36,
      left: Math.max(48, maxTickLen * 7.2 + 14)
    };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const xOf = (i) => pad.left + (labels.length === 1 ? cw / 2 : (i / (labels.length - 1)) * cw);
    const yOf = (v) => pad.top + ((maxV - v) / (maxV - minV)) * ch;

    const muted = cssVar("--muted", "#646c79");
    const gridCol = cssVar("--border", "#e2dfd6");

    if (forecastFromIdx < labels.length) {
      const fx = xOf(forecastFromIdx) - (cw / Math.max(1, labels.length - 1)) * 0.35;
      el("rect", { x: fx, y: pad.top, width: W - pad.right - fx, height: ch, fill: cssVar("--surface-2", "#f2f0e9"), opacity: 0.55 }, svg);
      el("line", { x1: fx, y1: pad.top, x2: fx, y2: H - pad.bottom, stroke: muted, "stroke-dasharray": "4,3", "stroke-width": 1 }, svg);
    }

    for (let i = 0; i <= 4; i++) {
      const val = minV + ((maxV - minV) * i) / 4;
      const y = yOf(val);
      el("line", { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridCol, "stroke-dasharray": "3,3" }, svg);
      const t = el("text", { x: pad.left - 8, y: y + 4, "text-anchor": "end", fill: muted, "font-size": 10.5 }, svg);
      t.textContent = fmt(val, Math.abs(maxV - minV) < 6 ? 1 : 0, lang);
    }

    if (refLine !== null) {
      const ry = yOf(refLine);
      el("line", { x1: pad.left, y1: ry, x2: W - pad.right, y2: ry, stroke: muted, "stroke-width": 1.3, "stroke-dasharray": "5,4" }, svg);
    }

    labels.forEach((lbl, i) => {
      const isFc = i >= forecastFromIdx;
      const t = el("text", { x: xOf(i), y: H - 10, "text-anchor": "middle", fill: muted, "font-size": 10.5, "font-weight": isFc ? 700 : 500 }, svg);
      t.textContent = isFc ? `${lbl}${i === labels.length - 1 ? "B" : "T"}` : String(lbl);
    });

    // Draw lines + collect right-end labels for collision avoidance
    const endLabels = [];
    series.forEach((s) => {
      const pts = s.values.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");
      el("polyline", {
        points: pts, fill: "none", stroke: s.color,
        "stroke-width": s.dashed ? 2.1 : 2.7,
        "stroke-dasharray": s.dashed ? "6,4" : "",
        "stroke-linejoin": "round", "stroke-linecap": "round"
      }, svg);
      s.values.forEach((v, i) => {
        el("circle", { cx: xOf(i), cy: yOf(v), r: 3.4, fill: s.color, stroke: cssVar("--surface", "#fff"), "stroke-width": 1.2 }, svg);
      });
      const lastV = s.values[s.values.length - 1];
      endLabels.push({
        y: yOf(lastV),
        rawY: yOf(lastV),
        color: s.color,
        text: `${s.shortName || s.name} ${fmt(lastV, dec, lang)}`
      });
    });

    // Resolve vertical overlaps on right-end direct labels
    endLabels.sort((a, b) => a.y - b.y);
    const minGap = 14;
    for (let pass = 0; pass < 12; pass++) {
      for (let i = 1; i < endLabels.length; i++) {
        const diff = endLabels[i].y - endLabels[i - 1].y;
        if (diff < minGap) {
          const shift = (minGap - diff) / 2;
          endLabels[i - 1].y -= shift;
          endLabels[i].y += shift;
        }
      }
      for (const elbl of endLabels) {
        elbl.y = Math.max(pad.top + 8, Math.min(H - pad.bottom - 4, elbl.y));
      }
    }
    const endX = xOf(labels.length - 1);
    endLabels.forEach((lb) => {
      if (Math.abs(lb.y - lb.rawY) > 4) {
        el("line", { x1: endX + 4, y1: lb.rawY, x2: endX + 10, y2: lb.y, stroke: lb.color, "stroke-width": 0.9, opacity: 0.6 }, svg);
      }
      const txt = el("text", {
        x: endX + 12, y: lb.y + 3.5, fill: lb.color,
        "font-size": 10, "font-weight": 700, "font-variant-numeric": "tabular-nums"
      }, svg);
      txt.textContent = lb.text;
    });

    // Interactive hover guide
    const guide = el("line", { x1: 0, y1: pad.top, x2: 0, y2: H - pad.bottom, stroke: muted, "stroke-dasharray": "2,2", opacity: 0 }, svg);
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
      hit.addEventListener("pointerleave", () => { guide.setAttribute("opacity", 0); hideTip(); });
    });

    return svg;
  }

  /* ---------- 6. HORIZONTAL RANKING / DIVERGING BARS (DYNAMIC ANTI-OVERHANG MARGINS) ---------- */
  function renderHorizontalBars(container, items, cfg) {
    const {
      unit = "%", dec = 1, lang = "tr", diverging = false,
      color = "#c8102e", posColor = "#0b5d63", negColor = "#c8102e",
      signed = false, highlightCode = "TUR", onSelect = null
    } = cfg;
    container.innerHTML = "";

    const rowH = 27;
    const W = 680;
    const H = Math.max(180, items.length * rowH + 34);
    const maxLblLen = Math.max(...items.map((x) => x.label.length), 10);
    const leftPad = Math.min(186, Math.max(134, Math.round(maxLblLen * 6.9 + 18)));
    const negValPad = diverging ? 54 : 0;
    const barStartX = leftPad + negValPad;
    const rightPad = 68;
    const topPad = 14;
    const cw = W - barStartX - rightPad;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const vals = items.map((x) => x.value);
    const minV = diverging ? Math.min(0, ...vals) : 0;
    const maxV = diverging ? Math.max(0, ...vals) : Math.max(1, ...vals);
    const span = Math.max(0.01, maxV - minV);
    const xOf = (v) => barStartX + ((v - minV) / span) * cw;
    const zeroX = xOf(0);

    const muted = cssVar("--muted", "#646c79");
    const ink = cssVar("--ink", "#14161a");
    const gridCol = cssVar("--border", "#e2dfd6");

    el("line", { x1: zeroX, y1: topPad - 4, x2: zeroX, y2: H - 14, stroke: muted, "stroke-width": 1.1 }, svg);

    items.forEach((it, idx) => {
      const y = topPad + idx * rowH;
      const isHi = highlightCode && it.code === highlightCode;
      const g = el("g", { style: onSelect ? "cursor:pointer" : "" }, svg);

      if (isHi) {
        el("rect", { x: 4, y: y - 2, width: W - 8, height: rowH - 2, rx: 4, fill: cssVar("--red-soft", "rgba(200,16,46,0.08)") }, g);
      }
      el("line", { x1: leftPad, y1: y + rowH - 2, x2: W - 12, y2: y + rowH - 2, stroke: gridCol, opacity: 0.45 }, g);

      const lbl = el("text", {
        x: leftPad - 10, y: y + 15.5, "text-anchor": "end",
        fill: isHi ? cssVar("--red", "#c8102e") : ink,
        "font-size": 11.2, "font-weight": isHi ? 700 : 600
      }, g);
      lbl.textContent = it.label;

      const xVal = xOf(it.value);
      const bx = Math.min(zeroX, xVal);
      const bw = Math.max(2, Math.abs(xVal - zeroX));
      const fill = it.color || (diverging ? (it.value >= 0 ? posColor : negColor) : color);

      el("rect", { x: bx, y: y + 4, width: bw, height: 15, rx: 3, fill, opacity: isHi ? 1 : 0.88 }, g);

      const valStr = it.valLabel || ((signed ? signedFmt(it.value, dec, lang) : fmt(it.value, dec, lang)) + (unit ? ` ${unit}` : ""));
      const isPos = it.value >= 0;
      const rawTx = isPos ? bx + bw + 6 : bx - 6;
      const anchor = isPos ? "start" : "end";
      // With dedicated negValPad & rightPad, labels always sit cleanly outside the bar
      const safeX = isPos ? Math.min(W - 6, rawTx) : Math.max(leftPad + 2, rawTx);

      const vt = el("text", {
        x: safeX, y: y + 15.5, "text-anchor": anchor, fill: ink,
        "font-size": 10.5, "font-weight": 700, "font-variant-numeric": "tabular-nums"
      }, g);
      vt.textContent = valStr;

      g.addEventListener("pointermove", (e) => {
        const extra = it.sub ? `<br><span style="opacity:.82">${it.sub}</span>` : "";
        showTip(e, `<strong>${it.label}</strong><br><b>${valStr}</b>${extra}`);
      });
      g.addEventListener("pointerleave", hideTip);
      if (onSelect && it.code) g.addEventListener("click", () => onSelect(it.code));
    });

    return svg;
  }

  /* ---------- 7. COLLISION-FREE 4-QUADRANT CYCLE CLOCK ---------- */
  function renderCycleClock(container, countries, lang, onSelect) {
    container.innerHTML = "";
    const W = 840, H = 460;
    const pad = { top: 34, right: 32, bottom: 48, left: 60 };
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
    const muted = cssVar("--muted", "#646c79");
    const ink = cssVar("--ink", "#14161a");
    const surface = cssVar("--surface", "#ffffff");
    const borderStrong = cssVar("--border-strong", "#ccc8bc");

    const quads = [
      { x: cx0, y: pad.top, w: W - pad.right - cx0, h: cy0 - pad.top, fill: isDark ? "rgba(52,211,153,0.08)" : "rgba(15,118,110,0.06)", title: lang === "tr" ? "GENİŞLEME (Trend Üstü & Hızlanan)" : "EXPANSION (Above Trend & Rising)", col: "#0f766e", tx: W - pad.right - 12, ty: pad.top + 19, anchor: "end" },
      { x: pad.left, y: pad.top, w: cx0 - pad.left, h: cy0 - pad.top, fill: isDark ? "rgba(96,165,250,0.08)" : "rgba(29,78,216,0.05)", title: lang === "tr" ? "TOPARLANMA (Trend Altı & Yükselen)" : "RECOVERY (Below Trend & Rising)", col: "#1d4ed8", tx: pad.left + 12, ty: pad.top + 19, anchor: "start" },
      { x: pad.left, y: cy0, w: cx0 - pad.left, h: H - pad.bottom - cy0, fill: isDark ? "rgba(220,38,62,0.10)" : "rgba(200,16,46,0.06)", title: lang === "tr" ? "DARALMA / SOĞUMA (Trend Altı & Düşen)" : "CONTRACTION (Below Trend & Falling)", col: "#c8102e", tx: pad.left + 12, ty: H - pad.bottom - 10, anchor: "start" },
      { x: cx0, y: cy0, w: W - pad.right - cx0, h: H - pad.bottom - cy0, fill: isDark ? "rgba(251,191,36,0.08)" : "rgba(180,83,9,0.06)", title: lang === "tr" ? "YAVAŞLAMA (Trend Üstü & Düşen)" : "SLOWDOWN (Above Trend & Falling)", col: "#b45309", tx: W - pad.right - 12, ty: H - pad.bottom - 10, anchor: "end" }
    ];
    quads.forEach((q) => {
      el("rect", { x: q.x, y: q.y, width: q.w, height: q.h, fill: q.fill }, svg);
      const t = el("text", { x: q.tx, y: q.ty, "text-anchor": q.anchor, fill: q.col, "font-size": 10.5, "font-weight": 700, opacity: 0.9 }, svg);
      t.textContent = q.title;
    });

    el("rect", { x: pad.left, y: pad.top, width: cw, height: ch, fill: "none", stroke: borderStrong }, svg);
    el("line", { x1: cx0, y1: pad.top, x2: cx0, y2: H - pad.bottom, stroke: muted, "stroke-width": 1.3, "stroke-dasharray": "5,4" }, svg);
    el("line", { x1: pad.left, y1: cy0, x2: W - pad.right, y2: cy0, stroke: muted, "stroke-width": 1.3, "stroke-dasharray": "5,4" }, svg);

    // Axis ticks & titles
    [98.5, 99.0, 99.5, 100.0, 100.5, 101.0, 101.5, 102.0].forEach((xv) => {
      const x = xOf(xv);
      const t = el("text", { x, y: H - pad.bottom + 16, "text-anchor": "middle", fill: muted, "font-size": 10 }, svg);
      t.textContent = fmt(xv, 1, lang);
    });
    [-0.6, -0.3, 0, 0.3, 0.6].forEach((yv) => {
      const y = yOf(yv);
      const t = el("text", { x: pad.left - 8, y: y + 3.5, "text-anchor": "end", fill: muted, "font-size": 10 }, svg);
      t.textContent = signedFmt(yv, 1, lang);
    });
    const xl = el("text", { x: pad.left + cw / 2, y: H - 8, "text-anchor": "middle", fill: ink, "font-size": 11, "font-weight": 700 }, svg);
    xl.textContent = lang === "tr" ? "OECD Bileşik Öncü Gösterge (CLI) Seviyesi · 100 = Uzun Dönem Trend" : "OECD Composite Leading Indicator (CLI) Level · 100 = Long-Run Trend";
    const yl = el("text", { x: 16, y: pad.top + ch / 2, "text-anchor": "middle", fill: ink, "font-size": 11, "font-weight": 700, transform: `rotate(-90 16 ${pad.top + ch / 2})` }, svg);
    yl.textContent = lang === "tr" ? "3 Aylık CLI İvmesi (Momentum)" : "3-Month CLI Momentum";

    // Draw bubbles first, then collision-resolved callout pills
    const pts = countries.map((c) => {
      const bx = xOf(c.latest.cli);
      const by = yOf(c.latest.cli_mom);
      const r = Math.max(6, Math.min(20, 4.5 + Math.sqrt(c.latest.gdp_usd_b / 130)));
      const col = c.latest.cli >= 100 ? (c.latest.cli_mom >= 0 ? "#0f766e" : "#b45309") : (c.latest.cli_mom >= 0 ? "#1d4ed8" : "#c8102e");
      return { c, bx, by, r, col };
    }).sort((a, b) => b.r - a.r);

    pts.forEach(({ c, bx, by, r, col }) => {
      const circ = el("circle", { cx: bx, cy: by, r, fill: col, "fill-opacity": 0.72, stroke: surface, "stroke-width": 1.6, style: "cursor:pointer" }, svg);
      circ.addEventListener("pointermove", (e) => {
        showTip(e, `<strong>${c.name[lang]} (${c.code})</strong><br>CLI: <b>${fmt(c.latest.cli, 1, lang)}</b> (${lang === "tr" ? "İvme" : "Mom"}: ${signedFmt(c.latest.cli_mom, 1, lang)})<br>PMI: <b>${fmt(c.latest.pmi, 1, lang)}</b> · ${lang === "tr" ? "Büyüme" : "Growth"}: %${fmt(c.latest.gdp_growth, 1, lang)}`);
      });
      circ.addEventListener("pointerleave", hideTip);
      circ.addEventListener("click", () => onSelect(c.code));
    });

    const labelNodes = pts.map(({ c, bx, by, r, col }) => ({
      c, bx, by, r, col,
      x: bx, y: by - r - 10,
      ax: bx, ay: by - r - 10,
      w: 36, h: 16
    }));
    resolveLabelCollisions(labelNodes, { minX: pad.left + 6, maxX: W - pad.right - 6, minY: pad.top + 24, maxY: H - pad.bottom - 22 }, 45);

    labelNodes.forEach((n) => {
      const dist = Math.hypot(n.x - n.bx, n.y - n.by);
      if (dist > n.r + 7) {
        el("line", { x1: n.bx, y1: n.by, x2: n.x, y2: n.y, stroke: n.col, "stroke-width": 0.9, opacity: 0.65 }, svg);
      }
      const g = el("g", { style: "cursor:pointer" }, svg);
      el("rect", {
        x: n.x - n.w / 2, y: n.y - n.h / 2, width: n.w, height: n.h, rx: 3.5,
        fill: surface, "fill-opacity": 0.93, stroke: n.c.code === "TUR" ? "#c8102e" : n.col, "stroke-width": n.c.code === "TUR" ? 1.4 : 0.9
      }, g);
      const t = el("text", { x: n.x, y: n.y + 3.4, "text-anchor": "middle", fill: ink, "font-size": 9.5, "font-weight": 700 }, g);
      t.textContent = n.c.code;
      g.addEventListener("pointermove", (e) => {
        showTip(e, `<strong>${n.c.name[lang]} (${n.c.code})</strong><br>CLI: <b>${fmt(n.c.latest.cli, 1, lang)}</b> · ${lang === "tr" ? "İvme" : "Mom"}: ${signedFmt(n.c.latest.cli_mom, 1, lang)}<br>PMI: <b>${fmt(n.c.latest.pmi, 1, lang)}</b>`);
      });
      g.addEventListener("pointerleave", hideTip);
      g.addEventListener("click", () => onSelect(n.c.code));
    });

    return svg;
  }

  /* ---------- 8. DEBT SUSTAINABILITY SCATTER MATRIX (r_eff - g vs PRIMARY BALANCE) ---------- */
  function renderDebtMatrix(container, countries, lang, onSelect) {
    container.innerHTML = "";
    const W = 820, H = 410;
    const pad = { top: 32, right: 30, bottom: 48, left: 60 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const minX = -15.5, maxX = 5.5;   // r_eff - g_nom (stock cost driving pb*)
    const minY = -7.5, maxY = 3.0;    // primary balance % GDP
    const xOf = (v) => pad.left + ((Math.min(maxX, Math.max(minX, v)) - minX) / (maxX - minX)) * cw;
    const yOf = (v) => pad.top + ((maxY - Math.min(maxY, Math.max(minY, v))) / (maxY - minY)) * ch;

    const x0 = xOf(0), y0 = yOf(0);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const muted = cssVar("--muted", "#646c79");
    const ink = cssVar("--ink", "#14161a");
    const surface = cssVar("--surface", "#ffffff");
    const borderStrong = cssVar("--border-strong", "#ccc8bc");

    // 4 sustainability zones
    el("rect", { x: pad.left, y: pad.top, width: x0 - pad.left, height: y0 - pad.top, fill: isDark ? "rgba(52,211,153,0.10)" : "rgba(15,118,110,0.07)" }, svg);
    el("rect", { x: x0, y: y0, width: W - pad.right - x0, height: H - pad.bottom - y0, fill: isDark ? "rgba(239,68,86,0.11)" : "rgba(200,16,46,0.07)" }, svg);
    el("rect", { x: pad.left, y: pad.top, width: cw, height: ch, fill: "none", stroke: borderStrong }, svg);
    el("line", { x1: x0, y1: pad.top, x2: x0, y2: H - pad.bottom, stroke: muted, "stroke-dasharray": "5,4", "stroke-width": 1.2 }, svg);
    el("line", { x1: pad.left, y1: y0, x2: W - pad.right, y2: y0, stroke: muted, "stroke-dasharray": "5,4", "stroke-width": 1.2 }, svg);

    const z1 = el("text", { x: pad.left + 10, y: pad.top + 17, fill: isDark ? "#34d399" : "#0f766e", "font-size": 10, "font-weight": 700 }, svg);
    z1.textContent = lang === "tr" ? "GÜVENLİ ALAN (r_eff < g & Faiz Dışı Fazla)" : "FAVORABLE (r_eff < g & Primary Surplus)";
    const z2 = el("text", { x: W - pad.right - 10, y: H - pad.bottom - 10, "text-anchor": "end", fill: isDark ? "#f87171" : "#c8102e", "font-size": 10, "font-weight": 700 }, svg);
    z2.textContent = lang === "tr" ? "BORÇ KARTOPU BÖLGESİ (r_eff > g & Faiz Dışı Açık)" : "DEBT SNOWBALL ZONE (r_eff > g & Primary Deficit)";

    [-15, -12, -9, -6, -3, 0, 2.5, 5].forEach((xv) => {
      const t = el("text", { x: xOf(xv), y: H - pad.bottom + 15, "text-anchor": "middle", fill: muted, "font-size": 10 }, svg);
      t.textContent = signedFmt(xv, 1, lang);
    });
    [-6, -4, -2, 0, 2].forEach((yv) => {
      const t = el("text", { x: pad.left - 8, y: yOf(yv) + 3.5, "text-anchor": "end", fill: muted, "font-size": 10 }, svg);
      t.textContent = signedFmt(yv, 0, lang) + "%";
    });
    const xl = el("text", { x: pad.left + cw / 2, y: H - 7, "text-anchor": "middle", fill: ink, "font-size": 10.6, "font-weight": 700 }, svg);
    xl.textContent = lang === "tr" ? "Efektif Borç Maliyeti − Nominal Büyüme (r_eff − g_nom, puan · pb* ile birebir uyumlu)" : "Effective Debt Interest − Nominal GDP Growth (r_eff − g_nom, pp · exact pb* driver)";
    const yl = el("text", { x: 16, y: pad.top + ch / 2, "text-anchor": "middle", fill: ink, "font-size": 10.8, "font-weight": 700, transform: `rotate(-90 16 ${pad.top + ch / 2})` }, svg);
    yl.textContent = lang === "tr" ? "Faiz Dışı Denge (% GSYH)" : "Primary Balance (% GDP)";

    const pts = countries.map((c) => {
      const gNom = c.latest.g_nom !== undefined ? c.latest.g_nom : +(((1 + c.latest.gdp_growth / 100) * (1 + c.latest.cpi / 100) - 1) * 100).toFixed(1);
      const rgEff = c.latest.r_eff_minus_g !== undefined ? c.latest.r_eff_minus_g : +(c.latest.r_eff - gNom).toFixed(1);
      const rg10y = c.latest.r_10y_minus_g !== undefined ? c.latest.r_10y_minus_g : +(c.latest.y10 - gNom).toFixed(1);
      const clampedLeft = rgEff < minX;
      const clampedRight = rgEff > maxX;
      const bx = clampedLeft ? pad.left + 16 : clampedRight ? W - pad.right - 16 : xOf(rgEff);
      const by = yOf(c.latest.primary_bal);
      const r = Math.max(6, Math.min(18, 4.5 + Math.sqrt(c.latest.debt_gdp / 1.2)));
      const col = rgEff > 0 && c.latest.primary_bal < 0 ? "#c8102e" : (rgEff <= 0 && c.latest.primary_bal >= 0 ? "#0f766e" : "#d97706");
      return { c, rgEff, rg10y, gNom, bx, by, r, col, clamped: clampedLeft || clampedRight, clampedLeft, clampedRight };
    }).sort((a, b) => b.r - a.r);

    pts.forEach(({ c, rgEff, rg10y, gNom, bx, by, r, col, clamped }) => {
      const circ = el("circle", { cx: bx, cy: by, r, fill: col, "fill-opacity": 0.72, stroke: clamped ? "#f59e0b" : surface, "stroke-width": clamped ? 2.1 : 1.5, style: "cursor:pointer" }, svg);
      circ.addEventListener("pointermove", (e) => {
        showTip(e,
          `<strong>${c.name[lang]} (${c.code})</strong><br>` +
          `r_eff − g (${lang === "tr" ? "stok maliyeti" : "stock cost"}): <b>${signedFmt(rgEff, 1, lang)} p</b> (r_eff %${fmt(c.latest.r_eff, 1, lang)} vs g %${fmt(gNom, 1, lang)})<br>` +           `${typeof c.latest.r_eff_gross === "number" && Math.abs(c.latest.r_eff_gross - c.latest.r_eff) >= 0.4 ? `${lang === "tr" ? "Brüt" : "Gross"} r_eff: <b>%${fmt(c.latest.r_eff_gross, 1, lang)}</b> (${lang === "tr" ? "Net" : "Net"}: %${fmt(c.latest.r_eff, 1, lang)})<br>` : ""}` +
          `r_10Y − g (${lang === "tr" ? "marjinal piyasa" : "marginal 10Y"}): <b>${signedFmt(rg10y, 1, lang)} p</b> (10Y %${fmt(c.latest.y10, 2, lang)})<br>` +
          `${lang === "tr" ? "Faiz dışı / pb*" : "Primary / pb*"}: <b>${signedFmt(c.latest.primary_bal, 1, lang)}%</b> / <b>${signedFmt(c.latest.pb_star, 1, lang)}%</b>`
        );
      });
      circ.addEventListener("pointerleave", hideTip);
      circ.addEventListener("click", () => onSelect(c.code));
    });

    const nodes = pts.map((p, idx) => {
      const angle = ((idx * 137.5) % 360) * (Math.PI / 180);
      const sx = p.bx + Math.cos(angle) * (p.r + 12) * 0.7;
      const sy = p.by - p.r - 12;
      return { ...p, x: sx, y: sy, ax: p.bx, ay: sy, w: p.clamped ? 44 : 38, h: 18 };
    });
    resolveLabelCollisions(nodes, { minX: pad.left + 8, maxX: W - pad.right - 8, minY: pad.top + 26, maxY: H - pad.bottom - 24 }, 65);
    nodes.forEach((n) => {
      if (Math.hypot(n.x - n.bx, n.y - n.by) > n.r + 7) {
        el("line", { x1: n.bx, y1: n.by, x2: n.x, y2: n.y, stroke: n.col, "stroke-width": 0.85, opacity: 0.65 }, svg);
      }
      const g = el("g", { style: "cursor:pointer" }, svg);
      el("rect", {
        x: n.x - n.w / 2, y: n.y - n.h / 2, width: n.w, height: n.h, rx: 3.5,
        fill: surface, "fill-opacity": 0.93, stroke: n.c.code === "TUR" ? "#c8102e" : n.col, "stroke-width": n.c.code === "TUR" ? 1.4 : 0.9
      }, g);
      const t = el("text", { x: n.x, y: n.y + 3.4, "text-anchor": "middle", fill: ink, "font-size": 9.3, "font-weight": 700 }, g);
      t.textContent = n.clampedLeft ? `←${n.c.code}` : n.clampedRight ? `${n.c.code}→` : n.c.code;
      g.addEventListener("pointermove", (e) => {
        showTip(e, `<strong>${n.c.name[lang]} (${n.c.code})</strong><br>r_eff − g: <b>${signedFmt(n.rgEff, 1, lang)} p</b> · r_10Y − g: <b>${signedFmt(n.rg10y, 1, lang)} p</b><br>${typeof n.c.latest.r_eff_gross === "number" && Math.abs(n.c.latest.r_eff_gross - n.c.latest.r_eff) >= 0.4 ? `${lang === "tr" ? "Brüt" : "Gross"} r_eff: <b>%${fmt(n.c.latest.r_eff_gross, 1, lang)}</b> (Net: %${fmt(n.c.latest.r_eff, 1, lang)})<br>` : ""}pb: <b>${signedFmt(n.c.latest.primary_bal, 1, lang)}%</b> · pb*: <b>${signedFmt(n.c.latest.pb_star, 1, lang)}%</b>`);
      });
      g.addEventListener("pointerleave", hideTip);
      g.addEventListener("click", () => onSelect(n.c.code));
    });

    return svg;
  }

  /* ---------- 8B. 3-LAYER STACKED HORIZONTAL TOTAL ECONOMY DEBT (2024-Q4 SAME-PERIOD) ---------- */
  function renderStackedTotalDebt(container, countries, lang, onSelect) {
    container.innerHTML = "";
    const sorted = [...countries].sort((a, b) => b.pm.total_econ_debt_gdp - a.pm.total_econ_debt_gdp);
    const rowH = 27;
    const W = 740;
    const H = sorted.length * rowH + 38;
    const maxLblLen = Math.max(...sorted.map((c) => (`${c.code} · ${c.name[lang]}`).length), 12);
    const leftPad = Math.min(182, Math.max(138, Math.round(maxLblLen * 6.8 + 16)));
    const rightPad = 68;
    const topPad = 14;
    const cw = W - leftPad - rightPad;
    const maxTot = Math.max(380, ...sorted.map((c) => c.pm.total_econ_debt_gdp));
    const scaleX = (v) => (v / maxTot) * cw;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const muted = cssVar("--muted", "#646c79");
    const ink = cssVar("--ink", "#14161a");
    const gridCol = cssVar("--border", "#e2dfd6");

    // Vertical reference gridlines (100%, 200%, 300%)
    [100, 200, 300].forEach((tick) => {
      if (tick > maxTot) return;
      const gx = leftPad + scaleX(tick);
      el("line", { x1: gx, y1: topPad - 4, x2: gx, y2: H - 20, stroke: gridCol, "stroke-dasharray": "3,3" }, svg);
      const gt = el("text", { x: gx, y: H - 6, "text-anchor": "middle", fill: muted, "font-size": 9.8 }, svg);
      gt.textContent = `%${tick}`;
    });

    const COL_PUB = "#c8102e";
    const COL_HH = "#1d4ed8";
    const COL_CORP = "#d97706";

    sorted.forEach((c, idx) => {
      const y = topPad + idx * rowH;
      const isHi = c.code === "TUR";
      const pub = c.pm.pub_debt_2024 !== undefined ? c.pm.pub_debt_2024 : c.latest.debt_gdp;
      const hh = c.pm.hh_debt_gdp;
      const corp = c.pm.corp_debt_gdp;
      const tot = c.pm.total_econ_debt_gdp;

      const g = el("g", { style: onSelect ? "cursor:pointer" : "" }, svg);
      if (isHi) {
        el("rect", { x: 4, y: y - 2, width: W - 8, height: rowH - 2, rx: 4, fill: cssVar("--red-soft", "rgba(200,16,46,0.08)") }, g);
      }
      el("line", { x1: leftPad, y1: y + rowH - 2, x2: W - 12, y2: y + rowH - 2, stroke: gridCol, opacity: 0.42 }, g);

      const lbl = el("text", {
        x: leftPad - 10, y: y + 15.5, "text-anchor": "end",
        fill: isHi ? cssVar("--red", "#c8102e") : ink,
        "font-size": 11, "font-weight": isHi ? 700 : 600
      }, g);
      lbl.textContent = `${c.code} · ${c.name[lang]}`;

      let curX = leftPad;
      const segs = [
        { val: pub, col: COL_PUB },
        { val: hh, col: COL_HH },
        { val: corp, col: COL_CORP }
      ];
      segs.forEach((seg, si) => {
        const w = Math.max(1.5, scaleX(seg.val));
        el("rect", {
          x: curX, y: y + 4.5, width: w, height: 14.5,
          rx: si === 0 || si === 2 ? 2 : 0,
          fill: seg.col, opacity: isHi ? 1 : 0.9
        }, g);
        curX += w;
      });

      const vt = el("text", {
        x: Math.min(W - 6, curX + 6), y: y + 15.5, "text-anchor": "start",
        fill: ink, "font-size": 10.4, "font-weight": 700, "font-variant-numeric": "tabular-nums"
      }, g);
      vt.textContent = `%${fmt(tot, 1, lang)}`;

      g.addEventListener("pointermove", (e) => {
        showTip(e,
          `<strong>${c.name[lang]} (${c.code}) — 2024-Q4 ${lang === "tr" ? "Eş Dönem Toplam" : "Same-Period Total"}: %${fmt(tot, 1, lang)}</strong><br>` +
          `<span style="color:#f87171">●</span> ${lang === "tr" ? "Kamu Borcu (IMF 2024)" : "Public Debt (IMF 2024)"}: <b>%${fmt(pub, 1, lang)}</b> <span style="opacity:.75">(2026T: %${fmt(c.latest.debt_gdp, 1, lang)})</span><br>` +
          `<span style="color:#60a5fa">●</span> ${lang === "tr" ? "Hanehalkı (BIS 2024-Q4)" : "Household (BIS 2024-Q4)"}: <b>%${fmt(hh, 1, lang)}</b><br>` +
          `<span style="color:#fbbf24">●</span> ${lang === "tr" ? "Reel Sektör / Şirket (BIS 2024-Q4)" : "Non-Fin. Corp. (BIS 2024-Q4)"}: <b>%${fmt(corp, 1, lang)}</b>`
        );
      });
      g.addEventListener("pointerleave", hideTip);
      if (onSelect) g.addEventListener("click", () => onSelect(c.code));
    });

    return svg;
  }

  /* ---------- 8C. GENERIC COLLISION-FREE 4-QUADRANT SCATTER (FX CARRY & MACRO REGIME) ---------- */
  function renderScatter2D(container, items, cfg) {
    // items: [{ code, name, xVal, yVal, r, color, tipHtml, highlight }]
    const {
      minX, maxX, minY, maxY, pivotX, pivotY,
      xTicks, yTicks, xLabel, yLabel,
      xFmt = (v) => fmt(v, 0, cfg.lang),
      yFmt = (v) => signedFmt(v, 1, cfg.lang),
      quads = [], // [{ pos:'tl'|'tr'|'bl'|'br', title, fillLight, fillDark, textCol }]
      height = 420, lang = "tr", onSelect = null
    } = cfg;
    container.innerHTML = "";
    const W = 820, H = height;
    const pad = { top: 32, right: 28, bottom: 48, left: 60 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const clampX = (v) => Math.min(maxX, Math.max(minX, v));
    const clampY = (v) => Math.min(maxY, Math.max(minY, v));
    const xOf = (v) => pad.left + ((clampX(v) - minX) / (maxX - minX)) * cw;
    const yOf = (v) => pad.top + ((maxY - clampY(v)) / (maxY - minY)) * ch;

    const px = xOf(pivotX), py = yOf(pivotY);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const muted = cssVar("--muted", "#646c79");
    const ink = cssVar("--ink", "#14161a");
    const surface = cssVar("--surface", "#ffffff");
    const borderStrong = cssVar("--border-strong", "#ccc8bc");

    const qRects = {
      tl: { x: pad.left, y: pad.top, w: px - pad.left, h: py - pad.top, tx: pad.left + 10, ty: pad.top + 17, anchor: "start" },
      tr: { x: px, y: pad.top, w: W - pad.right - px, h: py - pad.top, tx: W - pad.right - 10, ty: pad.top + 17, anchor: "end" },
      bl: { x: pad.left, y: py, w: px - pad.left, h: H - pad.bottom - py, tx: pad.left + 10, ty: H - pad.bottom - 9, anchor: "start" },
      br: { x: px, y: py, w: W - pad.right - px, h: H - pad.bottom - py, tx: W - pad.right - 10, ty: H - pad.bottom - 9, anchor: "end" }
    };
    quads.forEach((q) => {
      const qr = qRects[q.pos];
      if (!qr) return;
      el("rect", { x: qr.x, y: qr.y, width: Math.max(0, qr.w), height: Math.max(0, qr.h), fill: isDark ? q.fillDark : q.fillLight }, svg);
      const t = el("text", { x: qr.tx, y: qr.ty, "text-anchor": qr.anchor, fill: isDark && q.textColDark ? q.textColDark : q.textCol, "font-size": 10.2, "font-weight": 700, opacity: isDark ? 0.96 : 0.92 }, svg);
      t.textContent = q.title;
    });

    el("rect", { x: pad.left, y: pad.top, width: cw, height: ch, fill: "none", stroke: borderStrong }, svg);
    el("line", { x1: px, y1: pad.top, x2: px, y2: H - pad.bottom, stroke: muted, "stroke-width": 1.25, "stroke-dasharray": "5,4" }, svg);
    el("line", { x1: pad.left, y1: py, x2: W - pad.right, y2: py, stroke: muted, "stroke-width": 1.25, "stroke-dasharray": "5,4" }, svg);

    xTicks.forEach((xv) => {
      const t = el("text", { x: xOf(xv), y: H - pad.bottom + 16, "text-anchor": "middle", fill: muted, "font-size": 10 }, svg);
      t.textContent = xFmt(xv);
    });
    yTicks.forEach((yv) => {
      const t = el("text", { x: pad.left - 8, y: yOf(yv) + 3.5, "text-anchor": "end", fill: muted, "font-size": 10 }, svg);
      t.textContent = yFmt(yv);
    });
    const xl = el("text", { x: pad.left + cw / 2, y: H - 7, "text-anchor": "middle", fill: ink, "font-size": 10.8, "font-weight": 700 }, svg);
    xl.textContent = xLabel;
    const yl = el("text", { x: 16, y: pad.top + ch / 2, "text-anchor": "middle", fill: ink, "font-size": 10.8, "font-weight": 700, transform: `rotate(-90 16 ${pad.top + ch / 2})` }, svg);
    yl.textContent = yLabel;

    const pts = items.map((it) => {
      const clampedYTop = it.yVal > maxY;
      const clampedYBot = it.yVal < minY;
      const clampedX = it.xVal > maxX || it.xVal < minX;
      const bx = xOf(it.xVal);
      // Inset pinned top/bottom outliers strictly clear of the quadrant corner titles!
      let by = yOf(it.yVal);
      if (clampedYTop) by = pad.top + 32;
      else if (clampedYBot) by = H - pad.bottom - 28;
      return { ...it, bx, by, r: it.r || 8.5, clamped: clampedX || clampedYTop || clampedYBot, clampedYTop, clampedYBot };
    }).sort((a, b) => b.r - a.r);

    pts.forEach((p) => {
      const circ = el("circle", {
        cx: p.bx, cy: p.by, r: p.r,
        fill: p.color, "fill-opacity": 0.74,
        stroke: p.clamped ? "#f59e0b" : surface,
        "stroke-width": p.clamped ? 2.1 : 1.5,
        style: onSelect ? "cursor:pointer" : ""
      }, svg);
      circ.addEventListener("pointermove", (e) => showTip(e, p.tipHtml));
      circ.addEventListener("pointerleave", hideTip);
      if (onSelect) circ.addEventListener("click", () => onSelect(p.code));
    });

    // Collision-resolved ISO pill labels with gentle radial seed offsets
    const nodes = pts.map((p, idx) => {
      const angle = ((idx * 137.5) % 360) * (Math.PI / 180);
      const dist = p.r + 13;
      const sx = p.bx + Math.cos(angle) * dist * 0.7;
      const sy = p.clampedYTop ? p.by + p.r + 13 : (p.clampedYBot ? p.by - p.r - 13 : p.by - dist);
      return { ...p, x: sx, y: sy, ax: p.bx, ay: sy, w: p.clamped ? 42 : 36, h: 17 };
    });
    resolveLabelCollisions(nodes, { minX: pad.left + 8, maxX: W - pad.right - 8, minY: pad.top + 26, maxY: H - pad.bottom - 24 }, 65);

    nodes.forEach((n) => {
      if (Math.hypot(n.x - n.bx, n.y - n.by) > n.r + 6) {
        el("line", { x1: n.bx, y1: n.by, x2: n.x, y2: n.y, stroke: n.color, "stroke-width": 0.85, opacity: 0.65 }, svg);
      }
      const g = el("g", { style: onSelect ? "cursor:pointer" : "" }, svg);
      el("rect", {
        x: n.x - n.w / 2, y: n.y - n.h / 2, width: n.w, height: n.h, rx: 3.5,
        fill: surface, "fill-opacity": 0.94,
        stroke: n.highlight ? "#c8102e" : n.color,
        "stroke-width": n.highlight ? 1.5 : 0.95
      }, g);
      const t = el("text", { x: n.x, y: n.y + 3.4, "text-anchor": "middle", fill: ink, "font-size": 9.3, "font-weight": 700 }, g);
      const arrow = n.yVal > maxY ? "↑" : n.yVal < minY ? "↓" : n.xVal > maxX ? "→" : n.xVal < minX ? "←" : "";
      t.textContent = n.clamped ? `${n.code}${arrow}` : n.code;
      g.addEventListener("pointermove", (e) => showTip(e, n.tipHtml));
      g.addEventListener("pointerleave", hideTip);
      if (onSelect) g.addEventListener("click", () => onSelect(n.code));
    });

    return svg;
  }

  /* ---------- 8D. 4-QUADRANT FISCAL-MONETARY POLICY TRAIL MATRIX (2025 -> 2026 ARROWS) ---------- */
  function renderTrailMatrix(container, items, cfg) {
    // items: [{ code, name, x25, y25, x26, y26, color, r, highlight, tipHtml }]
    const {
      minX = -2.6, maxX = 2.6, minY = -3.0, maxY = 3.0,
      xTicks = [-2.5, -1.5, -0.5, 0, 0.5, 1.5, 2.5],
      yTicks = [-3, -2, -1, 0, 1, 2, 3],
      xLabel, yLabel, quads = [], height = 435, lang = "tr", onSelect = null
    } = cfg;
    container.innerHTML = "";
    const W = 820, H = height;
    const pad = { top: 34, right: 30, bottom: 50, left: 60 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const defs = el("defs", {}, svg);
    const arrowId = "trailArr_" + Math.random().toString(36).slice(2, 7);
    const mkr = el("marker", { id: arrowId, viewBox: "0 0 8 8", refX: 6.5, refY: 4, markerWidth: 5.5, markerHeight: 5.5, orient: "auto-start-reverse" }, defs);
    el("path", { d: "M 0 1 L 7 4 L 0 7 z", fill: cssVar("--muted", "#646c79"), opacity: 0.72 }, mkr);

    const clampX = (v) => Math.min(maxX, Math.max(minX, v));
    const clampY = (v) => Math.min(maxY, Math.max(minY, v));
    const xOf = (v) => pad.left + ((clampX(v) - minX) / (maxX - minX)) * cw;
    const yOf = (v) => pad.top + ((maxY - clampY(v)) / (maxY - minY)) * ch;

    const px = xOf(0), py = yOf(0);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const muted = cssVar("--muted", "#646c79");
    const ink = cssVar("--ink", "#14161a");
    const surface = cssVar("--surface", "#ffffff");
    const borderStrong = cssVar("--border-strong", "#ccc8bc");

    const qRects = {
      tl: { x: pad.left, y: pad.top, w: px - pad.left, h: py - pad.top, tx: pad.left + 10, ty: pad.top + 17, anchor: "start" },
      tr: { x: px, y: pad.top, w: W - pad.right - px, h: py - pad.top, tx: W - pad.right - 10, ty: pad.top + 17, anchor: "end" },
      bl: { x: pad.left, y: py, w: px - pad.left, h: H - pad.bottom - py, tx: pad.left + 10, ty: H - pad.bottom - 9, anchor: "start" },
      br: { x: px, y: py, w: W - pad.right - px, h: H - pad.bottom - py, tx: W - pad.right - 10, ty: H - pad.bottom - 9, anchor: "end" }
    };
    quads.forEach((q) => {
      const qr = qRects[q.pos];
      if (!qr) return;
      el("rect", { x: qr.x, y: qr.y, width: Math.max(0, qr.w), height: Math.max(0, qr.h), fill: isDark ? q.fillDark : q.fillLight }, svg);
      const t = el("text", { x: qr.tx, y: qr.ty, "text-anchor": qr.anchor, fill: isDark && q.textColDark ? q.textColDark : q.textCol, "font-size": 10.1, "font-weight": 700, opacity: isDark ? 0.96 : 0.92 }, svg);
      t.textContent = q.title;
    });

    el("rect", { x: pad.left, y: pad.top, width: cw, height: ch, fill: "none", stroke: borderStrong }, svg);
    el("line", { x1: px, y1: pad.top, x2: px, y2: H - pad.bottom, stroke: muted, "stroke-width": 1.25, "stroke-dasharray": "5,4" }, svg);
    el("line", { x1: pad.left, y1: py, x2: W - pad.right, y2: py, stroke: muted, "stroke-width": 1.25, "stroke-dasharray": "5,4" }, svg);

    xTicks.forEach((xv) => {
      const t = el("text", { x: xOf(xv), y: H - pad.bottom + 16, "text-anchor": "middle", fill: muted, "font-size": 10 }, svg);
      t.textContent = signedFmt(xv, 1, lang) + "p";
    });
    yTicks.forEach((yv) => {
      const t = el("text", { x: pad.left - 8, y: yOf(yv) + 3.5, "text-anchor": "end", fill: muted, "font-size": 10 }, svg);
      t.textContent = signedFmt(yv, 0, lang) + "p";
    });
    const xl = el("text", { x: pad.left + cw / 2, y: H - 8, "text-anchor": "middle", fill: ink, "font-size": 10.7, "font-weight": 700 }, svg);
    xl.textContent = xLabel;
    const yl = el("text", { x: 16, y: pad.top + ch / 2, "text-anchor": "middle", fill: ink, "font-size": 10.7, "font-weight": 700, transform: `rotate(-90 16 ${pad.top + ch / 2})` }, svg);
    yl.textContent = yLabel;

    // 1. Subtle 2025 origin dots + directional arrows to 2026 endpoints
    const pts = items.map((it) => {
      const x1 = xOf(it.x25), y1 = yOf(it.y25);
      const bx = xOf(it.x26), by = yOf(it.y26);
      const r = it.r || 8.5;
      return { ...it, x1, y1, bx, by, r };
    });

    pts.forEach((p) => {
      const dist = Math.hypot(p.bx - p.x1, p.by - p.y1);
      if (dist > p.r + 5) {
        const ux = (p.bx - p.x1) / dist;
        const uy = (p.by - p.y1) / dist;
        const ex = p.bx - ux * (p.r + 2);
        const ey = p.by - uy * (p.r + 2);
        el("circle", { cx: p.x1, cy: p.y1, r: 3.1, fill: surface, stroke: p.color, "stroke-width": 1.3, opacity: 0.65 }, svg);
        el("line", {
          x1: p.x1, y1: p.y1, x2: ex, y2: ey,
          stroke: p.color, "stroke-width": p.highlight ? 1.8 : 1.15,
          "stroke-dasharray": p.highlight ? "" : "3,2",
          opacity: p.highlight ? 0.9 : 0.55,
          "marker-end": `url(#${arrowId})`
        }, svg);
      }
    });

    // 2. Solid 2026 endpoint bubbles
    pts.forEach((p) => {
      const circ = el("circle", {
        cx: p.bx, cy: p.by, r: p.r,
        fill: p.color, "fill-opacity": 0.78,
        stroke: p.highlight ? "#c8102e" : surface,
        "stroke-width": p.highlight ? 2.2 : 1.5,
        style: onSelect ? "cursor:pointer" : ""
      }, svg);
      circ.addEventListener("pointermove", (e) => showTip(e, p.tipHtml));
      circ.addEventListener("pointerleave", hideTip);
      if (onSelect) circ.addEventListener("click", () => onSelect(p.code));
    });

    // 3. Collision-resolved ISO pill labels on 2026 endpoints
    const nodes = pts.map((p, idx) => {
      const angle = ((idx * 137.5) % 360) * (Math.PI / 180);
      const dist = p.r + 13;
      const sx = p.bx + Math.cos(angle) * dist * 0.75;
      const sy = p.by - dist;
      return { ...p, x: sx, y: sy, ax: p.bx, ay: sy, w: 36, h: 17 };
    });
    resolveLabelCollisions(nodes, { minX: pad.left + 8, maxX: W - pad.right - 8, minY: pad.top + 26, maxY: H - pad.bottom - 24 }, 70);

    nodes.forEach((n) => {
      if (Math.hypot(n.x - n.bx, n.y - n.by) > n.r + 6) {
        el("line", { x1: n.bx, y1: n.by, x2: n.x, y2: n.y, stroke: n.color, "stroke-width": 0.85, opacity: 0.6 }, svg);
      }
      const g = el("g", { style: onSelect ? "cursor:pointer" : "" }, svg);
      el("rect", {
        x: n.x - n.w / 2, y: n.y - n.h / 2, width: n.w, height: n.h, rx: 3.5,
        fill: surface, "fill-opacity": 0.94,
        stroke: n.highlight ? "#c8102e" : n.color,
        "stroke-width": n.highlight ? 1.5 : 0.95
      }, g);
      const t = el("text", { x: n.x, y: n.y + 3.4, "text-anchor": "middle", fill: ink, "font-size": 9.3, "font-weight": 700 }, g);
      t.textContent = n.code;
      g.addEventListener("pointermove", (e) => showTip(e, n.tipHtml));
      g.addEventListener("pointerleave", hideTip);
      if (onSelect) g.addEventListener("click", () => onSelect(n.code));
    });

    return svg;
  }

  /* ---------- 8E. MULTI-COUNTRY SOVEREIGN YIELD CURVE OVERLAY (EFF -> 2Y -> 5Y -> 10Y -> 30Y) ---------- */
  function renderYieldCurves(container, items, lang, onSelect) {
    // items: [{ code, name, color, curve: { eff, y2, y5, y10, y30, s2s10_bp, s10s30_bp } }]
    container.innerHTML = "";
    const tenors = [
      { key: "eff", lbl: lang === "tr" ? "Efektif" : "Eff. Rate" },
      { key: "y2", lbl: "2Y" },
      { key: "y5", lbl: "5Y" },
      { key: "y10", lbl: "10Y" },
      { key: "y30", lbl: "30Y" }
    ];
    const W = 740, H = 315;
    const allVals = items.flatMap((it) => tenors.map((tn) => it.curve[tn.key])).filter((v) => typeof v === "number" && !Number.isNaN(v));
    if (!allVals.length) return null;
    let minV = Math.min(...allVals);
    let maxV = Math.max(...allVals);
    const span = Math.max(1.2, maxV - minV);
    minV = Math.max(0, minV - span * 0.14);
    maxV = maxV + span * 0.14;

    const pad = { top: 22, right: 108, bottom: 36, left: 52 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const xOf = (i) => pad.left + (i / (tenors.length - 1)) * cw;
    const yOf = (v) => pad.top + ((maxV - v) / (maxV - minV)) * ch;

    const muted = cssVar("--muted", "#646c79");
    const ink = cssVar("--ink", "#14161a");
    const surface = cssVar("--surface", "#ffffff");
    const gridCol = cssVar("--border", "#e2dfd6");

    for (let i = 0; i <= 4; i++) {
      const val = minV + ((maxV - minV) * i) / 4;
      const y = yOf(val);
      el("line", { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridCol, "stroke-dasharray": "3,3" }, svg);
      const t = el("text", { x: pad.left - 8, y: y + 4, "text-anchor": "end", fill: muted, "font-size": 10.5 }, svg);
      t.textContent = `%${fmt(val, 1, lang)}`;
    }
    tenors.forEach((tn, i) => {
      const x = xOf(i);
      el("line", { x1: x, y1: pad.top, x2: x, y2: H - pad.bottom, stroke: gridCol, opacity: 0.45 }, svg);
      const t = el("text", { x, y: H - 10, "text-anchor": "middle", fill: ink, "font-size": 10.8, "font-weight": 700 }, svg);
      t.textContent = tn.lbl;
    });

    const endLabels = [];
    items.forEach((it) => {
      const validPts = [];
      tenors.forEach((tn, i) => {
        const v = it.curve[tn.key];
        if (typeof v === "number" && !Number.isNaN(v)) validPts.push({ i, v, x: xOf(i), y: yOf(v) });
      });
      if (!validPts.length) return;
      const ptsStr = validPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
      el("polyline", {
        points: ptsStr, fill: "none", stroke: it.color,
        "stroke-width": 2.7, "stroke-linejoin": "round", "stroke-linecap": "round"
      }, svg);
      validPts.forEach((p) => {
        const dot = el("circle", { cx: p.x, cy: p.y, r: 4, fill: it.color, stroke: surface, "stroke-width": 1.4, style: onSelect ? "cursor:pointer" : "" }, svg);
        if (onSelect) dot.addEventListener("click", () => onSelect(it.code));
      });
      const last = validPts[validPts.length - 1];
      endLabels.push({
        x: last.x, y: last.y, rawY: last.y, color: it.color, code: it.code,
        text: `${it.code} %${fmt(last.v, 2, lang)}`
      });
    });

    // Collision-free right labels
    endLabels.sort((a, b) => a.y - b.y);
    for (let pass = 0; pass < 14; pass++) {
      for (let i = 1; i < endLabels.length; i++) {
        const diff = endLabels[i].y - endLabels[i - 1].y;
        if (diff < 15) {
          const shift = (15 - diff) / 2;
          endLabels[i - 1].y -= shift;
          endLabels[i].y += shift;
        }
      }
      for (const lb of endLabels) lb.y = Math.max(pad.top + 8, Math.min(H - pad.bottom - 4, lb.y));
    }
    const labelAnchorX = W - pad.right + 10;
    endLabels.forEach((lb) => {
      el("line", { x1: lb.x + 4, y1: lb.rawY, x2: labelAnchorX - 3, y2: lb.y, stroke: lb.color, "stroke-width": 0.9, opacity: 0.55, "stroke-dasharray": lb.x < W - pad.right - 10 ? "2,2" : "" }, svg);
      const t = el("text", { x: labelAnchorX, y: lb.y + 3.5, fill: lb.color, "font-size": 10.2, "font-weight": 700, "font-variant-numeric": "tabular-nums", style: onSelect ? "cursor:pointer" : "" }, svg);
      t.textContent = lb.text;
      if (onSelect) t.addEventListener("click", () => onSelect(lb.code));
    });

    // Vertical hover guide across tenors
    const guide = el("line", { x1: 0, y1: pad.top, x2: 0, y2: H - pad.bottom, stroke: muted, "stroke-dasharray": "2,2", opacity: 0 }, svg);
    tenors.forEach((tn, i) => {
      const slot = cw / (tenors.length - 1);
      const rx = Math.max(pad.left, xOf(i) - slot / 2);
      const rw = Math.min(W - pad.right - rx, i === 0 || i === tenors.length - 1 ? slot / 2 : slot);
      const hit = el("rect", { x: rx, y: pad.top, width: Math.max(20, rw), height: ch, fill: "transparent", style: "cursor:crosshair" }, svg);
      hit.addEventListener("pointermove", (e) => {
        guide.setAttribute("x1", xOf(i));
        guide.setAttribute("x2", xOf(i));
        guide.setAttribute("opacity", 0.72);
        const lines = items.map((it) => {
          const v = it.curve[tn.key];
          const s210 = it.curve.s2s10_bp !== null && it.curve.s2s10_bp !== undefined ? ` <span style="opacity:.75">(2s10s: ${it.curve.s2s10_bp >= 0 ? "+" : ""}${it.curve.s2s10_bp}bp)</span>` : "";
          return `<span style="color:${it.color}">●</span> ${it.code}: <b>${typeof v === "number" ? "%" + fmt(v, 2, lang) : "—"}</b>${tn.key === "y10" ? s210 : ""}`;
        }).join("<br>");
        showTip(e, `<strong>${lang === "tr" ? "Vade" : "Tenor"}: ${tn.lbl}</strong><br>${lines}`);
      });
      hit.addEventListener("pointerleave", () => { guide.setAttribute("opacity", 0); hideTip(); });
    });

    return svg;
  }

  /* ---------- 8F. CDS FAIR VALUE MODEL DIVERGING BAR CHART (MARKET - MODEL BP) ---------- */
  function renderCdsFairValue(container, rows, lang, onSelect) {
    const sorted = [...rows].sort((a, b) => b.diff_bp - a.diff_bp);
    const items = sorted.map((r) => {
      const tag = r.isG20 ? "" : " [EM]";
      const sigTxt = r.signal === "cheap"
        ? (lang === "tr" ? "Ucuz (Primli)" : "Cheap (Wide)")
        : r.signal === "rich"
          ? (lang === "tr" ? "Pahalı (Sıkı)" : "Rich (Tight)")
          : (lang === "tr" ? "Adil Bölge" : "Fair Value");
      return {
        code: r.isG20 ? r.code : null,
        label: `${r.code} · ${r.name[lang]}${tag}`,
        value: r.diff_bp,
        color: r.signal === "cheap" ? "#0f766e" : r.signal === "rich" ? "#c8102e" : "#64748b",
        sub: `${lang === "tr" ? "Piyasa CDS" : "Market CDS"}: <b>${r.market_cds} bp</b> · ${lang === "tr" ? "Model Adil" : "Model Fair"}: <b>${r.model_cds} bp</b><br>${lang === "tr" ? "Sinyal" : "Signal"}: <b>${sigTxt}</b> (${r.diff_bp >= 0 ? "+" : ""}${r.diff_bp} bp · S&P ${r.sp})`
      };
    });
    return renderHorizontalBars(container, items, {
      unit: "bp", dec: 0, lang, diverging: true, signed: true,
      posColor: "#0f766e", negColor: "#c8102e", highlightCode: "TUR", onSelect
    });
  }

  /* ---------- 8G. G4 CENTRAL BANK BALANCE SHEET STACKED BARS ($ TRILLION, 2019–DEC 2026) ---------- */
  function renderG4Liquidity(container, series, lang) {
    container.innerHTML = "";
    const W = 740, H = 325;
    const pad = { top: 26, right: 24, bottom: 38, left: 52 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const maxTot = Math.max(33, ...series.map((r) => r.total)) * 1.06;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const yOf = (v) => pad.top + ((maxTot - v) / maxTot) * ch;
    const muted = cssVar("--muted", "#646c79");
    const ink = cssVar("--ink", "#14161a");
    const gridCol = cssVar("--border", "#e2dfd6");

    [0, 10, 20, 30].forEach((tk) => {
      if (tk > maxTot) return;
      const y = yOf(tk);
      el("line", { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridCol, "stroke-dasharray": tk === 0 ? "" : "3,3" }, svg);
      const t = el("text", { x: pad.left - 8, y: y + 4, "text-anchor": "end", fill: muted, "font-size": 10.2 }, svg);
      t.textContent = `$${tk}T`;
    });

    const slot = cw / series.length;
    const barW = Math.min(34, slot * 0.68);
    const layers = [
      { key: "fed",  name: "Fed (WALCL)",       col: "#1d4ed8" },
      { key: "ecb",  name: "ECB (USD)",         col: "#0b5d63" },
      { key: "boj",  name: "BoJ (USD)",         col: "#d97706" },
      { key: "pboc", name: "PBoC (USD)",        col: "#c8102e" }
    ];

    series.forEach((r, i) => {
      const cx = pad.left + slot * i + slot / 2;
      const g = el("g", { style: "cursor:pointer" }, svg);
      let acc = 0;
      layers.forEach((ly, li) => {
        const yBot = yOf(acc);
        acc += r[ly.key];
        const yTop = yOf(acc);
        el("rect", {
          x: cx - barW / 2, y: yTop, width: barW, height: Math.max(1, yBot - yTop),
          rx: li === layers.length - 1 ? 2.5 : 0, fill: ly.col, opacity: i === series.length - 1 ? 1 : 0.88
        }, g);
      });

      // Top total label on key inflection points (first, peak, trough, latest)
      if (i === 0 || i === 4 || i === 10 || i === series.length - 1) {
        const vt = el("text", {
          x: cx, y: Math.max(pad.top + 8, yOf(r.total) - 6), "text-anchor": "middle",
          fill: ink, "font-size": 9.8, "font-weight": 700, "font-variant-numeric": "tabular-nums"
        }, g);
        vt.textContent = `$${fmt(r.total, 1, lang)}`;
      }

      if (i % 2 === 0 || i === series.length - 1) {
        const xt = el("text", {
          x: cx, y: H - 10, "text-anchor": "middle", fill: i === series.length - 1 ? ink : muted,
          "font-size": 9.6, "font-weight": i === series.length - 1 ? 700 : 500
        }, svg);
        xt.textContent = r.period.replace("20", "’");
      }

      g.addEventListener("pointermove", (e) => {
        const yoyLine = r.yoy_pct !== null
          ? `<br>${lang === "tr" ? "Yıllık Likidite (YoY)" : "YoY Impulse"}: <b>${signedFmt(r.yoy_usd_t, 2, lang)} T (${signedFmt(r.yoy_pct, 1, lang)}%)</b>`
          : "";
        showTip(e,
          `<strong>G4 Bilanço (${r.period} · ${r.date})</strong><br>` +
          `${lang === "tr" ? "Toplam" : "Total"}: <b>$${fmt(r.total, 2, lang)} ${lang === "tr" ? "trilyon" : "T"}</b>${yoyLine}<br>` +
          `<span style="color:#60a5fa">●</span> Fed: <b>$${fmt(r.fed, 2, lang)}T</b> · <span style="color:#2dd4bf">●</span> ECB: <b>$${fmt(r.ecb, 2, lang)}T</b><br>` +
          `<span style="color:#fbbf24">●</span> BoJ: <b>$${fmt(r.boj, 2, lang)}T</b> · <span style="color:#f87171">●</span> PBoC: <b>$${fmt(r.pboc, 2, lang)}T</b><br>` +
          `Brent: $${fmt(r.brent, 1, lang)} · Broad USD: ${fmt(r.dxy_broad, 1, lang)}`
        );
      });
      g.addEventListener("pointerleave", hideTip);
    });

    return svg;
  }

  /* ---------- 8F. 10-YEAR SOVEREIGN DEBT MATURITY WALL (2027-2036 STACKED + GROSS BORROWING LINE) ---------- */
  function renderMaturityWall10Y(container, country, lang = "tr", fxOpts = null) {
    container.innerHTML = "";
    const mw = country && country.maturity_wall;
    if (!mw || !mw.schedule || !mw.schedule.length) return null;
    const fxRate = fxOpts && fxOpts.rate ? fxOpts.rate : 1;
    const fxCode = fxOpts && fxOpts.code ? fxOpts.code : "USD";
    const fxSym = fxOpts && fxOpts.symbol ? fxOpts.symbol : "$";
    const isUsd = !fxOpts || fxCode === "USD";
    const rows = mw.schedule.map((r) => {
      // Resmî programda yerel para tutarı varsa kurla çevirmek yerine doğrudan o kullanılır
      const loc = !isUsd && r.local && r.local.currency === fxCode ? r.local : null;
      const netSupply = r.net_supply_b * fxRate;
      const principal = loc ? loc.principal_dom_b + loc.principal_fx_b : r.principal_b * fxRate;
      return {
        ...r,
        principal_dom_b: loc ? loc.principal_dom_b : r.principal_dom_b * fxRate,
        principal_fx_b: loc ? loc.principal_fx_b : r.principal_fx_b * fxRate,
        principal_b: principal,
        interest_b: loc ? loc.interest_b : r.interest_b * fxRate,
        net_supply_b: netSupply,
        gross_borrowing_b: loc ? principal + Math.max(0, netSupply) : r.gross_borrowing_b * fxRate
      };
    });
    const W = 740, H = 315;
    const pad = { top: 28, right: 20, bottom: 38, left: 68 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const muted = cssVar("--muted", "#646c79");
    const ink = cssVar("--ink", "#14161a");
    const gridCol = cssVar("--border", "#e2dfd6");
    const surface = cssVar("--surface", "#ffffff");
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";

    const maxBar = Math.max(...rows.map(r => Math.max(r.principal_b + r.interest_b, r.gross_borrowing_b)), 10);
    const mag = 10 ** Math.floor(Math.log10(maxBar / 4));
    const norm = (maxBar / 4) / mag;
    const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
    const maxY = Math.ceil((maxBar * 1.12) / step) * step;
    const yOf = (v) => pad.top + ((maxY - v) / maxY) * ch;

    const uKt = lang === "tr" ? "ktr" : "Q";
    const uTr = lang === "tr" ? "tr" : "T";
    const uMr = lang === "tr" ? "mr" : "B";
    const fmtWallAxis = (v) => {
      if (v === 0) return isUsd ? "$0" : "0";
      if (v >= 1e6) return `${isUsd ? "$" : ""}${fmt(v / 1e6, 1, lang)}${uKt}`;
      if (v >= 1000) return `${isUsd ? "$" : ""}${fmt(v / 1000, v >= 10000 ? 0 : 1, lang)}${uTr}`;
      return `${isUsd ? "$" : ""}${fmt(v, 0, lang)}${uMr}`;
    };
    const fmtWallTip = (v, signed = false) => {
      const av = Math.abs(v);
      const s = signed ? (v > 0 ? "+" : v < 0 ? "−" : "") : (v < 0 ? "−" : "");
      if (av >= 1000) return isUsd ? `${s}$${fmt(av / 1000, 2, lang)} ${uTr}` : `${s}${fmt(av / 1000, av >= 10000 ? 1 : 2, lang)} ${uTr} ${fxCode}`;
      return isUsd ? `${s}$${fmt(av, 1, lang)} ${uMr}` : `${s}${fmt(av, 1, lang)} ${uMr} ${fxCode}`;
    };

    // Horizontal gridlines
    for (let v = 0; v <= maxY + 1e-6; v += step) {
      const y = yOf(v);
      el("line", { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridCol, "stroke-dasharray": v === 0 ? "" : "3,3" }, svg);
      const t = el("text", { x: pad.left - 8, y: y + 3.5, "text-anchor": "end", fill: muted, "font-size": 9.8 }, svg);
      t.textContent = fmtWallAxis(v);
    }

    const slot = cw / rows.length;
    const bw = Math.min(40, slot * 0.64);
    const COL_DOM = "#1d4ed8";
    const COL_FX = "#d97706";
    const COL_INT = "#c8102e";
    const COL_LINE = isDark ? "#2dd4bf" : "#0b5d63";

    const linePts = [];

    rows.forEach((r, i) => {
      const cx = pad.left + i * slot + slot / 2;
      const x = cx - bw / 2;
      const g = el("g", { style: "cursor:pointer" }, svg);

      const segs = [
        { v: r.principal_dom_b, col: COL_DOM },
        { v: r.principal_fx_b, col: COL_FX },
        { v: r.interest_b, col: COL_INT }
      ];
      let acc = 0;
      segs.forEach((s) => {
        if (s.v <= 0.05) return;
        const yTop = yOf(acc + s.v);
        const yBot = yOf(acc);
        const h = Math.max(1.2, yBot - yTop);
        el("rect", { x, y: yTop, width: bw, height: h, rx: 1.5, fill: s.col, opacity: 0.9 }, g);
        acc += s.v;
      });

      const gx = cx;
      const gy = yOf(r.gross_borrowing_b);
      linePts.push([gx, gy, r]);

      // Bar top label on key years to keep SVG zero-overlap on mobile & desktop
      const showTop = i === 0 || i === 1 || i === 2 || i === 4 || i === 9;
      if (showTop) {
        const topRef = Math.max(acc, r.gross_borrowing_b);
        const tl = el("text", {
          x: cx, y: Math.max(pad.top - 4, yOf(topRef) - 7),
          "text-anchor": "middle", fill: ink, "font-size": 9.2, "font-weight": 700
        }, g);
        tl.textContent = fmtWallAxis(r.principal_b);
      }

      const xt = el("text", { x: cx, y: H - 14, "text-anchor": "middle", fill: i < 3 ? ink : muted, "font-size": 10.2, "font-weight": i < 3 ? 700 : 500 }, g);
      xt.textContent = String(r.year);

      g.addEventListener("pointermove", (e) => {
        const totServ = r.principal_b + r.interest_b;
        showTip(e,
          `<strong>${country.name[lang]} (${country.code}) — ${r.year}</strong>${!isUsd ? ` · <span style="opacity:.8">${fxCode}</span>` : ""}<br>` +
          `<span style="color:#60a5fa">●</span> ${lang === "tr" ? "Yurtiçi Anapara İtfası" : "Local Principal"}: <b>${fmtWallTip(r.principal_dom_b)}</b><br>` +
          (r.principal_fx_b > 0.05 ? `<span style="color:#fbbf24">●</span> ${lang === "tr" ? "Döviz Anapara İtfası" : "FX Principal"}: <b>${fmtWallTip(r.principal_fx_b)}</b><br>` : "") +
          `<span style="color:#f87171">●</span> ${lang === "tr" ? "Faiz Ödemesi" : "Interest Bill"}: <b>${fmtWallTip(r.interest_b)}</b><br>` +
          `${lang === "tr" ? "Toplam Borç Servisi" : "Total Debt Service"}: <b>${fmtWallTip(totServ)}</b><br>` +
          `${lang === "tr" ? "Net Tahvil Arzı (Açık)" : "Net Bond Supply (Deficit)"}: <b>${fmtWallTip(r.net_supply_b, true)}</b><br>` +
          `<span style="color:#2dd4bf">◆</span> ${lang === "tr" ? "Brüt Yeni Borçlanma (GFN)" : "Gross Borrowing Need"}: <b>${fmtWallTip(r.gross_borrowing_b)}</b>`
        );
      });
      g.addEventListener("pointerleave", hideTip);
    });

    // Gross Borrowing Need dashed overlay line + diamonds
    const dStr = linePts.map((p, idx) => `${idx === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    el("path", { d: dStr, fill: "none", stroke: COL_LINE, "stroke-width": 2.1, "stroke-dasharray": "5,3" }, svg);
    linePts.forEach(([px, py]) => {
      el("polygon", {
        points: `${px},${py - 4.2} ${px + 4.2},${py} ${px},${py + 4.2} ${px - 4.2},${py}`,
        fill: COL_LINE, stroke: surface, "stroke-width": 1.1, "pointer-events": "none"
      }, svg);
    });

    return svg;
  }

  /* ---------- 9. EDITORIAL PNG EXPORT (RESOLVES CSS VARS + TITLE/BRAND FRAME) ---------- */
  function exportSvgToPng(svgEl, filename, meta = {}) {
    if (!svgEl) return;
    const vb = (svgEl.getAttribute("viewBox") || "0 0 800 400").split(/\s+/).map(Number);
    const sw = vb[2] || 800, sh = vb[3] || 400;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const bgCol = isDark ? "#131922" : "#ffffff";
    const inkCol = isDark ? "#edf1f7" : "#14161a";
    const mutedCol = isDark ? "#8b97a8" : "#646c79";

    const clone = svgEl.cloneNode(true);
    clone.setAttribute("xmlns", SVG_NS);
    clone.setAttribute("width", sw);
    clone.setAttribute("height", sh);
    // Inline computed font-family so Canvas renders clean typography
    clone.querySelectorAll("text").forEach((t) => {
      if (!t.getAttribute("font-family")) t.setAttribute("font-family", "Inter, Segoe UI, Arial, sans-serif");
    });

    let serialized = new XMLSerializer().serializeToString(clone);
    // Replace any lingering CSS var(--...) references with resolved hex/rgb values
    serialized = serialized.replace(/var\((--[a-zA-Z0-9-]+)\)/g, (_, vName) => cssVar(vName, inkCol));

    const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const scale = 2;
      const headH = meta.title ? 68 : 26;
      const footH = 38;
      const padX = 28;
      const cw = sw + padX * 2;
      const ch = sh + headH + footH;

      const canvas = document.createElement("canvas");
      canvas.width = cw * scale;
      canvas.height = ch * scale;
      const ctx = canvas.getContext("2d");
      ctx.scale(scale, scale);

      ctx.fillStyle = bgCol;
      ctx.fillRect(0, 0, cw, ch);
      // Crimson top editorial stripe
      ctx.fillStyle = "#c8102e";
      ctx.fillRect(0, 0, cw, 6);

      if (meta.title) {
        ctx.fillStyle = inkCol;
        ctx.font = "bold 18px Georgia, 'Libre Caslon Text', serif";
        ctx.fillText(meta.title, padX, 34);
        if (meta.sub) {
          ctx.fillStyle = mutedCol;
          ctx.font = "12px Inter, 'Segoe UI', sans-serif";
          ctx.fillText(meta.sub, padX, 53);
        }
      }

      ctx.drawImage(img, padX, headH, sw, sh);

      // Editorial footer
      ctx.strokeStyle = isDark ? "#253042" : "#e2dfd6";
      ctx.beginPath(); ctx.moveTo(padX, ch - footH + 6); ctx.lineTo(cw - padX, ch - footH + 6); ctx.stroke();
      ctx.fillStyle = mutedCol;
      ctx.font = "11px Inter, 'Segoe UI', sans-serif";
      ctx.fillText("G20 Kamu Hesabı · IMF WEO, Ulusal Hazineler, Eurostat, OECD, BIS", padX, ch - 13);
      ctx.textAlign = "right";
      ctx.fillText("mfgyatirim.github.io/g20-hesabi · 14 Ara 2026", cw - padX, ch - 13);

      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = `${filename}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    img.src = url;
  }

  function downloadCsv(headers, rows, filename) {
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = "\uFEFF" + [headers.map(esc).join(","), ...rows.map((r) => r.map(esc).join(","))].join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  window.G20Charts = {
    renderG20Map,
    renderWaffle,
    renderBarChart,
    renderGroupedBarChart,
    renderLineChart,
    renderHorizontalBars,
    renderCycleClock,
    renderDebtMatrix,
    renderStackedTotalDebt,
    renderScatter2D,
    renderTrailMatrix,
    renderYieldCurves,
    renderCdsFairValue,
    renderG4Liquidity,
    renderMaturityWall10Y,
    exportSvgToPng,
    downloadCsv,
    fmt,
    signedFmt
  };
})();
