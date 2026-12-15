/* =====================================================================
   fx/effects.js — motion and interaction. Each function is independent;
   app.js decides which ones run.
   Rule of thumb used everywhere:
     • things bound to SCROLL POSITION (portal, drift) play both ways;
     • entry reveals fire once and never un-reveal;
     • with reduced motion, or without JS, the page is simply the finished page.
   ===================================================================== */
(function (KA) {
  "use strict";
  const { $, $$ } = KA;
  const FX = (KA.fx = {});
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => 1 - Math.pow(1 - t, 3);

  /* once per page load ------------------------------------------------ */

  FX.navScroll = () => {
    const bar = document.createElement("div"); bar.className = "progress"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar);
    const onScroll = () => {
      const n = $(".nav"); if (n) n.classList.toggle("is-scrolled", scrollY > 30);
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  };

  /** mobile menu: one delegated listener, so it survives a language switch */
  FX.menu = () => {
    const set = (open) => {
      const n = $(".nav"), b = $("[data-menu]");
      if (!n || !b) return;
      n.classList.toggle("is-open", open); b.setAttribute("aria-expanded", String(open));
      document.documentElement.classList.toggle("menu-open", open);
    };
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-menu]")) set(!$(".nav").classList.contains("is-open"));
      else if (e.target.closest(".nav-panel a")) set(false);
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
    addEventListener("resize", () => { if (innerWidth > 900) set(false); });
  };

  /** the living background: a slowly turning vortex image behind everything (pure CSS motion) */
  FX.backdrop = () => {
    if (document.getElementById("backdrop")) return;
    const d = document.createElement("div"); d.id = "backdrop"; d.setAttribute("aria-hidden", "true");
    d.innerHTML = '<img class="bd-a" src="assets/images/nebula.webp" alt="" draggable="false">';
    // optional looping video (content/profile.js → heroVideo). It fades in only once it really plays, so the artwork is the fallback.
    const src = (KA.P || (window.SITE && SITE.profile) || {}).heroVideo;
    // the moving background is skipped on phones, small screens, low-memory devices and data-saver mode: a still picture scrolls far smoother
    const c = navigator.connection || {};
    const light = innerWidth <= 900 || c.saveData || (navigator.deviceMemory && navigator.deviceMemory <= 4) || /(^|-)2g$|3g/.test(c.effectiveType || "");
    if (src && !light) {
      const v = document.createElement("video");
      v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.preload = "auto"; v.setAttribute("aria-hidden", "true");
      v.addEventListener("playing", () => { v.classList.add("on"); v.playbackRate = 0.5; d.classList.add("has-video"); });
      v.addEventListener("error", () => v.remove());
      v.src = src; d.insertBefore(v, d.firstChild);
      const pl = v.play(); if (pl && pl.catch) pl.catch(() => {});
    }
    document.body.insertBefore(d, document.body.firstChild);
  };

  FX.clocks = () => setInterval(() => $$("[data-clock]").forEach((el) => { el.textContent = KA.time.clock(); }), 1000);

  /** fade out before following a link to another page of the site */
  FX.pageTransitions = () => {
    const veil = document.createElement("div");
    veil.className = "veil"; veil.setAttribute("aria-hidden", "true");
    document.body.appendChild(veil);
    requestAnimationFrame(() => veil.classList.add("off"));
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      const href = a.getAttribute("href");
      if (!/^[\w-]+\.html(\?|#|$)/.test(href) || !KA.motion) return;
      e.preventDefault();
      veil.classList.remove("off");
      setTimeout(() => { location.href = href; }, 360);
    });
    addEventListener("pageshow", (e) => { if (e.persisted) veil.classList.add("off"); });
  };

  /* after every render ------------------------------------------------ */

  /** all-brands page: a click on a design opens that brand's gallery at that design (one delegated listener) */
  FX.shots = () => {
    // a CV button shows the pages right here (works where PDFs cannot be opened); the PDF itself stays one click away in the caption
    document.addEventListener("click", (e) => {
      const c = e.target.closest && e.target.closest("[data-cv]");
      const cv = c && (KA.P.cvs || [])[+c.dataset.cv];
      if (!cv || !cv.pages || !cv.pages.length) return;
      e.preventDefault();
      KA.lightbox.open({ title: cv.label, images: cv.pages, link: cv.file, linkLabel: KA.U("pdf") }, 0);
    });
    document.addEventListener("click", (e) => {
      const b = e.target.closest && e.target.closest("[data-shot]");
      if (!b || !KA.brandItems) return;
      KA.lightbox.open(KA.brandItems[+b.dataset.brand], 0, +b.dataset.shot);
    });
  };

  /** entry reveals: fire once, never reverse */
  FX.reveals = () => {
    if (!KA.motion || !("IntersectionObserver" in window)) return;
    KA.root.classList.add("js-reveal");
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$("[data-count]", e.target).forEach(countUp);
      io.unobserve(e.target);
    }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach((el) => io.observe(el));
  };

  function countUp(el) {
    const m = el.dataset.count.match(/^([\d.]+)(.*)$/); if (!m) return;
    const end = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / 1400, 1);
      el.textContent = (end * (1 - Math.pow(1 - k, 4))).toFixed(dec) + m[2];
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  let rotTimer;
  FX.rotator = () => {
    clearInterval(rotTimer);
    const spans = $$("[data-rotator] span"); if (spans.length < 2 || !KA.motion) return;
    let i = 0;
    rotTimer = setInterval(() => {
      spans[i].classList.remove("on"); i = (i + 1) % spans.length; spans[i].classList.add("on");
    }, 2400);
  };

  /** The portal: panels part, image settles, title grows + tightens + splits.
      Every value is computed from scroll position, so it reverses by itself. */
  let portalHandler;
  FX.portal = () => {
    if (portalHandler) removeEventListener("scroll", portalHandler);
    const root = $("[data-portal]"); if (!root) return;
    const g = (n) => $(`[data-p="${n}"]`, root);
    const el = { img: g("img"), left: g("left"), right: g("right"), title: g("title"), h1: g("h1"), h2: g("h2"), sub: g("sub") };
    const rtl = KA.root.dir === "rtl", latin = el.title.classList.contains("latin");
    const sign = rtl && !latin ? -1 : 1;           // Arabic title: the first word sits on the right
    const tighten = !(KA.lang === "ar" && !latin); // Arabic letters must keep touching

    // the title never wider than the screen: shrink the font when a long Arabic title would be cut
    let stackedMode = false;
    const fit = () => {
      el.title.style.fontSize = "";
      stackedMode = getComputedStyle(el.title).flexDirection === "column";
      let size = parseFloat(getComputedStyle(el.title).fontSize);
      const split = document.documentElement.dataset.page !== "home" && innerWidth > 900;   // skill pages: title on one side, picture card on the other
      const max = getComputedStyle(el.title).flexDirection === "column" ? (split ? innerWidth * 0.46 : innerWidth - 2 * parseFloat(getComputedStyle(el.title).paddingLeft || 0)) : innerWidth * 0.86;
      if (stackedMode) {                       // never taller than a quarter of the screen each side of the middle
        const lhCs = getComputedStyle(el.title), lh = (parseFloat(lhCs.lineHeight) / parseFloat(lhCs.fontSize)) || 1;
        const cap = innerHeight * (innerHeight < 720 && innerWidth > 700 ? 0.175 : 0.215) / lh;
        if (size > cap) { size = cap; el.title.style.fontSize = `${size.toFixed(1)}px`; }
      }
      for (let i = 0; i < 4; i++) {            // measure again after each shrink: wide Arabic fonts need more than one pass
        const cs = getComputedStyle(el.title), stacked = cs.flexDirection === "column";
        const w = stacked ? Math.max(el.h1.offsetWidth, el.h2.offsetWidth + parseFloat(getComputedStyle(el.h2).marginLeft || 0) + parseFloat(getComputedStyle(el.h2).marginRight || 0)) : el.h1.offsetWidth + el.h2.offsetWidth + size * 0.28;
        if (w <= max) break;
        size = size * max / w;
        el.title.style.fontSize = `${size.toFixed(1)}px`;
      }
      // the tagline always sits a clear gap below the title, whatever size the title ended up at
      el.sub.style.top = `calc(50% + ${(size * (getComputedStyle(el.title).flexDirection === "column" ? ((parseFloat(getComputedStyle(el.title).lineHeight) / parseFloat(getComputedStyle(el.title).fontSize)) || 0.88) : 0.62) + 22).toFixed(0)}px)`;
    };
    const update = () => {
      const r = root.getBoundingClientRect(), span = Math.max(1, r.height - innerHeight);
      const p = clamp(-r.top / span), t = ease(clamp(p / 0.62));
      const w = el.left.offsetWidth;
      el.left.style.transform = `translate3d(${-t * (w + 4)}px,0,0)`;
      el.right.style.transform = `translate3d(${t * (w + 4)}px,0,0)`;
      el.img.style.transform = `scale(${1.05 - 0.05 * t})`;
      root.style.setProperty("--open", t.toFixed(3));   // the skills grow and rise to the middle as the panels part
      // title: grow while tightening, halves travel apart (about half their own width)
      const k = ease(p);
      el.title.style.transform = `scale(${1 + 0.3 * k})`;
      if (tighten && !stackedMode) el.title.style.letterSpacing = `${(-0.005 - 0.01 * k).toFixed(4)}em`;
      el.h1.style.transform = `translate3d(${-sign * k * el.h1.offsetWidth * 0.5}px,0,0)`;
      el.h2.style.transform = `translate3d(${sign * k * el.h2.offsetWidth * 0.5}px,0,0)`;
      el.sub.style.opacity = String(1 - clamp(p / 0.3));
      el.title.style.opacity = String(1 - clamp((p - 0.4) / 0.45)); // the halves fade as they part, so the drawings underneath are fully visible
    };
    portalHandler = () => requestAnimationFrame(update);
    addEventListener("scroll", portalHandler, { passive: true });
    addEventListener("resize", () => { fit(); portalHandler(); });
    fit(); update();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fit(); update(); });
  };

  /** the throwable card deck */
  FX.decks = () => {
    $$("[data-deck]").forEach((deck) => {
      const wrap = deck.parentElement, cards = $$(".card", deck), dots = $$(".deck-dots i", wrap);
      let order = cards.map((_, i) => i), drag = null, busy = false;
      const items = KA.deckItems || [];
      // a card either opens a project gallery or (on the home page) goes to that skill's page
      const open = (it) => { if (!it) return; if (it.href) location.href = it.href; else KA.lightbox.open(it.project, it.index); };

      const pose = (card, k, withMotion) => {
        card.style.transition = withMotion ? "transform .55s cubic-bezier(.2,.8,.2,1), opacity .4s" : "none";
        card.style.zIndex = String(cards.length - k);
        card.style.opacity = k > 3 ? "0" : "1";
        card.style.pointerEvents = k === 0 ? "auto" : "none";
        card.style.transform = `translate3d(${k * 14}px,${-k * 12}px,0) scale(${1 - k * 0.045}) rotate(${k * 1.8 * (k % 2 ? 1 : -1)}deg)`;
      };
      const layout = (m = true) => {
        order.forEach((ci, k) => pose(cards[ci], k, m));
        dots.forEach((d, i) => d.classList.toggle("on", i === order[0]));
      };
      const toss = (dir) => {
        if (busy) return; busy = true;
        const c = cards[order[0]], W = deck.offsetWidth;
        c.style.transition = "transform .5s cubic-bezier(.4,0,.2,1), opacity .5s";
        c.style.transform = `translate3d(${dir * W * 1.05}px,-30px,0) rotate(${dir * 24}deg)`;
        c.style.opacity = "0";
        setTimeout(() => { order.push(order.shift()); layout(true); busy = false; }, 420);
      };
      const back = () => { if (busy) return; order.unshift(order.pop()); cards[order[0]].style.transition = "none"; layout(true); };

      deck.addEventListener("pointerdown", (e) => {
        if (busy || e.target.closest("a")) return;
        drag = { x: e.clientX, y: e.clientY, dx: 0, moved: false };
        deck.setPointerCapture(e.pointerId);
        cards[order[0]].style.transition = "none";
      });
      deck.addEventListener("pointermove", (e) => {
        if (!drag) return;
        drag.dx = e.clientX - drag.x;
        if (Math.abs(drag.dx) > 6) drag.moved = true;
        cards[order[0]].style.transform = `translate3d(${drag.dx}px,${(e.clientY - drag.y) * 0.2}px,0) rotate(${drag.dx * 0.05}deg) scale(1.02)`;
      });
      const end = (e) => {
        if (!drag) return;
        const d = drag; drag = null;
        if (d.moved && Math.abs(d.dx) > deck.offsetWidth * 0.1) toss(d.dx > 0 ? 1 : -1);
        else if (d.moved) layout(true);
        else if (e.type === "pointerup") open(items[order[0]]);
      };
      deck.addEventListener("pointerup", end);
      deck.addEventListener("pointercancel", end);
      deck.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); toss(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); back(); }
        if (e.key === "Enter") open(items[order[0]]);
      });
      $("[data-deck-next]", wrap).addEventListener("click", () => toss(-1));
      $("[data-deck-prev]", wrap).addEventListener("click", back);
      layout(false);
    });
  };

  /** a dot follows your scroll down a list; the row it is level with lights up. Position comes from scroll, so it reverses by itself. */
  let followHandler;
  FX.follow = () => {
    if (followHandler) removeEventListener("scroll", followHandler);
    const lists = $$(".rows"); if (!lists.length || !KA.motion) return;
    lists.forEach((l) => { if (!$(".follow-dot", l)) { const d = document.createElement("i"); d.className = "follow-dot"; d.setAttribute("aria-hidden", "true"); l.prepend(d); } });
    const update = () => lists.forEach((l) => {
      const r = l.getBoundingClientRect(), lis = $$("li", l);
      const y = clamp((innerHeight * 0.5 - r.top) / Math.max(1, r.height)) * r.height;
      $(".follow-dot", l).style.top = `${y}px`;
      lis.forEach((li) => { const t = li.offsetTop; li.classList.toggle("is-current", y >= t && y < t + li.offsetHeight); });
    });
    followHandler = () => requestAnimationFrame(update);
    addEventListener("scroll", followHandler, { passive: true }); addEventListener("resize", followHandler);
    update();
  };

  FX.copyButtons = () => {
    $$("[data-copy-btn]").forEach((b) => b.addEventListener("click", () => {
      const el = $("[data-copy]", b.parentElement);
      KA.copy(el.textContent.trim(), el, KA.U("copied"));
    }));
  };

  /** highlights the nav link of the section on screen */
  let navIO;
  FX.activeNav = () => {
    if (navIO) navIO.disconnect();
    if (!("IntersectionObserver" in window)) return;
    const links = $$("[data-nav]");
    navIO = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((a) => { const s = document.getElementById(a.dataset.nav); if (s) navIO.observe(s); });
  };
})(window.KA);
