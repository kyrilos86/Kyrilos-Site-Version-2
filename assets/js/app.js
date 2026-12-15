/* =====================================================================
   app.js — renders the page, switches language and starts the effects.
   ===================================================================== */
(function (KA) {
  "use strict";
  const { $, L, U, P, D, PAGE, root, fx: FX } = KA;
  const app = document.getElementById("app");

  function seo() {
    document.title = D ? `${L(D.title)} · ${P.name}` : P.name;
    const desc = D ? L(D.tagline) : L(P.intro);
    let m = $('meta[name="description"]');
    if (!m) { m = document.createElement("meta"); m.name = "description"; document.head.appendChild(m); }
    m.content = desc;

    // structured data so search engines understand who this is
    let ld = $("#ld-person");
    if (!ld) { ld = document.createElement("script"); ld.type = "application/ld+json"; ld.id = "ld-person"; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "Person",
      name: P.fullName, email: `mailto:${P.contact.email}`,
      jobTitle: KA.KEYS.map((k) => KA.SITE.skills[k].title.en).join(", "),
      address: { "@type": "PostalAddress", addressLocality: L(P.location) },
      url: P.siteUrl || undefined,
      sameAs: (P.socials || []).map((s) => s.url),
    });
  }

  let waObs;
  function waFloat() {
    let a = $(".wa-float");
    if (!a) { a = document.createElement("a"); a.className = "wa-float"; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); }
    a.href = KA.ui.waLink(D && L(D.title));
    a.setAttribute("aria-label", U("chatWa"));
    a.innerHTML = `${KA.icon.chat}<span>${KA.esc(U("chatWa"))}</span>`;
    // hide the floating button while the contact section is on screen (it already has the same button)
    const c = $("#contact");
    if (c && "IntersectionObserver" in window) { if (waObs) waObs.disconnect(); waObs = new IntersectionObserver(([e]) => a.classList.toggle("is-hidden", e.isIntersecting), { threshold: 0.35 }); waObs.observe(c); }
  }

  /** download the images the page will show first (capped at 900 ms), so the cards appear together instead of one by one */
  function preload() {
    const list = [P.photo, D && D.cover].concat((D ? D.projects : KA.KEYS.map((k) => KA.skill(k))).map((x) => x && x.cover));
    const loads = [...new Set(list.filter((u) => typeof u === "string" && u))].map((u) => new Promise((ok) => { const i = new Image(); i.onload = i.onerror = ok; i.src = u; }));
    return Promise.race([Promise.all(loads), new Promise((ok) => setTimeout(ok, 1800))]);
  }

  /** after the page is shown, quietly download every other picture of the site so scrolling never shows an image half-loaded */
  function warm() {
    // only the card covers, only on a good connection, only when the browser is idle: the full galleries load when opened
    const c = navigator.connection || {};
    if (c.saveData || /(^|-)2g$/.test(c.effectiveType || "")) return;
    const urls = new Set(), add = (v) => { if (typeof v === "string" && /\.(webp|jpe?g|png)$/i.test(v)) urls.add(v); };
    ((window.SITE && SITE.projects) || []).forEach((x) => x && add(x.cover));
    Object.values((window.SITE && SITE.skills) || {}).forEach((x) => x && add(x.cover));
    const q = [...urls]; const next = () => { const u = q.shift(); if (!u) return; const i = new Image(); i.onload = i.onerror = next; i.src = u; };
    const go = () => { next(); next(); };
    if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 4000 }); else setTimeout(go, 1500);
  }

  /** fade each image in when it has loaded (or at once if it is cached) */
  function reveal() {
    document.querySelectorAll(".cover-img, .p-collage, .me img").forEach((im) => {
      const on = () => im.classList.add("is-loaded");
      // a photo that fails to load is removed instead of showing a broken-image box
      const gone = () => { const f = im.closest(".me"); if (f) f.remove(); else on(); };
      if (im.complete && im.naturalWidth) on(); else if (im.complete) gone(); else { im.addEventListener("load", on, { once: true }); im.addEventListener("error", gone, { once: true }); }
    });
  }

  function render() {
    root.lang = KA.lang;
    root.dir = KA.lang === "ar" ? "rtl" : "ltr";
    seo();
    app.innerHTML = PAGE === "home" ? KA.pages.home() : KA.pages.skill();

    FX.portal(); FX.decks(); FX.reveals(); FX.rotator(); FX.follow(); FX.copyButtons(); FX.activeNav();
    waFloat(); reveal();
    if (KA.theme) KA.theme.apply();
    if (KA.guestbook) KA.guestbook.mount();

    $("[data-lang-btn]").addEventListener("click", () => {
      KA.setLang(KA.lang === "ar" ? "en" : "ar");
      app.classList.add("is-switching");
      setTimeout(() => { const y = scrollY; render(); scrollTo(0, y); app.classList.remove("is-switching"); }, 260);
    });
  }

  document.body.classList.add(PAGE === "home" ? "home" : "skill-page", `${PAGE}-page`);

  KA.lightbox.build(); FX.backdrop(); FX.shots(); FX.navScroll(); FX.menu(); FX.clocks(); FX.pageTransitions();
  preload().then(() => {
  render();
  // the page is built by script, so jump to a #brand link once it exists
  const jump = location.hash.slice(1) && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (jump) jump.scrollIntoView();
  warm();
  // the opening screen (inline in every page) fades away once the page is built
  const boot = document.getElementById("boot");
  if (boot) setTimeout(() => { boot.classList.add("done"); setTimeout(() => boot.remove(), 1100); }, Math.max(0, 1100 - performance.now())); // the orange screen stays at least a moment, then slides up
  });
})(window.KA);
