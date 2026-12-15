/* =====================================================================
   core/kit.js — the shared namespace (window.KA), page context,
   small DOM helpers and the icon set. Loaded first by the engine.
   ===================================================================== */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  const root = document.documentElement;
  const P = SITE.profile;
  const KEYS = (P.skills || []).filter((k) => SITE.skills && SITE.skills[k]);

  // Each skill's project list is built from content/projects.js (one file for all work).
  KEYS.forEach((k) => {
    SITE.skills[k].projects = (SITE.projects || []).filter((p) => !p.hidden && [].concat(p.skill).indexOf(k) > -1);
  });
  const PAGE = root.dataset.page || "home";

  const KA = (window.KA = {
    SITE,
    P,                                   // profile
    KEYS,                                // skill keys in display order
    PAGE,                                // "home" or a skill key
    D: SITE.skills ? SITE.skills[PAGE] : undefined, // current skill (undefined on home)
    skill: (k) => SITE.skills[k],
    root,
    motion: !matchMedia("(prefers-reduced-motion: reduce)").matches,
    finePointer: matchMedia("(pointer: fine)").matches,
  });

  /* DOM helpers */
  KA.$ = (s, el = document) => el.querySelector(s);
  KA.$$ = (s, el = document) => [...el.querySelectorAll(s)];
  KA.esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  KA.pageUrl = (key) => `${key}.html`;

  /* storage that never throws (private mode, blocked cookies) */
  KA.store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } },
  };

  /* small notice at the bottom of the screen */
  KA.toast = (msg) => {
    let t = KA.$(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("on");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 2200);
  };

  /* copy with a fallback that selects the text */
  KA.copy = async (text, el, doneMsg) => {
    try { await navigator.clipboard.writeText(text); KA.toast(doneMsg); }
    catch (e) {
      const r = document.createRange(); r.selectNodeContents(el);
      const s = getSelection(); s.removeAllRanges(); s.addRange(r); KA.toast("Ctrl + C");
    }
  };

  /* icons (inline SVG, inherit currentColor) */
  const svg = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  KA.icon = {
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    out: svg('<path d="M7 17L17 7M9 7h8v8"/>', 'width="12" height="12"'),
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    left: svg('<path d="M15 6l-6 6 6 6"/>'),
    right: svg('<path d="M9 6l6 6-6 6"/>'),
    up: svg('<path d="M12 19V5M6 11l6-6 6 6"/>', 'width="14" height="14"'),
    spark: svg('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),
    chat: svg('<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.5A8.4 8.4 0 1 1 21 11.5z"/>'),
  };
})();
