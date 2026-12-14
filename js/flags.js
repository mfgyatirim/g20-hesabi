/* Crisp inline SVG flags for all 20 G20 entities (zero OS emoji fallback issues on Windows) */
(function () {
  "use strict";

  const F = {
    USA: `<rect width="24" height="16" fill="#fff"/><g fill="#b22234"><rect y="0" width="24" height="1.3"/><rect y="2.5" width="24" height="1.3"/><rect y="5" width="24" height="1.3"/><rect y="7.5" width="24" height="1.3"/><rect y="10" width="24" height="1.3"/><rect y="12.5" width="24" height="1.3"/><rect y="14.7" width="24" height="1.3"/></g><rect width="10.5" height="8.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="2" cy="2" r="0.6"/><circle cx="4.5" cy="2" r="0.6"/><circle cx="7" cy="2" r="0.6"/><circle cx="9" cy="2" r="0.6"/><circle cx="3.2" cy="4.4" r="0.6"/><circle cx="5.8" cy="4.4" r="0.6"/><circle cx="8.2" cy="4.4" r="0.6"/><circle cx="2" cy="6.8" r="0.6"/><circle cx="4.5" cy="6.8" r="0.6"/><circle cx="7" cy="6.8" r="0.6"/><circle cx="9" cy="6.8" r="0.6"/></g>`,
    CHN: `<rect width="24" height="16" fill="#de2910"/><polygon points="5,2.6 5.7,4.7 7.9,4.7 6.1,6 6.8,8.1 5,6.8 3.2,8.1 3.9,6 2.1,4.7 4.3,4.7" fill="#ffde00"/><g fill="#ffde00"><circle cx="9.6" cy="2.6" r="0.7"/><circle cx="10.8" cy="4.4" r="0.7"/><circle cx="10.8" cy="6.6" r="0.7"/><circle cx="9.5" cy="8.4" r="0.7"/></g>`,
    EUN: `<rect width="24" height="16" fill="#003399"/><g fill="#ffcc00"><circle cx="12" cy="3.2" r="0.8"/><circle cx="14.4" cy="3.8" r="0.8"/><circle cx="16.2" cy="5.6" r="0.8"/><circle cx="16.8" cy="8" r="0.8"/><circle cx="16.2" cy="10.4" r="0.8"/><circle cx="14.4" cy="12.2" r="0.8"/><circle cx="12" cy="12.8" r="0.8"/><circle cx="9.6" cy="12.2" r="0.8"/><circle cx="7.8" cy="10.4" r="0.8"/><circle cx="7.2" cy="8" r="0.8"/><circle cx="7.8" cy="5.6" r="0.8"/><circle cx="9.6" cy="3.8" r="0.8"/></g>`,
    DEU: `<rect width="24" height="5.35" fill="#111"/><rect y="5.35" width="24" height="5.35" fill="#dd0000"/><rect y="10.7" width="24" height="5.3" fill="#ffce00"/>`,
    JPN: `<rect width="24" height="16" fill="#fff"/><circle cx="12" cy="8" r="4.5" fill="#bc002d"/>`,
    IND: `<rect width="24" height="5.35" fill="#ff9933"/><rect y="5.35" width="24" height="5.35" fill="#fff"/><rect y="10.7" width="24" height="5.3" fill="#138808"/><circle cx="12" cy="8" r="2.1" fill="none" stroke="#000080" stroke-width="0.7"/><circle cx="12" cy="8" r="0.6" fill="#000080"/>`,
    GBR: `<rect width="24" height="16" fill="#012169"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#fff" stroke-width="3"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#c8102e" stroke-width="1.4"/><path d="M12,0 V16 M0,8 H24" stroke="#fff" stroke-width="4.5"/><path d="M12,0 V16 M0,8 H24" stroke="#c8102e" stroke-width="2.5"/>`,
    FRA: `<rect width="8" height="16" fill="#002395"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#ed2939"/>`,
    ITA: `<rect width="8" height="16" fill="#009246"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#ce2b37"/>`,
    CAN: `<rect width="6" height="16" fill="#d80621"/><rect x="6" width="12" height="16" fill="#fff"/><rect x="18" width="6" height="16" fill="#d80621"/><path d="M12,3.3 L13,6 L15.2,5.6 L14,7.8 L15.6,9 L13.4,9.8 L13.6,11.2 L12.3,10.7 L12.3,13 L11.7,13 L11.7,10.7 L10.4,11.2 L10.6,9.8 L8.4,9 L10,7.8 L8.8,5.6 L11,6 Z" fill="#d80621"/>`,
    BRA: `<rect width="24" height="16" fill="#009c3b"/><polygon points="12,2 21.5,8 12,14 2.5,8" fill="#ffdf00"/><circle cx="12" cy="8" r="3.4" fill="#002776"/><path d="M8.9,7.3 Q12,6.4 15.2,8.7" fill="none" stroke="#fff" stroke-width="0.9"/>`,
    KOR: `<rect width="24" height="16" fill="#fff"/><circle cx="12" cy="8" r="3.8" fill="#cd2e3a"/><path d="M8.2,8 A3.8,3.8 0 0,0 15.8,8 A1.9,1.9 0 0,0 12,8 A1.9,1.9 0 0,1 8.2,8 Z" fill="#0047a0"/><g stroke="#111" stroke-width="0.9"><line x1="4" y1="4.5" x2="6.5" y2="2.5"/><line x1="5" y1="5.6" x2="7.5" y2="3.6"/><line x1="17.5" y1="2.5" x2="20" y2="4.5"/><line x1="16.5" y1="3.6" x2="19" y2="5.6"/><line x1="4" y1="11.5" x2="6.5" y2="13.5"/><line x1="17.5" y1="13.5" x2="20" y2="11.5"/></g>`,
    MEX: `<rect width="8" height="16" fill="#006847"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#ce1126"/><circle cx="12" cy="8" r="2.1" fill="#8b5a2b"/>`,
    AUS: `<rect width="24" height="16" fill="#012169"/><g><path d="M0,0 L11,7.5 M11,0 L0,7.5" stroke="#fff" stroke-width="1.5"/><path d="M0,0 L11,7.5 M11,0 L0,7.5" stroke="#c8102e" stroke-width="0.7"/><path d="M5.5,0 V7.5 M0,3.75 H11" stroke="#fff" stroke-width="2.2"/><path d="M5.5,0 V7.5 M0,3.75 H11" stroke="#c8102e" stroke-width="1.2"/></g><g fill="#fff"><circle cx="5.5" cy="12" r="1.4"/><circle cx="17.5" cy="4" r="0.9"/><circle cx="20.5" cy="7" r="0.9"/><circle cx="15.5" cy="8.2" r="0.9"/><circle cx="18" cy="12.2" r="1.1"/></g>`,
    RUS: `<rect width="24" height="5.35" fill="#fff"/><rect y="5.35" width="24" height="5.35" fill="#0039a6"/><rect y="10.7" width="24" height="5.3" fill="#d52b1e"/>`,
    TUR: `<rect width="24" height="16" fill="#e30a17"/><circle cx="10.2" cy="8" r="4.1" fill="#fff"/><circle cx="11.4" cy="8" r="3.3" fill="#e30a17"/><polygon points="15.4,8 17.6,7.3 16.3,9.2 16.3,6.8 17.6,8.7" fill="#fff"/>`,
    IDN: `<rect width="24" height="8" fill="#ce1126"/><rect y="8" width="24" height="8" fill="#fff"/>`,
    SAU: `<rect width="24" height="16" fill="#006c35"/><line x1="6" y1="11.2" x2="18" y2="11.2" stroke="#fff" stroke-width="1.1"/><path d="M7,6.2 H17 M8.5,8.3 H15.5" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>`,
    ARG: `<rect width="24" height="5.35" fill="#74acdf"/><rect y="5.35" width="24" height="5.35" fill="#fff"/><rect y="10.7" width="24" height="5.3" fill="#74acdf"/><circle cx="12" cy="8" r="1.8" fill="#f6b40e"/>`,
    ZAF: `<rect width="24" height="5.5" fill="#e03c31"/><rect y="10.5" width="24" height="5.5" fill="#001489"/><rect y="5.5" width="24" height="5" fill="#fff"/><path d="M0,0 L10,8 L0,16 Z" fill="#111"/><path d="M0,1.5 L8.3,8 L0,14.5" fill="none" stroke="#ffb81c" stroke-width="1.3"/><path d="M0,0 L10.5,8 L0,16 M10.5,8 H24" fill="none" stroke="#007749" stroke-width="3.2"/>`,
    POL: `<rect width="24" height="8" fill="#fff"/><rect y="8" width="24" height="8" fill="#dc143c"/>`,
    HUN: `<rect width="24" height="5.35" fill="#ce2939"/><rect y="5.35" width="24" height="5.35" fill="#fff"/><rect y="10.7" width="24" height="5.3" fill="#477050"/>`,
    ROU: `<rect width="8" height="16" fill="#002b7f"/><rect x="8" width="8" height="16" fill="#fcd116"/><rect x="16" width="8" height="16" fill="#ce1126"/>`,
    COL: `<rect width="24" height="8" fill="#fcd116"/><rect y="8" width="24" height="4" fill="#003893"/><rect y="12" width="24" height="4" fill="#ce1126"/>`,
    CHL: `<rect width="24" height="8" fill="#fff"/><rect y="8" width="24" height="8" fill="#d52b1e"/><rect width="8" height="8" fill="#0039a6"/><polygon points="4,2 4.6,3.8 6.4,3.8 5,4.9 5.5,6.6 4,5.6 2.5,6.6 3,4.9 1.6,3.8 3.4,3.8" fill="#fff"/>`,
    PHL: `<rect width="24" height="8" fill="#0038a8"/><rect y="8" width="24" height="8" fill="#ce1126"/><polygon points="0,0 10.5,8 0,16" fill="#fff"/><circle cx="3.8" cy="8" r="1.7" fill="#fcd116"/>`,
    EGY: `<rect width="24" height="5.35" fill="#ce1126"/><rect y="5.35" width="24" height="5.35" fill="#fff"/><rect y="10.7" width="24" height="5.3" fill="#111"/><circle cx="12" cy="8" r="1.4" fill="#c09300"/>`
  };

  window.flagSvg = function (code, size = 18) {
    const h = Math.round((size * 2) / 3);
    const body = F[code] || `<rect width="24" height="16" fill="#94a3b8"/>`;
    return `<svg class="flag-svg" width="${size}" height="${h}" viewBox="0 0 24 16" aria-hidden="true">${body}</svg>`;
  };
})();
