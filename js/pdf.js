/* G20 Kamu Hesabi — Client-Side A4 PDF Export (vendor/html2canvas + vendor/jspdf, zero CDN) */
(function () {
  "use strict";

  const ldS = (u) => new Promise((ok, no) => {
    if (document.querySelector('script[src="' + u + '"]')) { ok(); return; }
    const e = document.createElement("script");
    e.src = u;
    e.onload = ok;
    e.onerror = () => no(new Error("Script load failed: " + u));
    document.head.append(e);
  });

  const isEn = () => {
    const b = document.getElementById("btnLang");
    return !!(b && b.textContent.trim().toUpperCase() === "TR");
  };

  const slugify = (s) => String(s || "genel")
    .replace(/ğ/g, "g").replace(/Ğ/g, "g")
    .replace(/ü/g, "u").replace(/Ü/g, "u")
    .replace(/ş/g, "s").replace(/Ş/g, "s")
    .replace(/ı/g, "i").replace(/İ/g, "i")
    .replace(/ö/g, "o").replace(/Ö/g, "o")
    .replace(/ç/g, "c").replace(/Ç/g, "c")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "genel";

  const getViewInfo = (en) => {
    const raw = (location.hash || "#genel").replace(/^#/, "");
    const parts = raw.split("/");
    const view = parts[0] || "genel";
    if (view === "ulke") {
      const code = (parts[1] || "TUR").toUpperCase();
      const chip = document.querySelector('.country-chip[data-cc="' + code + '"]');
      const name = chip ? chip.textContent.trim() : code;
      return {
        title: name + " (" + code + ")",
        slug: slugify(name),
      };
    }
    const labels = {
      genel: en ? ["Overview", "overview"] : ["Genel Bakış", "genel-bakis"],
      gerceklesme: en ? ["Budgets & Actuals", "budgets-actuals"] : ["Bütçe & Gerçekleşme", "butce-gerceklesme"],
      portfoy: en ? ["Portfolio Desk", "portfolio-desk"] : ["Portföy Masası", "portfoy-masasi"],
      dongu: en ? ["Cycle Clock", "cycle-clock"] : ["Döngü Saati", "dongu-saati"],
      kiyasla: en ? ["Country Comparator", "comparator"] : ["Kıyasla", "kiyasla"],
      yontem: en ? ["Methodology & Provenance", "methodology"] : ["Metodoloji", "metodoloji"],
    };
    const hit = labels[view] || labels.genel;
    return { title: hit[0], slug: hit[1] };
  };

  const pdfTextCanvas = (left, right, opts = {}) => {
    const c = document.createElement("canvas");
    const sc = 3, w = opts.w || 710, h = opts.h || 26;
    c.width = w * sc;
    c.height = h * sc;
    const x = c.getContext("2d");
    x.scale(sc, sc);
    x.fillStyle = opts.bg || "#ffffff";
    x.fillRect(0, 0, w, h);
    if (opts.bar) { x.fillStyle = "#c8102e"; x.fillRect(0, 0, w, 4); }
    if (opts.topRule) { x.fillStyle = "#d5dae1"; x.fillRect(0, 0, w, 1); }
    x.textBaseline = "middle";
    const cy = opts.bar ? h / 2 + 2 : h / 2;
    if (left) {
      x.fillStyle = opts.lc || "#464d56";
      x.font = opts.lf || '600 10.5px Inter,system-ui,sans-serif';
      x.textAlign = "left";
      x.fillText(left, 0, cy);
    }
    if (right) {
      x.fillStyle = opts.rc || "#5d636b";
      x.font = opts.rf || '400 10px Inter,system-ui,sans-serif';
      x.textAlign = "right";
      x.fillText(right, w, cy);
    }
    if (opts.botRule) { x.fillStyle = "#d5dae1"; x.fillRect(0, h - 1, w, 1); }
    return c.toDataURL("image/png");
  };

  const saveBlob = async (fn, blob) => {
    const u = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = u;
    a.download = fn;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 2500);
  };

  const download = async (btn) => {
    if (!btn || btn._busy) return;
    btn._busy = 1;
    const t0 = btn.textContent;
    const en = isEn();
    const root = document.documentElement;
    const oldCS = root.style.colorScheme;
    const oldThm = root.dataset.theme;
    const oldY = window.scrollY;
    const keep = [], styleKeep = [];
    let cancelled = false;

    const ov = document.createElement("div");
    ov.id = "g20PdfOverlay";
    ov.className = "g20-pdf-overlay";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", en ? "Preparing PDF" : "PDF hazırlanıyor");
    ov.innerHTML =
      '<div class="g20-pdf-box">' +
      '<div class="g20-pdf-spin"></div>' +
      '<h3>' + (en ? "Preparing PDF Report" : "PDF Raporu Hazırlanıyor") + "</h3>" +
      "<p>" + (en ? "Formatting charts, KPIs and tables for A4 layout…" : "Grafikler, göstergeler ve tablolar A4 baskı düzenine uyarlanıyor…") + "</p>" +
      '<div class="g20-pdf-track"><div class="g20-pdf-bar" id="g20PdfBar"></div></div>' +
      '<div class="g20-pdf-meta"><span id="g20PdfStep">' + (en ? "Starting…" : "Başlatılıyor…") + '</span><span id="g20PdfPct">%0</span></div>' +
      '<button type="button" class="g20-pdf-cancel" id="g20PdfCancel">' + (en ? "Cancel" : "İptal") + "</button>" +
      "</div>";
    document.body.append(ov);

    const setProg = (pct, txt) => {
      const b = document.getElementById("g20PdfBar");
      const s = document.getElementById("g20PdfStep");
      const p = document.getElementById("g20PdfPct");
      if (b) b.style.width = Math.max(4, Math.min(100, pct)) + "%";
      if (s && txt) s.textContent = txt;
      if (p) p.textContent = "%" + Math.round(pct);
    };

    ov.querySelector("#g20PdfCancel").addEventListener("click", () => {
      cancelled = true;
      setProg(100, en ? "Cancelling…" : "İptal ediliyor…");
    });

    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    try {
      setProg(6, en ? "Loading PDF libraries…" : "PDF bileşenleri yükleniyor…");
      await ldS("vendor/html2canvas.min.js");
      await ldS("vendor/jspdf.umd.min.js");
      if (cancelled) return;
      if (document.fonts && document.fonts.ready) await document.fonts.ready;

      document.body.classList.remove("ic-print");
      root.dataset.theme = "light";
      root.style.colorScheme = "light";
      root.classList.add("pdf-export");
      window.scrollTo(0, 0);

      await new Promise((r) => setTimeout(r, 220));
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      if (cancelled) return;

      const pr = document.createElement("i");
      pr.style.display = "none";
      document.body.append(pr);
      const col = (v) => { pr.style.color = ""; pr.style.color = v; return getComputedStyle(pr).color || "#333"; };
      const rv = (v) => v.replace(/var\((--[\w-]+)\)/g, (_, n) => col("var(" + n + ")"));

      document.querySelectorAll("main svg, main svg *").forEach((e) => {
        for (const at of ["fill", "stroke"]) {
          const v = e.getAttribute(at);
          if (v && v.includes("var(")) {
            keep.push([e, at, v]);
            e.setAttribute(at, rv(v));
          }
        }
        if (/^(text|tspan)$/i.test(e.tagName)) {
          const cs = getComputedStyle(e);
          const curFill = cs.fill || "#374151";
          const isLight = curFill === "rgb(255, 255, 255)" || curFill === "#ffffff" || curFill === "#fff";
          keep.push([e, "fill", e.getAttribute("fill")]);
          if (isLight) {
            e.setAttribute("fill", "#ffffff");
          } else {
            e.setAttribute("fill", curFill);
            if (!e.getAttribute("stroke") || e.getAttribute("stroke") === "none") {
              keep.push([e, "stroke", e.getAttribute("stroke")]);
              e.setAttribute("stroke", "#ffffff");
              keep.push([e, "stroke-width", e.getAttribute("stroke-width")]);
              e.setAttribute("stroke-width", "2.2px");
              keep.push([e, "paint-order", e.getAttribute("paint-order")]);
              e.setAttribute("paint-order", "stroke fill");
            }
          }
          if (!e.getAttribute("font-family")) { keep.push([e, "font-family", null]); e.setAttribute("font-family", "Inter,system-ui,sans-serif"); }
          if (!e.getAttribute("font-size")) { keep.push([e, "font-size", null]); e.setAttribute("font-size", cs.fontSize); }
          if (!e.getAttribute("font-weight")) { keep.push([e, "font-weight", null]); e.setAttribute("font-weight", cs.fontWeight); }
        }
      });

      document.querySelectorAll('main [style*="var("]').forEach((e) => {
        const s = e.getAttribute("style");
        styleKeep.push([e, s]);
        e.setAttribute("style", rv(s));
      });
      pr.remove();

      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ unit: "mm", format: "a4", compress: true });
      const PW = 210, PH = 297, M = 11, CW = PW - 2 * M, TOP = 16, BOT = 14, UH = PH - TOP - BOT;
      const info = getViewInfo(en);
      const ds = new Date().toLocaleDateString(en ? "en-GB" : "tr-TR");
      const iso = new Date().toISOString().slice(0, 10);

      const brandHead = en ? "G20 PUBLIC FINANCE" : "G20 KAMU HESABI";
      const coverUrl = pdfTextCanvas(
        brandHead + "  ·  " + info.title,
        ds + " · mfgyatirim.github.io/g20-hesabi",
        { bar: true, botRule: true, h: 34, lf: '700 12.5px "Libre Caslon Text",Georgia,serif', lc: "#111317", rf: "500 9.5px Inter,sans-serif", rc: "#464d56" }
      );
      const runHeadUrl = pdfTextCanvas(
        (en ? "G20 Public Finance" : "G20 Kamu Hesabı") + " · " + info.title,
        "mfgyatirim.github.io/g20-hesabi",
        { botRule: true, h: 20, lf: "600 9.5px Inter,sans-serif", lc: "#464d56", rf: "400 8.5px Inter,sans-serif", rc: "#646c79" }
      );
      const addRunningHeader = (p) => {
        if (p === 1) pdf.addImage(coverUrl, "PNG", M, 7, CW, 10.5);
        else pdf.addImage(runHeadUrl, "PNG", M, 7, CW, 6.2);
      };

      let page = 1, y = 20;
      addRunningHeader(1);

      const ignoreEl = (el) =>
        el && el.matches && el.matches(
          "#g20PdfOverlay,.topbar,.country-ribbon,.context-bar,.jump-strip,.meta-actions,.card-tools,.expand-btn,.expand-sub-bar,.expand-corner-btn,.search-box-wrap,.popover,.modal-backdrop,.expand-backdrop,.toast,.ic-print-header"
        );

      const cap = (el) =>
        window.html2canvas(el, {
          scale: 1.75,
          backgroundColor: "#ffffff",
          logging: false,
          useCORS: true,
          imageTimeout: 0,
          scrollX: 0,
          scrollY: 0,
          ignoreElements: ignoreEl,
        });

      const appRoot = document.getElementById("appRoot") || document.querySelector("main");
      const topKids = appRoot
        ? [...appRoot.children].filter((el) => el.offsetHeight >= 4 && !ignoreEl(el))
        : [];

      const units = [];
      for (const el of topKids) {
        if (el.matches(".grid-2, .grid-3")) {
          const cards = [...el.children].filter((c) => c.offsetHeight >= 4 && !ignoreEl(c));
          cards.forEach((c, idx) => units.push({ els: [c], gap: idx === cards.length - 1 ? 4 : 3.5 }));
        } else if (el.matches(".grid-4")) {
          const estHmm = (el.offsetHeight / Math.max(el.offsetWidth, 1)) * CW;
          if (estHmm <= UH - 6) {
            units.push({ els: [el], gap: 4 });
          } else {
            const cards = [...el.children].filter((c) => c.offsetHeight >= 4 && !ignoreEl(c));
            cards.forEach((c, idx) => units.push({ els: [c], gap: idx === cards.length - 1 ? 4 : 3 }));
          }
        } else {
          units.push({ els: [el], gap: 4 });
        }
      }

      for (let idx = 0; idx < units.length; idx++) {
        if (cancelled) return;
        setProg(
          10 + (idx / Math.max(units.length, 1)) * 82,
          en ? "Rendering section " + (idx + 1) + " / " + units.length + "…" : "Bölüm " + (idx + 1) + " / " + units.length + " hazırlanıyor…"
        );
        await new Promise((r) => setTimeout(r, 16));
        const u = units[idx];
        const canvases = [];
        for (const el of u.els) {
          if (cancelled) return;
          canvases.push(await cap(el));
        }
        const items = canvases.map((cv) => {
          const k = CW / cv.width;
          return { cv, k, hmm: cv.height * k };
        });
        const totalH = items.reduce((a, it) => a + it.hmm, 0) + (items.length - 1) * 1.8;

        if (totalH > PH - BOT - y && totalH <= UH) {
          pdf.addPage();
          page++;
          addRunningHeader(page);
          y = TOP;
        }

        for (let j = 0; j < items.length; j++) {
          const { cv, k, hmm } = items[j];
          if (hmm <= PH - BOT - y) {
            pdf.addImage(cv.toDataURL("image/png"), "PNG", M, y, CW, hmm, undefined, "FAST");
            y += hmm + 1.8;
            continue;
          }
          if (hmm <= UH) {
            pdf.addPage();
            page++;
            addRunningHeader(page);
            y = TOP;
            pdf.addImage(cv.toDataURL("image/png"), "PNG", M, y, CW, hmm, undefined, "FAST");
            y += hmm + 1.8;
            continue;
          }
          let off = 0;
          while (off < cv.height) {
            let room = PH - BOT - y;
            if (room < 35) {
              pdf.addPage();
              page++;
              addRunningHeader(page);
              y = TOP;
              room = UH;
            }
            const ph = Math.min(cv.height - off, Math.floor(room / k));
            const c = document.createElement("canvas");
            c.width = cv.width;
            c.height = ph;
            const cx = c.getContext("2d");
            cx.fillStyle = "#ffffff";
            cx.fillRect(0, 0, c.width, ph);
            cx.drawImage(cv, 0, off, cv.width, ph, 0, 0, cv.width, ph);
            pdf.addImage(c.toDataURL("image/png"), "PNG", M, y, CW, ph * k, undefined, "FAST");
            y += ph * k + 1.8;
            off += ph;
            if (off < cv.height) {
              pdf.addPage();
              page++;
              addRunningHeader(page);
              y = TOP;
            }
          }
        }
        y += u.gap;
      }

      if (cancelled) return;
      setProg(96, en ? "Adding page numbers…" : "Sayfa numaraları ekleniyor…");
      const totalPages = pdf.getNumberOfPages();
      const footLeft = en
        ? "G20 Public Finance · Audited primary-source observatory"
        : "G20 Kamu Hesabı · Birincil kaynaklı gözlemevi";
      for (let p = 1; p <= totalPages; p++) {
        pdf.setPage(p);
        const footRight = (en ? "Page " : "Sayfa ") + p + " / " + totalPages + " · " + ds;
        const footUrl = pdfTextCanvas(footLeft, footRight, {
          topRule: true, h: 20, lf: "400 9px Inter,sans-serif", lc: "#5d636b", rf: "500 9px Inter,sans-serif", rc: "#464d56",
        });
        pdf.addImage(footUrl, "PNG", M, PH - 10.5, CW, 6);
      }

      setProg(100, en ? "Starting download…" : "İndirme başlatılıyor…");
      const fn = "g20-hesabi-" + info.slug + "-" + iso + ".pdf";
      await saveBlob(fn, pdf.output("blob"));
    } catch (e) {
      console.warn("G20Pdf error:", e);
      btn.textContent = en ? "PDF failed, try again" : "PDF oluşturulamadı, tekrar deneyin";
      setTimeout(() => { btn.textContent = t0; }, 3500);
    } finally {
      styleKeep.forEach(([e, s]) => e.setAttribute("style", s));
      keep.forEach(([e, at, v]) => (v == null ? e.removeAttribute(at) : e.setAttribute(at, v)));
      root.classList.remove("pdf-export");
      if (oldThm) root.dataset.theme = oldThm;
      else delete root.dataset.theme;
      root.style.colorScheme = oldCS;
      window.scrollTo(0, oldY);
      ov.remove();
      if (!btn.textContent.includes("failed") && !btn.textContent.includes("oluşturulamadı")) {
        btn.textContent = t0;
      }
      btn._busy = 0;
    }
  };

  window.G20Pdf = { download };
})();
