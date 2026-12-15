/* =========================================================================
   G20 Kamu Hesabı — Overflow-Free Institutional A4 PDF Exporter
   Zero external CDN (loads local vendor/html2canvas & vendor/jspdf on demand)
   - Auto-switches to crisp Light editorial theme & re-renders SVGs for print
   - Converts complex chart/map SVGs via native browser engine (preserves
     hatched forecast bars, dashed lines, Natural Earth map & Turkish glyphs)
   - Smart block pagination + row-boundary table slicing (zero mid-chart or
     mid-row cuts, zero right-edge overflow on 14+ column tables)
   - Crisp Turkish-safe canvas headers, footers & page numbers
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
    const scale = 3;
    const W = 900;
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
    ctx.font = opts.lf || '600 10px Inter, system-ui, -apple-system, sans-serif';
    ctx.fillStyle = opts.lc || "#14161a";
    ctx.fillText(leftTxt || "", padL, midY);

    if (rightTxt) {
      ctx.textAlign = "right";
      ctx.font = opts.rf || '500 9.5px Inter, system-ui, -apple-system, sans-serif';
      ctx.fillStyle = opts.rc || "#525866";
      ctx.fillText(rightTxt, W, midY);
    }

    if (opts.botRule) {
      ctx.fillStyle = opts.bar ? "#c8102e" : "#d4d0c5";
      ctx.fillRect(0, H - 1.5, W, opts.bar ? 1.5 : 0.9);
    }
    return cv.toDataURL("image/png");
  }

  function resolveCssVarsInSvg(svgEl) {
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
    clone.setAttribute("width", String(w));
    clone.setAttribute("height", String(h));

    const all = [clone, ...clone.querySelectorAll("*")];
    for (const node of all) {
      for (const attr of ["fill", "stroke", "stop-color"]) {
        const v = node.getAttribute(attr);
        if (v && v.includes("var(")) node.setAttribute(attr, replaceVars(v));
      }
      const st = node.getAttribute("style");
      if (st && st.includes("var(")) node.setAttribute("style", replaceVars(st));
      if (node.tagName === "text" || node.tagName === "tspan") {
        if (!node.getAttribute("font-family")) {
          node.setAttribute("font-family", "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif");
        }
      }
    }
    probe.remove();
    return { clone, w, h };
  }

  function rasterizeSvgToImg(svgEl) {
    return new Promise((resolve) => {
      try {
        const { clone, w, h } = resolveCssVarsInSvg(svgEl);
        const xml = new XMLSerializer().serializeToString(clone);
        const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
        const img = new Image();
        img.onload = () => {
          try {
            const scale = 2;
            const cv = document.createElement("canvas");
            cv.width = Math.round(w * scale);
            cv.height = Math.round(h * scale);
            const ctx = cv.getContext("2d");
            ctx.scale(scale, scale);
            ctx.drawImage(img, 0, 0, w, h);
            const outImg = document.createElement("img");
            outImg.src = cv.toDataURL("image/png");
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
          <strong>${isTr ? "A4 PDF Raporu Hazırlanıyor" : "Generating A4 PDF Report"}</strong>
          <span class="pdf-modal-pct" id="g20PdfPct">%5</span>
        </div>
        <div class="pdf-prog-track"><div class="pdf-prog-fill" id="g20PdfBar" style="width:5%"></div></div>
        <div class="pdf-modal-msg" id="g20PdfMsg">${isTr ? "Görseller ve tablolar baskı düzenine alınıyor…" : "Preparing charts & tables for print layout…"}</div>
        <div class="pdf-modal-foot">
          <span class="pdf-modal-hint">${isTr ? "Tüm grafikler taşmasız A4 düzenine ölçeklenir." : "All charts & wide tables auto-fit cleanly to A4."}</span>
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

  function collectCaptureUnits(root) {
    const units = [];
    const kids = [...root.children].filter((el) => {
      if (!el || el.offsetHeight < 4) return false;
      if (el.matches(".ic-print-header, .jump-strip, .context-bar, #secCharts, script, style")) return false;
      return true;
    });

    for (let i = 0; i < kids.length; i++) {
      const el = kids[i];
      // Group hero-head + fx-bar together cleanly on Page 1
      if (el.classList.contains("hero-head") && i + 1 < kids.length && kids[i + 1].classList.contains("fx-bar")) {
        units.push({ els: [el, kids[i + 1]], bg: "#f8f7f3" });
        i++;
        continue;
      }
      // Split 2-column chart/card grids if tall, so individual charts never clip or shrink too small
      if (el.classList.contains("grid-2")) {
        const cards = [...el.children].filter((c) => c.offsetHeight > 4);
        if (cards.length === 2 && el.offsetHeight <= 470) {
          units.push({ els: [el], bg: "#f8f7f3" });
        } else {
          cards.forEach((c) => units.push({ els: [c], bg: "#ffffff" }));
        }
        continue;
      }
      units.push({ els: [el], bg: el.classList.contains("card") ? "#ffffff" : "#f8f7f3" });
    }
    return units;
  }

  async function captureUnitElement(el, bg, captureScale) {
    // 1. Check if element contains a wide table that exceeds container width
    const tables = [...el.querySelectorAll("table")];
    const maxTableW = tables.reduce((mx, tbl) => Math.max(mx, tbl.scrollWidth), 0);
    const origStyle = {
      width: el.style.width,
      maxWidth: el.style.maxWidth,
      overflow: el.style.overflow
    };
    const wrapOrigs = [];
    if (maxTableW > el.clientWidth + 16) {
      const targetW = Math.min(1560, maxTableW + 44);
      el.style.width = targetW + "px";
      el.style.maxWidth = "none";
      el.style.overflow = "visible";
      el.querySelectorAll(".table-wrap").forEach((tw) => {
        wrapOrigs.push([tw, tw.style.overflow, tw.style.maxWidth]);
        tw.style.overflow = "visible";
        tw.style.maxWidth = "none";
      });
      await new Promise((r) => requestAnimationFrame(r));
    }

    // 2. Replace complex chart/map SVGs with exact native-rendered 2x PNG images
    const svgSwaps = [];
    const svgs = [...el.querySelectorAll(".svg-host svg, .map-main-wrap svg, .map-inset-wrap svg")];
    for (const svg of svgs) {
      const img = await rasterizeSvgToImg(svg);
      if (img && svg.parentNode) {
        svg.parentNode.insertBefore(img, svg);
        const prevDisp = svg.style.display;
        svg.style.display = "none";
        svgSwaps.push([svg, img, prevDisp]);
      }
    }

    // 3. Record table row bottom offsets (for zero mid-row page slicing on multi-page tables!)
    const elRect = el.getBoundingClientRect();
    const rowBreaks = [];
    if (tables.length) {
      el.querySelectorAll("tr").forEach((tr) => {
        const r = tr.getBoundingClientRect();
        const relBot = Math.round((r.bottom - elRect.top) * captureScale);
        if (relBot > 10) rowBreaks.push(relBot);
      });
    }

    const ignoreEl = (node) => Boolean(
      node && node.matches && node.matches(
        "#g20PdfOverlay, .card-tools, .meta-actions, .context-bar, .map-metric-bar, .expand-btn, .expand-sub-bar, .expand-corner-btn, .info-btn, .sort-ind, [data-act='png'], [id$='Png'], .popover, .toast, .modal-backdrop, .expand-backdrop, .search-input, .chart-table-box[style*='display: none'], .chart-table-box[style*='display:none']"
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
        windowWidth: Math.max(document.documentElement.clientWidth, el.scrollWidth + 60),
        ignoreElements: ignoreEl
      });
    } finally {
      // Restore swapped SVGs and temporary width immediately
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
      overlay.set(8, isTr ? "Yerel PDF kütüphaneleri yükleniyor…" : "Loading local PDF libraries…");
      await loadScript("vendor/html2canvas.min.js");
      await loadScript("vendor/jspdf.umd.min.js");
      if (cancelled) return;

      if (document.fonts && document.fonts.ready) await document.fonts.ready;

      // Switch to crisp Light editorial theme & re-render SVGs if currently in Dark mode
      if (theme === "dark" && typeof onPrepareTheme === "function") {
        swappedTheme = true;
        onPrepareTheme("light");
      }
      document.documentElement.setAttribute("data-theme", "light");
      document.body.classList.add("pdf-export");
      window.scrollTo(0, 0);

      // Wait for layout reflow + SVG re-draw at fixed A4 capture width
      await new Promise((r) => setTimeout(r, 240));
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      if (cancelled) return;

      const root = document.getElementById("appRoot");
      if (!root) throw new Error("appRoot bulunamadı");

      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait", compress: true });
      const PW = 210, PH = 297, M = 10, CW = PW - 2 * M;
      const TOP_P1 = 21, TOP = 16, BOT = 13, UH = PH - TOP - BOT;
      const dateStr = new Date().toLocaleDateString(isTr ? "tr-TR" : "en-US");

      const coverHead = makeTextBanner(
        (isTr ? "G20 KAMU HESABI" : "G20 PUBLIC FINANCE") + (title ? `  ·  ${title}` : ""),
        dateStr,
        { bar: true, botRule: true, h: 34, lf: '700 12.5px "Libre Caslon Text", Georgia, serif', lc: "#14161a", rf: "600 9.5px Inter, system-ui, sans-serif", rc: "#525866" }
      );
      const runHead = makeTextBanner(
        (isTr ? "G20 Kamu Hesabı" : "G20 Public Finance") + (title ? ` · ${title}` : ""),
        dateStr,
        { botRule: true, h: 20, lf: "600 9.2px Inter, system-ui, sans-serif", lc: "#525866", rf: "500 8.8px Inter, system-ui, sans-serif", rc: "#646c79" }
      );

      const addHeader = (p) => {
        if (p === 1) pdf.addImage(coverHead, "PNG", M, 7, CW, 11.2);
        else pdf.addImage(runHead, "PNG", M, 7, CW, 6.4);
      };

      let page = 1;
      let y = TOP_P1;
      addHeader(1);

      const units = collectCaptureUnits(root);
      const captureScale = 1.75;

      for (let idx = 0; idx < units.length; idx++) {
        if (cancelled) return;
        overlay.set(
          14 + (idx / Math.max(1, units.length)) * 78,
          isTr ? `Bölüm ${idx + 1} / ${units.length} işleniyor…` : `Rendering section ${idx + 1} / ${units.length}…`
        );
        await new Promise((r) => setTimeout(r, 14));

        const u = units[idx];
        const captured = [];
        for (const el of u.els) {
          if (cancelled) return;
          const res = await captureUnitElement(el, u.bg, captureScale);
          if (res.canvas && res.canvas.width > 0 && res.canvas.height > 0) {
            const k = CW / res.canvas.width;
            captured.push({ cv: res.canvas, k, hmm: res.canvas.height * k, rowBreaks: res.rowBreaks });
          }
        }
        if (!captured.length) continue;

        const groupH = captured.reduce((s, it) => s + it.hmm, 0) + (captured.length - 1) * 2.2;

        // Keep entire unit intact on next page if it doesn't fit remaining room (never slice charts!)
        if (groupH > PH - BOT - y && groupH <= UH && y > TOP + 2) {
          pdf.addPage();
          page++;
          addHeader(page);
          y = TOP;
        }

        for (let j = 0; j < captured.length; j++) {
          const { cv, k, hmm, rowBreaks } = captured[j];

          if (hmm <= PH - BOT - y) {
            pdf.addImage(cv.toDataURL("image/png"), "PNG", M, y, CW, hmm, undefined, "FAST");
            y += hmm + 3.2;
            continue;
          }

          if (hmm <= UH) {
            pdf.addPage();
            page++;
            addHeader(page);
            y = TOP;
            pdf.addImage(cv.toDataURL("image/png"), "PNG", M, y, CW, hmm, undefined, "FAST");
            y += hmm + 3.2;
            continue;
          }

          // Multi-page tall table/block: slice strictly at table row boundaries when available!
          let off = 0;
          while (off < cv.height - 2) {
            let roomMm = PH - BOT - y;
            if (roomMm < 42) {
              pdf.addPage();
              page++;
              addHeader(page);
              y = TOP;
              roomMm = UH;
            }
            const maxSlicePx = Math.min(cv.height - off, Math.floor(roomMm / k));
            let slicePx = maxSlicePx;

            if (off + maxSlicePx < cv.height && rowBreaks.length) {
              const targetBot = off + maxSlicePx;
              const candidates = rowBreaks.filter((rb) => rb > off + 48 && rb <= targetBot);
              if (candidates.length) {
                slicePx = candidates[candidates.length - 1] - off;
              }
            }
            if (slicePx <= 10) slicePx = maxSlicePx;

            const sliceCv = document.createElement("canvas");
            sliceCv.width = cv.width;
            sliceCv.height = slicePx;
            const sctx = sliceCv.getContext("2d");
            sctx.fillStyle = u.bg;
            sctx.fillRect(0, 0, sliceCv.width, sliceCv.height);
            sctx.drawImage(cv, 0, off, cv.width, slicePx, 0, 0, cv.width, slicePx);

            const shMm = slicePx * k;
            pdf.addImage(sliceCv.toDataURL("image/png"), "PNG", M, y, CW, shMm, undefined, "FAST");
            off += slicePx;
            y += shMm + 2.5;
            if (off < cv.height - 2) {
              pdf.addPage();
              page++;
              addHeader(page);
              y = TOP;
            }
          }
        }
      }

      if (cancelled) return;
      overlay.set(95, isTr ? "Sayfa numaraları ve kaynak altbilgisi ekleniyor…" : "Finalizing page numbers & footer…");

      const totalPages = pdf.getNumberOfPages();
      const footLeft = isTr
        ? "mfgyatirim.github.io/g20-hesabi · Kaynaklar: IMF FM/WEO, OECD, BIS, ECB, TCMB & 20 Ulusal Hazine"
        : "mfgyatirim.github.io/g20-hesabi · Sources: IMF FM/WEO, OECD, BIS, ECB, CBRT & 20 National Treasuries";

      for (let p = 1; p <= totalPages; p++) {
        pdf.setPage(p);
        const footImg = makeTextBanner(
          footLeft,
          isTr ? `Sayfa ${p} / ${totalPages}` : `Page ${p} / ${totalPages}`,
          { topRule: true, h: 18, lf: "500 8.2px Inter, system-ui, sans-serif", lc: "#646c79", rf: "700 8.5px Inter, system-ui, sans-serif", rc: "#3f4654" }
        );
        pdf.addImage(footImg, "PNG", M, PH - 11.5, CW, 5.8);
      }

      overlay.set(100, isTr ? "PDF indiriliyor…" : "Saving PDF…");
      pdf.save(filename);
      if (typeof onToast === "function") {
        onToast(isTr ? `PDF indirildi (${totalPages} sayfa, taşmasız A4)` : `PDF downloaded (${totalPages} pages, A4 fit)`);
      }
    } catch (err) {
      console.error("[G20PDF]", err);
      if (typeof onToast === "function") {
        onToast(isTr ? `PDF hatası: ${err.message}` : `PDF error: ${err.message}`);
      }
    } finally {
      document.body.classList.remove("pdf-export");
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
