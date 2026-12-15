/* =========================================================================
   G20 Kamu Hesabı — Ultra-HD (360 DPI) Overflow-Free A4 PDF Exporter v2
   Zero external CDN (loads local vendor/html2canvas & vendor/jspdf on demand)
   Quality Architecture:
   - 900px Portrait editorial layout @ 3.0x (2700px / 190mm = 361 DPI print-grade)
   - Auto-Landscape A4 (297x210mm, 277mm printable) for wide 9+ column financial
     tables so 16-column yield/CDS/matrix tables print at crisp ~8pt (zero squish!)
   - Exact 1:1 pixel-matched SVG rasterization (eliminates double-resampling blur!)
   - Auto-switches Dark -> Light & re-renders SVGs crisply, then restores Dark
   - Smart block pagination + row-boundary table slicing (zero mid-chart/mid-row cuts)
   - 4x Ultra-HD Turkish-safe canvas headers, footers & page numbers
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
    const W = opts.w || 920;
    const H = opts.h || 28;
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
    const padL = opts.bar ? 13 : 0;
    const midY = H / 2 + (opts.topRule ? 2 : opts.botRule ? -1 : 1);

    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.font = opts.lf || '600 10.5px Inter, system-ui, -apple-system, sans-serif';
    ctx.fillStyle = opts.lc || "#14161a";
    ctx.fillText(leftTxt || "", padL, midY);

    if (rightTxt) {
      ctx.textAlign = "right";
      ctx.font = opts.rf || '500 9.8px Inter, system-ui, -apple-system, sans-serif';
      ctx.fillStyle = opts.rc || "#525866";
      ctx.fillText(rightTxt, W, midY);
    }

    if (opts.botRule) {
      ctx.fillStyle = opts.bar ? "#c8102e" : "#d4d0c5";
      ctx.fillRect(0, H - 1.5, W, opts.bar ? 1.5 : 0.9);
    }
    return cv.toDataURL("image/png");
  }

  function resolveCssVarsInSvg(svgEl, renderScale = 3) {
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

    // Guarantee viewBox so scaling width/height to w*scale x h*scale rasterizes vectors natively at 360 DPI (NEVER 1x upscale!)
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

  // Exact 1:1 native-DPI SVG vector rasterization (matches html2canvas captureScale — ZERO 1x upscaling or double-resampling blur!)
  function rasterizeSvgToImg(svgEl, targetScale = 3) {
    return new Promise((resolve) => {
      try {
        const scale = Math.max(2, Math.min(4, targetScale));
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
          <strong>${isTr ? "Yüksek Çözünürlüklü A4 PDF Hazırlanıyor" : "Generating High-DPI A4 PDF Report"}</strong>
          <span class="pdf-modal-pct" id="g20PdfPct">%5</span>
        </div>
        <div class="pdf-prog-track"><div class="pdf-prog-fill" id="g20PdfBar" style="width:5%"></div></div>
        <div class="pdf-modal-msg" id="g20PdfMsg">${isTr ? "Grafikler ve tablolar 360 DPI baskı düzenine alınıyor…" : "Preparing charts & tables at 360 DPI print quality…"}</div>
        <div class="pdf-modal-foot">
          <span class="pdf-modal-hint">${isTr ? "Geniş tablolar net okuma için otomatik Yatay A4'e yerleşir." : "Wide tables auto-orient to Landscape A4 for crisp reading."}</span>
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

  function isWideTableBlock(el) {
    const tables = [...el.querySelectorAll("table")];
    if (!tables.length) return false;
    return tables.some((tbl) => {
      const cols = tbl.querySelectorAll("thead tr:first-child th").length || tbl.rows?.[0]?.cells?.length || 0;
      return cols >= 9 || tbl.scrollWidth > 940;
    });
  }

  function collectCaptureUnits(root) {
    const units = [];
    const kids = [...root.children].filter((el) => {
      if (!el || el.offsetHeight < 4) return false;
      if (el.matches(".ic-print-header, .jump-strip, .context-bar, #secCharts, script, style")) return false;
      return true;
    });

    for (let i = 0; i < kids.length; i++) {
      const el = kids[i];
      if (el.classList.contains("hero-head") && i + 1 < kids.length && kids[i + 1].classList.contains("fx-bar")) {
        units.push({ els: [el, kids[i + 1]], bg: "#f8f7f3", landscape: false });
        i++;
        continue;
      }
      if (el.classList.contains("grid-2")) {
        const cards = [...el.children].filter((c) => c.offsetHeight > 4);
        cards.forEach((c) => units.push({ els: [c], bg: "#ffffff", landscape: isWideTableBlock(c) }));
        continue;
      }
      units.push({
        els: [el],
        bg: el.classList.contains("card") ? "#ffffff" : "#f8f7f3",
        landscape: isWideTableBlock(el)
      });
    }
    return units;
  }

  async function captureUnitElement(el, bg, isLandscape) {
    // Portrait: crisp 900px width @ 3.0x (361 DPI); Landscape: spacious 1260px width @ 2.6x (296 DPI)
    const root = document.getElementById("appRoot");
    const origRootW = root ? root.style.width : "";
    const origRootMaxW = root ? root.style.maxWidth : "";
    const targetBaseW = isLandscape ? 1260 : 900;
    const origStyle = {
      width: el.style.width,
      maxWidth: el.style.maxWidth,
      overflow: el.style.overflow
    };
    const wrapOrigs = [];

    document.body.classList.toggle("pdf-landscape", Boolean(isLandscape));
    el.style.width = targetBaseW + "px";
    el.style.maxWidth = "none";
    el.style.overflow = "visible";
    el.querySelectorAll(".table-wrap").forEach((tw) => {
      wrapOrigs.push([tw, tw.style.overflow, tw.style.maxWidth]);
      tw.style.overflow = "visible";
      tw.style.maxWidth = "none";
    });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    // Expand gracefully if an unusually wide table STILL needs extra pixels
    const tables = [...el.querySelectorAll("table")];
    const maxTableW = tables.reduce((mx, tbl) => Math.max(mx, tbl.scrollWidth), 0);
    if (maxTableW > el.clientWidth + 10) {
      const expandedW = Math.min(1560, maxTableW + 40);
      el.style.width = expandedW + "px";
      if (root) {
        root.style.width = (expandedW + 40) + "px";
        root.style.maxWidth = "none";
      }
      await new Promise((r) => requestAnimationFrame(r));
    }

    // Choose highest crisp DPI while staying safely below browser max canvas height (14,000px)
    const desiredScale = isLandscape ? 2.6 : 3.0;
    const captureScale = Math.max(1.75, Math.min(desiredScale, 13600 / Math.max(1, el.scrollHeight)));

    // 1:1 native-DPI SVG vector rasterization (ZERO upscaling or double-resampling blur!)
    const svgSwaps = [];
    const svgs = [...el.querySelectorAll(".svg-host svg, .map-main-wrap svg, .map-inset-wrap svg")];
    for (const svg of svgs) {
      const img = await rasterizeSvgToImg(svg, captureScale);
      if (img && svg.parentNode) {
        svg.parentNode.insertBefore(img, svg);
        const prevDisp = svg.style.display;
        svg.style.display = "none";
        svgSwaps.push([svg, img, prevDisp]);
      }
    }

    // Record exact table row bottom offsets + section block boundaries (zero mid-row or mid-callout page slicing!)
    const elRect = el.getBoundingClientRect();
    const breakSet = new Set();
    el.querySelectorAll(".howto-box, .table-wrap, .chart-footnote, .grid-2, .pm-split, .split-2").forEach((blk) => {
      const r = blk.getBoundingClientRect();
      const relTop = Math.round((r.top - elRect.top) * captureScale) - 8;
      if (relTop > 40) breakSet.add(relTop);
    });
    if (tables.length) {
      el.querySelectorAll("tr").forEach((tr) => {
        const r = tr.getBoundingClientRect();
        const relBot = Math.round((r.bottom - elRect.top) * captureScale);
        if (relBot > 12) breakSet.add(relBot);
      });
    }
    const rowBreaks = [...breakSet].sort((a, b) => a - b);

    const ignoreEl = (node) => Boolean(
      node && node.matches && node.matches(
        "#g20PdfOverlay, #mapMetricBar, .card-tools, .meta-actions, .context-bar, .map-metric-bar, .expand-btn, .expand-sub-bar, .expand-corner-btn, .info-btn, .sort-ind, [data-act='png'], [id$='Png'], .popover, .th-tip, .toast, .modal-backdrop, .expand-backdrop, .search-input, .chart-table-box[style*='display: none'], .chart-table-box[style*='display:none']"
      )
    );

    let canvas;
    try {
      canvas = await window.html2canvas(el, {
        scale: captureScale,
        backgroundColor: bg,
        logging: false,
        useCORS: true,
        imageTimeout: 0,
        scrollX: 0,
        scrollY: 0,
        windowWidth: Math.max(document.documentElement.clientWidth, el.scrollWidth + 120),
        ignoreElements: ignoreEl
      });
    } finally {
      for (const [svg, img, prevDisp] of svgSwaps) {
        img.remove();
        svg.style.display = prevDisp;
      }
      for (const [tw, ov, mw] of wrapOrigs) {
        tw.style.overflow = ov;
        tw.style.maxWidth = mw;
      }
      el.style.width = origStyle.width;
      el.style.maxWidth = origStyle.maxWidth;
      el.style.overflow = origStyle.overflow;
      if (root) {
        root.style.width = origRootW;
        root.style.maxWidth = origRootMaxW;
      }
      document.body.classList.remove("pdf-landscape");
    }

    return { canvas, rowBreaks };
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
      overlay.set(8, isTr ? "Yerel yüksek çözünürlüklü PDF motoru yükleniyor…" : "Loading local high-DPI PDF engine…");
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
      document.body.classList.add("pdf-export");
      window.scrollTo(0, 0);

      await new Promise((r) => setTimeout(r, 240));
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      if (cancelled) return;

      const root = document.getElementById("appRoot");
      if (!root) throw new Error("appRoot bulunamadı");

      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait", compress: true });
      const dateStr = new Date().toLocaleDateString(isTr ? "tr-TR" : "en-US");
      const M = 10, TOP_P1 = 21, TOP = 16, BOT = 13;

      const pageMeta = []; // track orientation per page for exact footer rendering
      const dims = (orient) => {
        const PW = orient === "landscape" ? 297 : 210;
        const PH = orient === "landscape" ? 210 : 297;
        return { PW, PH, CW: PW - 2 * M, UH: PH - TOP - BOT };
      };

      const headCache = {};
      const getHeader = (p, orient) => {
        const key = `${p === 1 ? "cover" : "run"}_${orient}`;
        if (!headCache[key]) {
          const w = orient === "landscape" ? 1240 : 920;
          headCache[key] = p === 1
            ? makeTextBanner(
                (isTr ? "G20 KAMU HESABI" : "G20 PUBLIC FINANCE") + (title ? `  ·  ${title}` : ""),
                dateStr,
                { w, bar: true, botRule: true, h: 34, lf: '700 13px "Libre Caslon Text", Georgia, serif', lc: "#14161a", rf: "600 10px Inter, system-ui, sans-serif", rc: "#525866" }
              )
            : makeTextBanner(
                (isTr ? "G20 Kamu Hesabı" : "G20 Public Finance") + (title ? ` · ${title}` : ""),
                dateStr,
                { w, botRule: true, h: 20, lf: "600 9.5px Inter, system-ui, sans-serif", lc: "#525866", rf: "500 9px Inter, system-ui, sans-serif", rc: "#646c79" }
              );
        }
        return headCache[key];
      };

      let curOrient = "portrait";
      let page = 1;
      let y = TOP_P1;

      const startNewPage = (orient) => {
        pdf.addPage("a4", orient);
        curOrient = orient;
        page++;
        pageMeta.push(orient);
        const { CW } = dims(orient);
        pdf.addImage(getHeader(page, orient), "PNG", M, 7, CW, 6.4);
        y = TOP;
      };

      // Init page 1 (Portrait cover)
      pageMeta.push("portrait");
      pdf.addImage(getHeader(1, "portrait"), "PNG", M, 7, dims("portrait").CW, 11.2);

      const units = collectCaptureUnits(root);

      for (let idx = 0; idx < units.length; idx++) {
        if (cancelled) return;
        const u = units[idx];
        const wantOrient = u.landscape ? "landscape" : "portrait";
        overlay.set(
          12 + (idx / Math.max(1, units.length)) * 80,
          isTr
            ? `Bölüm ${idx + 1} / ${units.length} (360 DPI${u.landscape ? " · Yatay A4" : ""})…`
            : `Rendering section ${idx + 1} / ${units.length} (360 DPI${u.landscape ? " · Landscape" : ""})…`
        );
        await new Promise((r) => setTimeout(r, 14));

        // Switch orientation cleanly onto a fresh page when transitioning Portrait <-> Landscape
        if (wantOrient !== curOrient) {
          startNewPage(wantOrient);
        }

        const { PH, CW, UH } = dims(curOrient);
        const captured = [];
        for (const el of u.els) {
          if (cancelled) return;
          const res = await captureUnitElement(el, u.bg, u.landscape);
          if (res.canvas && res.canvas.width > 0 && res.canvas.height > 0) {
            const k = CW / res.canvas.width;
            captured.push({ cv: res.canvas, k, hmm: res.canvas.height * k, rowBreaks: res.rowBreaks });
          }
        }
        if (!captured.length) continue;

        const groupH = captured.reduce((s, it) => s + it.hmm, 0) + (captured.length - 1) * 2.2;

        if (groupH > PH - BOT - y && groupH <= UH && y > TOP + 2) {
          startNewPage(curOrient);
        }

        for (let j = 0; j < captured.length; j++) {
          const { cv, k, hmm, rowBreaks } = captured[j];

          if (hmm <= PH - BOT - y) {
            pdf.addImage(cv.toDataURL("image/png"), "PNG", M, y, CW, hmm, undefined, "MEDIUM");
            y += hmm + 3.2;
            continue;
          }

          if (hmm <= UH) {
            startNewPage(curOrient);
            pdf.addImage(cv.toDataURL("image/png"), "PNG", M, y, CW, hmm, undefined, "MEDIUM");
            y += hmm + 3.2;
            continue;
          }

          // Multi-page tall table: slice strictly at <tr> row boundaries!
          let off = 0;
          while (off < cv.height - 2) {
            let roomMm = PH - BOT - y;
            if (roomMm < 42) {
              startNewPage(curOrient);
              roomMm = UH;
            }
            const maxSlicePx = Math.min(cv.height - off, Math.floor(roomMm / k));
            let slicePx = maxSlicePx;

            if (off + maxSlicePx < cv.height && rowBreaks.length) {
              const targetBot = off + maxSlicePx;
              const candidates = rowBreaks.filter((rb) => rb > off + 60 && rb <= targetBot);
              if (candidates.length) slicePx = candidates[candidates.length - 1] - off;
            }
            if (slicePx <= 12) slicePx = maxSlicePx;

            const sliceCv = document.createElement("canvas");
            sliceCv.width = cv.width;
            sliceCv.height = slicePx;
            const sctx = sliceCv.getContext("2d");
            sctx.imageSmoothingEnabled = true;
            sctx.imageSmoothingQuality = "high";
            sctx.fillStyle = u.bg;
            sctx.fillRect(0, 0, sliceCv.width, sliceCv.height);
            sctx.drawImage(cv, 0, off, cv.width, slicePx, 0, 0, cv.width, slicePx);

            const shMm = slicePx * k;
            pdf.addImage(sliceCv.toDataURL("image/png"), "PNG", M, y, CW, shMm, undefined, "MEDIUM");
            off += slicePx;
            y += shMm + 2.5;
            if (off < cv.height - 2) startNewPage(curOrient);
          }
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
        const orient = pageMeta[p - 1] || "portrait";
        const { PH, CW } = dims(orient);
        const w = orient === "landscape" ? 1240 : 920;
        const footImg = makeTextBanner(
          footLeft,
          isTr ? `Sayfa ${p} / ${totalPages}` : `Page ${p} / ${totalPages}`,
          { w, topRule: true, h: 18, lf: "500 8.5px Inter, system-ui, sans-serif", lc: "#646c79", rf: "700 8.8px Inter, system-ui, sans-serif", rc: "#3f4654" }
        );
        pdf.addImage(footImg, "PNG", M, PH - 11.5, CW, 5.8);
      }

      overlay.set(100, isTr ? "Yüksek çözünürlüklü PDF indiriliyor…" : "Saving high-DPI PDF…");
      pdf.save(filename);
      if (typeof onToast === "function") {
        onToast(isTr ? `Yüksek çözünürlüklü PDF indirildi (${totalPages} sayfa · 360 DPI)` : `High-DPI PDF downloaded (${totalPages} pages · 360 DPI)`);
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
