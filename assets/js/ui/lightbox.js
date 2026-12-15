/* =====================================================================
   ui/lightbox.js — opens a project: image, gallery, video, YouTube, Vimeo.
   ===================================================================== */
(function (KA) {
  "use strict";
  const { $, esc, L, U, icon: I } = KA;
  const LB = { el: null, items: [], idx: 0, title: "", link: "", lastFocus: null, timer: 0 };

  function build() {
    const el = document.createElement("div");
    el.className = "lightbox";
    el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Project");
    el.innerHTML = `<div class="lb-inner"><div class="lb-stage"></div><p class="lb-caption"></p></div>
      <button class="lb-btn lb-close" type="button" aria-label="Close">${I.close}</button>
      <button class="lb-btn lb-prev" type="button" aria-label="Previous">${I.left}</button>
      <button class="lb-btn lb-next" type="button" aria-label="Next">${I.right}</button>`;
    document.body.appendChild(el);
    el.addEventListener("click", (e) => { if (e.target === el || e.target.closest(".lb-close")) close(); });
    // PDF links: inside the Claude viewer a plain link cannot download, so offer the file through its "downloads" capability when present
    el.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href$=".pdf"]');
      if (!a || !window.claude || !window.claude.use) return;
      e.preventDefault();
      const href = a.getAttribute("href");
      const fallback = () => { window.open(href, "_blank", "noopener"); };
      window.claude.use("downloads").then((d) => {
        if (!d) return fallback();
        return fetch(href).then((r) => r.blob()).then((blob) => d.save({ filename: decodeURIComponent(href.split("/").pop()), data: blob }));
      }).catch((err) => { if (!err || !/declined|rate_limited/.test(err.code || "")) fallback(); });
    });
    $(".lb-prev", el).addEventListener("click", () => step(-1));
    $(".lb-next", el).addEventListener("click", () => step(1));
    addEventListener("keydown", (e) => {
      if (!el.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "Tab") {                       // keep keyboard focus inside the open viewer
        const f = [...el.querySelectorAll("button:not([hidden]), a[href], iframe")].filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (!el.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    LB.el = el;
  }

  /** one entry of  videos: [...]  → a lightbox item. Accepts a YouTube / Vimeo link or ID, or a file path. */
  function videoItem(v) {
    if (v && typeof v === "object") return Object.assign(videoItem(v.src), { label: L(v.title), href: /^https?:/.test(String(v.src)) ? String(v.src) : "" }); // { src, title: {en, ar} }
    v = String(v).trim();
    const pl = v.match(/youtube\.com\/playlist\?(?:[^#]*&)?list=([\w-]+)/);
    if (pl) return { kind: "frame", href: v, src: `https://www.youtube-nocookie.com/embed/videoseries?list=${pl[1]}&autoplay=1&rel=0` };
    const yt = v.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/) || v.match(/^([\w-]{11})$/);
    if (yt) return { kind: "frame", href: /^https?:/.test(v) ? v : "", tall: /\/shorts\//.test(v), src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0` };
    const vm = v.match(/vimeo\.com\/(?:video\/)?(\d+)/) || v.match(/^(\d{6,})$/);
    if (vm) return { kind: "frame", src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1` };
    return { kind: "video", src: encodeURI(v) };
  }

  function itemsFor(p, i) {
    if (p.videos && p.videos.length) return p.videos.map(videoItem);
    if (p.youtube) return [{ kind: "frame", src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(p.youtube)}?autoplay=1&rel=0` }];
    if (p.vimeo) return [{ kind: "frame", src: `https://player.vimeo.com/video/${encodeURIComponent(p.vimeo)}?autoplay=1` }];
    if (p.video) return [{ kind: "video", src: p.video }];
    if (p.images && p.images.length) return p.images.map((src) => ({ kind: "img", src }));
    if (p.cover) return [{ kind: "img", src: p.cover }];
    if (p.link || p.behance) return null; // nothing to preview: open the site instead
    return [{ kind: "html", html: `<div class="media lb-cover">${KA.ui.cover(p.skill, i)}</div>` }];
  }

  /** open an external page in a new tab through a real link (window.open is blocked in some viewers) */
  function go(url) {
    const a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    document.body.appendChild(a); a.click(); a.remove();
  }

  // a card image that cannot load is removed (the drawing underneath shows); in the viewer it becomes a link
  document.addEventListener("error", (e) => {
    const t = e.target;
    if (!t || t.tagName !== "IMG") return;
    if (t.classList.contains("cover-img")) t.remove();
    else if (t.closest && t.closest(".lb-stage")) t.replaceWith(Object.assign(document.createElement("p"), { className: "lb-fail", innerHTML: `<a href="${esc(LB.link || "#")}" target="_blank" rel="noopener">${U("visit")}</a>` }));
  }, true);

  function open(p, i, start = 0) {
    const items = itemsFor(p, i);
    if (!items) { go(p.link || p.behance); return; }
    clearTimeout(LB.timer);                         // a pending clean-up from a quick close must not wipe this one
    Object.assign(LB, { items, idx: Math.min(start, items.length - 1), title: L(p.title), link: p.link || p.behance || p.github, linkLabel: p.linkLabel, lastFocus: document.activeElement });
    render();
    LB.el.classList.add("open");
    $(".lb-close", LB.el).focus();
    document.body.style.overflow = "hidden";
  }

  function render() {
    const it = LB.items[LB.idx], stage = $(".lb-stage", LB.el);
    stage.innerHTML =
      it.kind === "img" ? `<img src="${esc(it.src)}" alt="${esc(LB.title)}" referrerpolicy="no-referrer">`
      : it.kind === "video" ? `<video src="${esc(it.src)}" controls autoplay playsinline></video>`
      : it.kind === "frame" ? `<iframe${it.tall ? ' class="tall"' : ""} src="${esc(it.src)}" allow="autoplay; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="${esc(LB.title)}"></iframe>`
      : it.html;
    const count = LB.items.length > 1 ? ` · ${LB.idx + 1} / ${LB.items.length}` : "";
    $(".lb-caption", LB.el).innerHTML = esc(LB.title) + (it.label ? ` · ${esc(it.label)}` : "") + count + (it.href ? ` · <a class="lb-yt" href="${esc(it.href)}" target="_blank" rel="noopener">${U("watchYt")} ↗</a>` : "") + (LB.link ? ` · <a href="${esc(LB.link)}" target="_blank" rel="noopener">${LB.linkLabel || U("visit")}</a>` : "");
    $(".lb-prev", LB.el).hidden = $(".lb-next", LB.el).hidden = LB.items.length < 2;
  }

  function step(n) { LB.idx = (LB.idx + n + LB.items.length) % LB.items.length; render(); }

  function close() {
    LB.el.classList.remove("open");
    document.body.style.overflow = "";
    LB.timer = setTimeout(() => { $(".lb-stage", LB.el).innerHTML = ""; }, 400);
    if (LB.lastFocus && LB.lastFocus.focus) LB.lastFocus.focus();
  }

  KA.lightbox = { build, open, close };
})(window.KA);
