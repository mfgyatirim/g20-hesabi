/* =========================================================================
   G20 Kamu Hesabı — Institutional A4 Landscape Presentation PDF Engine v3
   Zero external CDN (loads local vendor/html2canvas & vendor/jspdf on demand)
   Architecture:
   - Uniform A4 Landscape (297 x 210 mm) across EVERY page (zero mixed flips!)
   - 1380px widescreen capture layout @ 2.5x–2.8x (300–350 DPI crisp vectors)
   - Logical slide decomposition: splits composite multi-section cards cleanly
     (e.g. Charts slide + 20-Row Table slide, 3A + 3B, 8A + 8B) BEFORE capture
   - Proportional Fit-to-Slide scaling: any single chart, side-by-side grid,
     or 20–25 row table NEVER spills 2–3 orphan rows or slices a chart in half!
   - Repeating <thead> header rows ONLY for ultra-tall standalone tables (>1.55x)
   - Hides interactive-only controls (dropdowns, filter pills, hover badges)
   ========================================================================= */
(function () {
  "use strict";

  const loaded = {};
  function loadScript(src) {
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Yüklenemedi: ${src}`));
      document.head.appendChild(s);
    });
    return loaded[src];
  }

  function makeTextBanner(leftTxt, rightTxt, opts = {}) {
    const scale = 4;
    const W = opts.w || 1320;
    const H = opts.h || 26;
    const cv = document.createElement("canvas");
    cv.width = W * scale;
    cv.height = H * scale;
    const ctx = cv.getContext("2d");
    ctx.scale(scale, scale);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    if (opts.topRule) {
      ctx.fillStyle = "#d4d0c5";
      ctx.fillRect(0, 0, W, 1);
    }
    if (opts.bar) {
      ctx.fillStyle = "#c8102e";
      ctx.fillRect(0, 0, 5, H - (opts.botRule ? 4 : 0));
    }
    const padL = opts.bar ? 14 : 0;
    const midY = H / 2 + (opts.topRule ? 2 : opts.botRule ? -1 : 1);

    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.font = opts.lf || "600 11px Inter, system-ui, -apple-system, sans-serif";
    ctx.fillStyle = opts.lc || "#14161a";
    ctx.fillText(leftTxt || "", padL, midY);

    if (rightTxt) {
      ctx.textAlign = "right";
      ctx.font = opts.rf || "500 10px Inter, system-ui, -apple-system, sans-serif";
      ctx.fillStyle = opts.rc || "#525866";
      ctx.fillText(rightTxt, W, midY);
    }

    if (opts.botRule) {
      ctx.fillStyle = opts.bar ? "#c8102e" : "#d4d0c5";
      ctx.fillRect(0, H - 1.5, W, opts.bar ? 1.5 : 0.9);
    }
    return cv.toDataURL("image/png");
  }

  function resolveCssVarsInSvg(svgEl, renderScale = 2.6) {
    const probe = document.createElement("span");
    probe.style.display = "none";
    document.body.appendChild(probe);
    const resolveCol = (val) => {
      probe.style.color = "";
      probe.style.color = val;
      return getComputedStyle(probe).color || "#14161a";
    };
    const replaceVars = (str) => str.replace(/var\((--[\w-]+)\)/g, (_, name) => resolveCol(`var(${name})`));
    const clone = svgEl.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const rect = svgEl.getBoundingClientRect();
    const w = Math.max(10, Math.round(rect.width));
    const h = Math.max(10, Math.round(rect.height));

    if (!clone.getAttribute("viewBox")) {
      const origW = parseFloat(svgEl.getAttribute("width")) || w;
      const origH = parseFloat(svgEl.getAttribute("height")) || h;
      clone.setAttribute("viewBox", `0 0 ${origW} ${origH}`);
    }
    const pxW = Math.max(10, Math.round(w * renderScale));
    const pxH = Math.max(10, Math.round(h * renderScale));
    clone.setAttribute("width", String(pxW));
    clone.setAttribute("height", String(pxH));

    const srcNodes = [svgEl, ...svgEl.querySelectorAll("*")];
    const dstNodes = [clone, ...clone.querySelectorAll("*")];
    for (let i = 0; i < dstNodes.length; i++) {
      const node = dstNodes[i];
      const orig = srcNodes[i];
      for (const attr of ["fill", "stroke", "stop-color"]) {
        const v = node.getAttribute(attr);
        if (v && v.includes("var(")) node.setAttribute(attr, replaceVars(v));
      }
      const st = node.getAttribute("style");
      if (st && st.includes("var(")) node.setAttribute("style", replaceVars(st));
      if (node.tagName === "text" || node.tagName === "tspan") {
        const cs = orig ? getComputedStyle(orig) : null;
        if (!node.getAttribute("font-family")) {
          node.setAttribute("font-family", "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif");
        }
        if (cs && !node.getAttribute("font-size")) node.setAttribute("font-size", cs.fontSize);
        if (cs && !node.getAttribute("font-weight")) node.setAttribute("font-weight", cs.fontWeight);
        const curFill = node.getAttribute("fill");
        if (cs && (!curFill || curFill.includes("currentColor"))) {
          node.setAttribute("fill", cs.fill && cs.fill !== "none" ? cs.fill : (cs.color || "#14161a"));
        }
      }
    }
    probe.remove();
    return { clone, w, h, pxW, pxH };
  }

  function rasterizeSvgToImg(svgEl, targetScale = 2.6) {
    return new Promise((resolve) => {
      try {
        const scale = Math.max(2, Math.min(3.5, targetScale));
        const { clone, w, h, pxW, pxH } = resolveCssVarsInSvg(svgEl, scale);
        const xml = new XMLSerializer().serializeToString(clone);
        const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
        const img = new Image();
        img.onload = () => {
          try {
            const cv = document.createElement("canvas");
            cv.width = pxW;
            cv.height = pxH;
            const ctx = cv.getContext("2d");
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(img, 0, 0, pxW, pxH);
            const outImg = document.createElement("img");
            outImg.src = cv.toDataURL("image/png");
            outImg.width = w;
            outImg.height = h;
            outImg.style.width = w + "px";
            outImg.style.height = h + "px";
            outImg.style.maxWidth = "100%";
            outImg.style.display = "block";
            outImg.style.margin = "0 auto";
            outImg.className = "pdf-svg-raster";
            resolve(outImg);
          } catch (_) {
            resolve(null);
          }
        };
        img.onerror = () => resolve(null);
        img.src = url;
      } catch (_) {
        resolve(null);
      }
    });
  }

  function createProgressOverlay(lang, onCancel) {
    const ov = document.createElement("div");
    ov.id = "g20PdfOverlay";
    ov.className = "pdf-overlay";
    const isTr = lang === "tr";
    ov.innerHTML = `
      <div class="pdf-modal" role="dialog" aria-modal="true">
        <div class="pdf-modal-head">
          <strong>${isTr ? "Yatay A4 Sunum PDF Raporu Hazırlanıyor" : "Generating A4 Landscape Presentation PDF"}</strong>
          <span class="pdf-modal-pct" id="g20PdfPct">%5</span>
        </div>
        <div class="pdf-prog-track"><div class="pdf-prog-fill" id="g20PdfBar" style="width:5%"></div></div>
        <div class="pdf-modal-msg" id="g20PdfMsg">${isTr ? "Tüm bölümler Yatay A4 sunum sayfalarına taşmasız yerleştiriliyor…" : "Laying out every section onto crisp A4 Landscape slides…"}</div>
        <div class="pdf-modal-foot">
          <span class="pdf-modal-hint">${isTr ? "Her grafik ve tablo tek sayfada bütün kalır; aşağı sarkma olmaz." : "Every chart & table stays intact on its own slide with zero splits."}</span>
          <button type="button" class="pill-btn" id="g20PdfCancel">${isTr ? "İptal" : "Cancel"}</button>
        </div>
      </div>
    `;
    document.body.appendChild(ov);
    ov.querySelector("#g20PdfCancel").addEventListener("click", onCancel);
    return {
      set(pct, msg) {
        const p = Math.max(0, Math.min(100, Math.round(pct)));
        const pctEl = ov.querySelector("#g20PdfPct");
        const barEl = ov.querySelector("#g20PdfBar");
        const msgEl = ov.querySelector("#g20PdfMsg");
        if (pctEl) pctEl.textContent = isTr ? `%${p}` : `${p}%`;
        if (barEl) barEl.style.width = `${p}%`;
        if (msgEl && msg) msgEl.textContent = msg;
      },
      remove() { ov.remove(); }
    };
  }

  /* =========================================================================
     Logical Slide Decomposer:
     Produces self-contained slide specs so NO composite card gets awkwardly
     sliced mid-chart or leaves 2–3 orphan rows on a trailing blank page.
     Each unit: { el, bg, hide?: Element[], wrapCard?: boolean, subTitle?: string, canPair?: boolean, isOpening?: boolean }
     ========================================================================= */
  function collectSlides(root, isTr) {
    const slides = [];
    const kids = [...root.children].filter((el) => {
      if (!el || el.offsetHeight < 4) return false;
      if (el.matches(".ic-print-header, .jump-strip, .context-bar, #secCharts, script, style")) return false;
      return true;
    });

    const getCardTitle = (card) => {
      const h = card.querySelector(":scope > .card-head .card-title, :scope > .card-head h2, :scope > .card-head h3");
      if (!h) return "";
      const cl = h.cloneNode(true);
      cl.querySelectorAll(".info-btn, .calc-tag, button").forEach((x) => x.remove());
      return cl.textContent.trim();
    };

    const decomposeCard = (card) => {
      // 1. Nested sub-sections with their own .card-head (e.g. #pmCdsImpliedSub, #pmPositioning, #secSeasonality sub-block)
      const directKids = [...card.children].filter((ch) => ch.offsetHeight > 4);
      const nestedSubs = directKids.filter((ch) =>
        ch.tagName === "DIV" &&
        !ch.classList.contains("card-head") &&
        !ch.classList.contains("grid-2") &&
        ch.querySelector(":scope > .card-head")
      );
      if (nestedSubs.length) {
        slides.push({ el: card, bg: "#ffffff", hide: nestedSubs });
        nestedSubs.forEach((sub) => {
          slides.push({ el: sub, bg: "#ffffff", wrapCard: true });
        });
        return;
      }

      // 2. Tall composite card with BOTH a top charts block (.grid-2 containing SVG) AND a bottom full-width table (.table-wrap)
      //    Examples: #pmYieldCurve (Desk 2) & #pmExternal (Desk 6)
      const topGrid = directKids.find((ch) => ch.classList.contains("grid-2") && ch.querySelector("svg"));
      const bottomTable = directKids.find((ch) => ch.classList.contains("table-wrap") && ch.querySelector("table"));
      if (topGrid && bottomTable && card.offsetHeight > 880) {
        const gridIdx = directKids.indexOf(topGrid);
        const tblIdx = directKids.indexOf(bottomTable);
        if (tblIdx > gridIdx) {
          const bottomExtras = directKids.slice(gridIdx + 1); // howto-bar + table-wrap (+ any footnote after table)
          const topHide = bottomExtras;
          const title = getCardTitle(card);
          slides.push({ el: card, bg: "#ffffff", hide: topHide });
          slides.push({
            el: card,
            bg: "#ffffff",
            hide: directKids.slice(0, gridIdx + 1),
            subTitle: title ? `${title} — ${isTr ? "Karşılaştırma Tablosu" : "Comparison Table"}` : "",
            wrapCard: false
          });
          return;
        }
      }

      slides.push({ el: card, bg: "#ffffff" });
    };

    let i = 0;
    while (i < kids.length) {
      const el = kids[i];

      // Group opening hero + immediately following summary strips (KPIs, FX bar, Diagnostic / Dossier box)
      if (el.classList.contains("hero-head")) {
        const openGroup = [el];
        while (
          i + 1 < kids.length &&
          kids[i + 1].matches(".grid-4, .grid-6, .fx-bar, .lead-grid, .diag-box, .pm-dossier-box, .audit-banner")
        ) {
          i++;
          openGroup.push(kids[i]);
        }
        slides.push({ els: openGroup, bg: "#f8f7f3", isOpening: true, canPair: true });
        i++;
        continue;
      }

      // Top-level .grid-2 of cards (e.g. Country 6-chart #secChartsGrid, Overview 2-chart row)
      if (el.classList.contains("grid-2")) {
        const subCards = [...el.children].filter((c) => c.offsetHeight > 4);
        if (subCards.length <= 2) {
          // Keep 2 charts cleanly side-by-side on 1 Landscape slide!
          slides.push({ el, bg: "#f8f7f3", canPair: el.offsetHeight < 460 });
        } else {
          // 4 or 6 charts (e.g. Country 9-year 2x3 grid): emit clean 2-per-row pairs
          for (let k = 0; k < subCards.length; k += 2) {
            const pair = subCards.slice(k, k + 2);
            const hideOthers = subCards.filter((c) => !pair.includes(c));
            slides.push({ el, bg: "#f8f7f3", hide: hideOthers, canPair: true });
          }
        }
        i++;
        continue;
      }

      if (el.classList.contains("card")) {
        decomposeCard(el);
        i++;
        continue;
      }

      slides.push({ el, bg: "#f8f7f3", canPair: el.offsetHeight < 420 });
      i++;
    }
    return slides;
  }

  const IGNORE_SELECTOR = [
    "#g20PdfOverlay", "#mapMetricBar", ".card-tools", ".meta-actions", ".context-bar",
    ".map-metric-bar", ".expand-btn", ".expand-sub-bar", ".expand-corner-btn",
    ".info-btn", ".calc-tag", ".sort-ind", "[data-act='png']", "[id$='Png']",
    ".popover", ".th-tip", ".toast", ".modal-backdrop", ".expand-backdrop",
    ".search-input", ".curve-sel-row", ".shock-toolbar", "#pmFilterBar",
    "#emPeerFilterBar", "#pmFxRateSeg", ".ytd-card-foot button",
    ".chart-table-box[style*='display: none']", ".chart-table-box[style*='display:none']"
  ].join(", ");

  async function captureSlideSpec(spec) {
    const hiddenKeep = [];
    let injectedHeader = null;
    let wrapOrig = null;
    const targetEl = spec.el || (spec.els && spec.els.length === 1 ? spec.els[0] : null);
    let tempWrapper = null;

    // Hide sub-elements excluded from this slide
    if (spec.hide && spec.hide.length) {
      for (const hEl of spec.hide) {
        hiddenKeep.push([hEl, hEl.style.display]);
        hEl.style.display = "none";
      }
    }

    // Hide "Tıkla -> Grafiği Yükle" clickable-only howto bar in PDF
    const extraHide = [];
    const scopeEls = spec.els || (targetEl ? [targetEl] : []);
    for (const sc of scopeEls) {
      sc.querySelectorAll(".howto-bar").forEach((hb) => {
        if (/Tıkla|Click Row/i.test(hb.textContent || "")) {
          extraHide.push([hb, hb.style.display]);
          hb.style.display = "none";
        }
      });
    }

    let captureRoot = targetEl;
    let wrapRestore = null;

    if (spec.els && spec.els.length > 1) {
      // Group multiple consecutive elements (e.g. Hero + 4 KPI tiles) cleanly into one capture container
      const first = spec.els[0];
      const parent = first.parentNode;
      tempWrapper = document.createElement("div");
      tempWrapper.className = "pdf-temp-group";
      tempWrapper.style.background = spec.bg || "#f8f7f3";
      tempWrapper.style.padding = "2px 0 4px";
      parent.insertBefore(tempWrapper, first);
      spec.els.forEach((n) => tempWrapper.appendChild(n));
      captureRoot = tempWrapper;
    }

    if (spec.wrapCard && captureRoot) {
      wrapOrig = {
        background: captureRoot.style.background,
        border: captureRoot.style.border,
        borderRadius: captureRoot.style.borderRadius,
        padding: captureRoot.style.padding,
        marginTop: captureRoot.style.marginTop,
        borderTop: captureRoot.style.borderTop
      };
      captureRoot.style.background = "#ffffff";
      captureRoot.style.border = "1px solid #d4d0c5";
      captureRoot.style.borderRadius = "10px";
      captureRoot.style.padding = "12px 15px";
      captureRoot.style.marginTop = "0";
    }

    if (spec.subTitle && captureRoot) {
      injectedHeader = document.createElement("div");
      injectedHeader.className = "pdf-cont-head";
      injectedHeader.textContent = spec.subTitle;
      captureRoot.insertBefore(injectedHeader, captureRoot.firstChild);
    }

    // Unlock scroll containers inside captureRoot so ZERO rows are ever clipped
    const scrollRestores = [];
    captureRoot.querySelectorAll(".table-wrap").forEach((tw) => {
      scrollRestores.push([tw, tw.style.overflow, tw.style.maxHeight, tw.style.maxWidth]);
      tw.style.overflow = "visible";
      tw.style.maxHeight = "none";
      tw.style.maxWidth = "none";
    });

    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    // Expand container gently only if a very wide table still needs extra horizontal pixels
    const tables = [...captureRoot.querySelectorAll("table")];
    const maxTableW = tables.reduce((mx, tbl) => Math.max(mx, tbl.scrollWidth), 0);
    const rootEl = document.getElementById("appRoot");
    const origW = captureRoot.style.width;
    const origMaxW = captureRoot.style.maxWidth;
    const origRootW = rootEl ? rootEl.style.width : "";
    if (maxTableW > captureRoot.clientWidth + 12) {
      const expW = Math.min(1620, maxTableW + 36);
      captureRoot.style.width = expW + "px";
      captureRoot.style.maxWidth = "none";
      if (rootEl) rootEl.style.width = (expW + 28) + "px";
      await new Promise((r) => requestAnimationFrame(r));
    }

    const captureScale = Math.max(1.8, Math.min(2.65, 13200 / Math.max(1, captureRoot.scrollHeight)));

    // Native high-DPI SVG rasterization
    const svgSwaps = [];
    const svgs = [...captureRoot.querySelectorAll(".svg-host svg, .map-main-wrap svg, .map-inset-wrap svg")];
    for (const svg of svgs) {
      if (svg.offsetWidth < 10 || svg.offsetHeight < 10) continue;
      const img = await rasterizeSvgToImg(svg, captureScale);
      if (img && svg.parentNode) {
        svg.parentNode.insertBefore(img, svg);
        const prevDisp = svg.style.display;
        svg.style.display = "none";
        svgSwaps.push([svg, img, prevDisp]);
      }
    }

    // Measure safe row break offsets & optional <thead> band for ultra-tall standalone tables (>1.55x page height)
    const elRect = captureRoot.getBoundingClientRect();
    const breakSet = new Set();
    const hasSideBySideChart = Boolean(captureRoot.querySelector(".grid-2 svg, .grid-2 .pdf-svg-raster"));
    let theadBand = null;

    if (!hasSideBySideChart) {
      // Standalone tables or card grids (e.g. .ytd-cards-grid)
      if (tables.length === 1) {
        const thead = tables[0].querySelector("thead");
        if (thead) {
          const hr = thead.getBoundingClientRect();
          theadBand = {
            top: Math.max(0, Math.round((hr.top - elRect.top) * captureScale)),
            height: Math.round(hr.height * captureScale)
          };
        }
      }
      captureRoot.querySelectorAll("tr, .ytd-card").forEach((row) => {
        const r = row.getBoundingClientRect();
        const relBot = Math.round((r.bottom - elRect.top) * captureScale);
        if (relBot > 20) breakSet.add(relBot);
      });
    }
    const rowBreaks = [...breakSet].sort((a, b) => a - b);

    const ignoreEl = (node) => Boolean(node && node.matches && node.matches(IGNORE_SELECTOR));

    let canvas;
    try {
      canvas = await window.html2canvas(captureRoot, {
        scale: captureScale,
        backgroundColor: spec.bg || "#ffffff",
        logging: false,
        useCORS: true,
        imageTimeout: 0,
        scrollX: 0,
        scrollY: 0,
        windowWidth: Math.max(document.documentElement.clientWidth, captureRoot.scrollWidth + 80),
        ignoreElements: ignoreEl
      });
    } finally {
      for (const [svg, img, prevDisp] of svgSwaps) {
        img.remove();
        svg.style.display = prevDisp;
      }
      for (const [tw, ov, mh, mw] of scrollRestores) {
        tw.style.overflow = ov;
        tw.style.maxHeight = mh;
        tw.style.maxWidth = mw;
      }
      captureRoot.style.width = origW;
      captureRoot.style.maxWidth = origMaxW;
      if (rootEl) rootEl.style.width = origRootW;
      if (injectedHeader) injectedHeader.remove();
      if (wrapOrig && captureRoot) {
        Object.assign(captureRoot.style, wrapOrig);
      }
      if (tempWrapper) {
        const parent = tempWrapper.parentNode;
        while (tempWrapper.firstChild) parent.insertBefore(tempWrapper.firstChild, tempWrapper);
        tempWrapper.remove();
      }
      for (const [el, disp] of extraHide) el.style.display = disp;
      for (const [el, disp] of hiddenKeep) el.style.display = disp;
    }

    return { canvas, rowBreaks, theadBand, hasSideBySideChart };
  }

  let busy = false;

  async function exportCurrentViewPdf(ctx) {
    if (busy) return;
    busy = true;
    const {
      lang = "tr",
      theme = "light",
      title = "G20 Kamu Hesabı",
      filename = "g20-kamu-hesabi.pdf",
      onPrepareTheme = null,
      onRestoreTheme = null,
      onToast = null
    } = ctx || {};

    const isTr = lang === "tr";
    let cancelled = false;
    const overlay = createProgressOverlay(lang, () => { cancelled = true; });
    const prevScrollY = window.scrollY;
    const prevScrollX = window.scrollX;
    let swappedTheme = false;

    try {
      overlay.set(6, isTr ? "Yerel PDF sunum motoru yükleniyor…" : "Loading local presentation PDF engine…");
      await loadScript("vendor/html2canvas.min.js");
      await loadScript("vendor/jspdf.umd.min.js");
      if (cancelled) return;

      if (document.fonts && document.fonts.ready) await document.fonts.ready;

      if (theme === "dark" && typeof onPrepareTheme === "function") {
        swappedTheme = true;
        onPrepareTheme("light");
      }
      document.documentElement.setAttribute("data-theme", "light");
      document.documentElement.classList.add("pdf-export");
      document.body.classList.add("pdf-export", "pdf-landscape");
      window.scrollTo(0, 0);

      await new Promise((r) => setTimeout(r, 240));
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      if (cancelled) return;

      const root = document.getElementById("appRoot");
      if (!root) throw new Error("appRoot bulunamadı");

      // UNIFORM A4 LANDSCAPE (297 x 210 mm) ON EVERY SINGLE PAGE!
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "landscape", compress: true });
      const PW = 297, PH = 210, M = 8;
      const CW = PW - 2 * M; // 281 mm
      const TOP_P1 = 17.5, TOP = 14.5, BOT = 10.5;
      const UH = PH - TOP - BOT; // 185 mm usable slide height!
      const dateStr = new Date().toLocaleDateString(isTr ? "tr-TR" : "en-US");

      const coverBanner = makeTextBanner(
        (isTr ? "G20 KAMU HESABI" : "G20 PUBLIC FINANCE") + (title ? `  ·  ${title}` : ""),
        dateStr,
        { w: 1320, bar: true, botRule: true, h: 30, lf: '700 13.5px "Libre Caslon Text", Georgia, serif', lc: "#14161a", rf: "600 10.5px Inter, system-ui, sans-serif", rc: "#525866" }
      );
      const runBanner = makeTextBanner(
        (isTr ? "G20 Kamu Hesabı" : "G20 Public Finance") + (title ? ` · ${title}` : ""),
        dateStr,
        { w: 1320, botRule: true, h: 20, lf: "600 10px Inter, system-ui, sans-serif", lc: "#525866", rf: "500 9.5px Inter, system-ui, sans-serif", rc: "#646c79" }
      );

      let page = 1;
      let y = TOP_P1;
      pdf.addImage(coverBanner, "PNG", M, 6, CW, 9.2);

      const startNewPage = () => {
        pdf.addPage("a4", "landscape");
        page++;
        pdf.addImage(runBanner, "PNG", M, 6, CW, 6.2);
        y = TOP;
      };

      const slides = collectSlides(root, isTr);
      const capturedSlides = [];

      for (let idx = 0; idx < slides.length; idx++) {
        if (cancelled) return;
        overlay.set(
          10 + (idx / Math.max(1, slides.length)) * 78,
          isTr ? `Slayt ${idx + 1} / ${slides.length} hazırlanıyor (Yatay A4)…` : `Rendering slide ${idx + 1} / ${slides.length} (A4 Landscape)…`
        );
        await new Promise((r) => setTimeout(r, 12));
        const res = await captureSlideSpec(slides[idx]);
        if (res.canvas && res.canvas.width > 0 && res.canvas.height > 0) {
          const k = CW / res.canvas.width;
          capturedSlides.push({
            spec: slides[idx],
            cv: res.canvas,
            k,
            hmm: res.canvas.height * k,
            rowBreaks: res.rowBreaks,
            theadBand: res.theadBand,
            hasSideBySideChart: res.hasSideBySideChart
          });
        }
      }

      if (cancelled) return;
      overlay.set(90, isTr ? "Sayfa düzeni ve hizalama yapılıyor…" : "Arranging presentation slides…");

      const placeScaled = (cv, maxH) => {
        const naturalH = (cv.height / cv.width) * CW;
        if (naturalH <= maxH) {
          pdf.addImage(cv.toDataURL("image/png"), "PNG", M, y, CW, naturalH, undefined, "MEDIUM");
          y += naturalH + 3.2;
          return;
        }
        // Proportional fit-to-slide (centered horizontally — ZERO distortion, ZERO clipping!)
        const ratio = maxH / naturalH;
        const drawW = CW * ratio;
        const drawH = maxH;
        const x = M + (CW - drawW) / 2;
        pdf.addImage(cv.toDataURL("image/png"), "PNG", x, y, drawW, drawH, undefined, "MEDIUM");
        y += drawH + 2.5;
      };

      for (let i = 0; i < capturedSlides.length; i++) {
        const item = capturedSlides[i];
        const { spec, cv, k, hmm, rowBreaks, theadBand, hasSideBySideChart } = item;

        // 1. Opening block (Page 1): check if opening hero + next slide pair cleanly onto Page 1!
        if (i === 0 && spec.isOpening) {
          const availP1 = PH - BOT - TOP_P1;
          const next = capturedSlides[1];
          if (next && hmm < 76 && hmm + next.hmm + 3 <= availP1 * 1.28) {
            // Pair Cover + Executive Section 1 cleanly onto Page 1 (ZERO 65% blank cover page!)
            const totalNeed = hmm + next.hmm + 3;
            const sc = totalNeed <= availP1 ? 1 : availP1 / totalNeed;
            const w1 = CW * sc, h1 = hmm * sc;
            const w2 = CW * sc, h2 = next.hmm * sc;
            pdf.addImage(cv.toDataURL("image/png"), "PNG", M + (CW - w1) / 2, y, w1, h1, undefined, "MEDIUM");
            y += h1 + 2.6 * sc;
            pdf.addImage(next.cv.toDataURL("image/png"), "PNG", M + (CW - w2) / 2, y, w2, h2, undefined, "MEDIUM");
            y += h2 + 2;
            i++; // consumed next slide cleanly on Page 1
            continue;
          }
          placeScaled(cv, availP1);
          continue;
        }

        const roomNow = PH - BOT - y;
        const onFreshPage = y <= (page === 1 ? TOP_P1 + 1 : TOP + 1);

        // 2. Compact block fits comfortably under current content on same page
        if (!onFreshPage && hmm <= roomNow && (spec.canPair || (hmm < 86 && roomNow >= hmm + 3))) {
          placeScaled(cv, roomNow);
          continue;
        }

        // Start a clean fresh A4 Landscape slide for every major section / chart / table!
        if (!onFreshPage) startNewPage();

        // 3. Fits cleanly on 1 Landscape page at 100% scale OR up to 1.62x proportional fit-to-slide!
        //    (Covers EVERY 20–25 row table, side-by-side chart+table, 10Y wall, political risk table — ZERO spillover!)
        if (hmm <= UH * 1.62 || hasSideBySideChart) {
          placeScaled(cv, UH);
          continue;
        }

        // 4. Truly ultra-tall standalone table / card grid (> 1.62x page height, e.g. 40+ row calendar/methodology/20 YTD cards):
        //    Slice strictly at <tr> / .ytd-card boundaries AND repeat <thead> on continuation pages!
        let off = 0;
        let isCont = false;
        while (off < cv.height - 4) {
          if (isCont) startNewPage();
          let roomMm = PH - BOT - y;
          let headH = 0;
          if (isCont && theadBand && theadBand.height > 8) {
            headH = theadBand.height * k;
          }
          const availPx = Math.max(40, Math.floor((roomMm - headH - 1.5) / k));
          let slicePx = Math.min(cv.height - off, availPx);

          if (off + slicePx < cv.height && rowBreaks.length) {
            const targetBot = off + slicePx;
            const cands = rowBreaks.filter((rb) => rb > off + 40 && rb <= targetBot);
            if (cands.length) slicePx = cands[cands.length - 1] - off;
          }
          if (slicePx <= 16) slicePx = Math.min(cv.height - off, availPx);

          const outH = (isCont && theadBand ? theadBand.height : 0) + slicePx;
          const sliceCv = document.createElement("canvas");
          sliceCv.width = cv.width;
          sliceCv.height = outH;
          const sctx = sliceCv.getContext("2d");
          sctx.imageSmoothingEnabled = true;
          sctx.imageSmoothingQuality = "high";
          sctx.fillStyle = spec.bg || "#ffffff";
          sctx.fillRect(0, 0, sliceCv.width, sliceCv.height);

          let dstY = 0;
          if (isCont && theadBand && theadBand.height > 8) {
            sctx.drawImage(cv, 0, theadBand.top, cv.width, theadBand.height, 0, 0, cv.width, theadBand.height);
            dstY = theadBand.height;
          }
          sctx.drawImage(cv, 0, off, cv.width, slicePx, 0, dstY, cv.width, slicePx);

          const shMm = outH * k;
          pdf.addImage(sliceCv.toDataURL("image/png"), "PNG", M, y, CW, shMm, undefined, "MEDIUM");
          off += slicePx;
          y += shMm + 2;
          isCont = true;
        }
      }

      if (cancelled) return;
      overlay.set(96, isTr ? "Sayfa numaraları ve kaynak altbilgisi ekleniyor…" : "Finalizing page numbers & footer…");

      const totalPages = pdf.getNumberOfPages();
      const footLeft = isTr
        ? "mfgyatirim.github.io/g20-hesabi · Kaynaklar: IMF FM/WEO, OECD, BIS, ECB, TCMB & 20 Ulusal Hazine"
        : "mfgyatirim.github.io/g20-hesabi · Sources: IMF FM/WEO, OECD, BIS, ECB, CBRT & 20 National Treasuries";

      for (let p = 1; p <= totalPages; p++) {
        pdf.setPage(p);
        const footImg = makeTextBanner(
          footLeft,
          isTr ? `Sayfa ${p} / ${totalPages}` : `Page ${p} / ${totalPages}`,
          { w: 1320, topRule: true, h: 18, lf: "500 9px Inter, system-ui, sans-serif", lc: "#646c79", rf: "700 9.2px Inter, system-ui, sans-serif", rc: "#3f4654" }
        );
        pdf.addImage(footImg, "PNG", M, PH - 9.2, CW, 5.2);
      }

      overlay.set(100, isTr ? "Yatay A4 sunum PDF indiriliyor…" : "Saving A4 Landscape PDF…");
      pdf.save(filename);
      if (typeof onToast === "function") {
        onToast(isTr ? `Yatay A4 PDF indirildi (${totalPages} sayfa · taşmasız)` : `A4 Landscape PDF downloaded (${totalPages} pages)`);
      }
    } catch (err) {
      console.error("[G20PDF]", err);
      if (typeof onToast === "function") {
        onToast(isTr ? `PDF hatası: ${err.message}` : `PDF error: ${err.message}`);
      }
    } finally {
      document.documentElement.classList.remove("pdf-export");
      document.body.classList.remove("pdf-export", "pdf-landscape");
      if (swappedTheme && typeof onRestoreTheme === "function") {
        onRestoreTheme(theme);
      } else {
        document.documentElement.setAttribute("data-theme", theme);
      }
      window.scrollTo(prevScrollX, prevScrollY);
      overlay.remove();
      busy = false;
    }
  }

  window.G20PDF = { exportCurrentViewPdf };
})();
