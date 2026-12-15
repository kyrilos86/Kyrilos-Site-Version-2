/* =====================================================================
   fx/theme.js — the v2 motion layer: grain, orange cursor, magnetic buttons, the hero art that turns with scroll,
   and a short minimum time for the opening screen. Everything is skipped with reduced motion or on touch screens.
   ===================================================================== */
(function (KA) {
  "use strict";
  const { $, $$ } = KA;
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const fine = !!(window.matchMedia && matchMedia("(pointer: fine)").matches);
  let cursor = null, bound = false, scrollHandler = null;

  const grain = () => { if (!$(".noise")) { const n = document.createElement("div"); n.className = "noise"; n.setAttribute("aria-hidden", "true"); document.body.appendChild(n); } };

  const pointer = () => {
    if (!fine || reduce) return;
    if (!cursor) {
      cursor = document.createElement("div"); cursor.className = "cursor"; cursor.setAttribute("aria-hidden", "true"); cursor.style.opacity = "0"; document.body.appendChild(cursor);
      document.documentElement.classList.add("has-cursor");
      addEventListener("pointermove", (e) => { cursor.style.opacity = "1"; cursor.style.left = e.clientX + "px"; cursor.style.top = e.clientY + "px"; }, { passive: true });
      document.addEventListener("pointerover", (e) => cursor.classList.toggle("cursor-active", !!(e.target.closest && e.target.closest("a,button,.card,[data-shot]"))));
      document.addEventListener("mouseleave", () => { cursor.style.opacity = "0"; });
    }
  };

  /** buttons lean a little towards the pointer */
  const magnets = () => {
    if (!fine || reduce) return;
    $$(".pill, .btn, .lang-btn, .to-top, .wa-float").forEach((el) => {
      if (el.dataset.mag) return; el.dataset.mag = "1"; el.classList.add("magnetic");
      el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.14}px, ${(e.clientY - r.top - r.height / 2) * 0.14}px)`; });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  };

  /** the orange shape turns and shrinks while the hero scrolls away */
  const spin = () => {
    if (scrollHandler) removeEventListener("scroll", scrollHandler);
    const art = $(".hero-art"), root = $("[data-portal]"); if (!art || !root || reduce) return;
    scrollHandler = () => requestAnimationFrame(() => {
      const r = root.getBoundingClientRect(), span = Math.max(1, r.height - innerHeight);
      art.style.setProperty("--spin", Math.min(1, Math.max(0, -r.top / span)).toFixed(3));
    });
    addEventListener("scroll", scrollHandler, { passive: true }); scrollHandler();
  };

  KA.theme = { apply() { grain(); pointer(); magnets(); spin(); }, reduce };
})(window.KA);
