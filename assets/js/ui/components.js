/* =====================================================================
   ui/components.js — reusable pieces of markup. Each function returns an
   HTML string built from the content files; none of them touch the DOM.
   ===================================================================== */
(function (KA) {
  "use strict";
  const { esc, L, U, P, PAGE, icon: I } = KA;
  const SITE = KA.SITE;
  const T = KA.time;
  const C = (KA.ui = {});

  /* ── small helpers ─────────────────────────────────────────────── */

  /** text with *stars* → the starred words in the accent colour */
  C.mark = (text) => esc(text).replace(/\*([^*]+)\*/g, '<em class="hl">$1</em>');
  /** the same text without the stars (titles, meta tags) */
  C.plain = (text) => String(text).replace(/\*/g, "");
  C.pad = (n) => String(n).padStart(2, "0");
  C.label = (text, extra = "") => `<span class="label reveal ${extra}">${text}</span>`;
  C.count = (n) => (n === 1 ? U("projectCount1") : U("projectsCount", { n }));

  C.waLink = (skillTitle) => {
    const msg = encodeURIComponent(U("waText", { skill: skillTitle || U("portfolio") }));
    return `https://wa.me/${esc(P.contact.whatsapp)}?text=${msg}`;
  };

  /* ── navigation ────────────────────────────────────────────────── */

  C.header = () => {
    const home = PAGE === "home";
    const links = home ? ["about", "work", "skills", "experience"] : ["about", "work", "services", "projects"];
    const words = { about: U("about"), work: U("work"), skills: U("skillsIndex"), experience: U("experience"), services: U("services"), projects: U("index") };
    const nav = links.map((id) => `<a href="#${id}" data-nav="${id}">${words[id]}</a>`).join("");
    // Skill pages: the wordmark is NOT a link, so visitors stay on that one page.
    const brand = `<span class="latin">${esc(P.name)}</span><i class="dot">.</i>`;
    const other = KA.lang === "ar" ? "en" : "ar";
    return `
      <a class="skip" href="#main">${U("skip")}</a>
      <header class="nav"><div class="wrap nav-bar">
        ${home ? `<a class="brand" href="#top">${brand}</a>` : `<div class="brand">${brand}</div>`}
        <nav class="nav-links" aria-label="Sections">${nav}</nav>
        <div class="nav-end">
          <button class="lang-btn" type="button" lang="${other}" data-lang-btn>${esc(U("langSwitch"))}</button>
          <a class="pill" href="#contact">${U("letsTalk")}</a>
          <button class="menu-btn" type="button" data-menu aria-expanded="false" aria-controls="navpanel" aria-label="${esc(U("menu"))}"><i></i><i></i></button>
        </div>
      </div>
      <div class="nav-panel" id="navpanel">${nav}<a href="#contact" data-nav="contact">${U("letsTalk")}</a></div></header>`;
  };

  /* ── portal hero ───────────────────────────────────────────────── */

  /** two-part title + panels that slide open on scroll (driven by FX.portal) */
  C.portal = ({ first, last, latin, sub, meta, scenes }) => {
    // a real photo if one is set in content/profile.js, otherwise the line illustrations
    const img = P.heroImage
      ? `<img class="p-img" src="${esc(P.heroImage)}" alt="" data-p="img">`
      : `<div class="p-img p-scenes${scenes && scenes.split("<figure").length === 2 ? " is-single" : ""}" data-p="img" aria-hidden="true">${scenes || ""}</div>`;
    return `
      <section class="portal" id="top" data-portal>
        <div class="stage">
          ${img}
          <div class="p-veil"></div>
          <div class="p-panel p-left" data-p="left"><span class="p-tag">${esc(meta.panelL)}</span></div>
          <div class="p-panel p-right" data-p="right"><span class="p-tag">${esc(meta.panelR)}</span></div>
          
          ${latin ? `<div class="hero-art" aria-hidden="true"><i class="orbit"></i><i class="orbit two"></i><div class="core"><span>${esc(first.charAt(0))}</span></div><div class="stamp">VISUAL<br>THINKER<br><small>EST. 2022</small></div></div>` : ""}
          <h1 class="p-title${latin ? " latin" : ""}" data-p="title" aria-label="${esc(first + " " + last)}">
            <span class="p-half" data-p="h1">${esc(first)}</span><span class="p-half" data-p="h2">${esc(last)}</span>
          </h1>
          <p class="p-sub" data-p="sub">${sub}</p>
          <div class="p-meta p-tl">${meta.tl}</div>
          <div class="p-meta p-tr"><span>Cairo</span> <b data-clock>${T.clock()}</b></div>
        </div>
      </section>`;
  };

  /* ── statement fold ────────────────────────────────────────────── */

  /** the home sentence: the *starred* words become tilted, coloured chips, one per verb */
  C.verbs = (text) => esc(text).replace(/\*([^*]+)\*/, (_, ph) => ph.split(/[\s،,]+/).filter((w) => w && w !== "and").map((w, i) => `<span class="vb vb${i % 4}">${w}</span>`).join(" "));
  /** a slow strip of the brands I have worked for, between the statement and the work */
  C.marquee = () => {
    const names = (SITE.clients || []).filter(Boolean); if (!names.length) return "";
    const row = names.map((n) => `<span class="mq-item latin">${esc(n)}</span><i class="mq-dot" aria-hidden="true"></i>`).join("");
    return `<div class="marquee" aria-label="${esc(U("clients"))}"><div class="mq-track">${row}${row}${row}${row}</div></div>`;
  };
  C.statement = ({ text, extra = "" }) => `
    <section class="fold" id="about">
      <div class="wrap fold-grid">
        <p class="statement reveal">${text}</p>
        ${extra}
      </div>
    </section>`;

  C.stats = () => {
    if (!P.stats || !P.stats.length) return "";
    return `<dl class="figures reveal">${P.stats.map((s) => {
      const v = T.stat(s);
      return `<div><dt>${esc(L(s.label))}</dt><dd data-count="${esc(v)}">${esc(v)}</dd></div>`;
    }).join("")}</dl>`;
  };

  /* ── deck ──────────────────────────────────────────────────────── */

  /** text card shown until the project has its own cover image: the project's one-line description (the title sits right below it) */
  C.cover = (skill, i) => { const k = [].concat(skill)[0]; return `<div class="cover">${KA.art.poster(k, i)}<img class="cover-img art-img" src="assets/images/art/${esc(k)}-${Math.abs(i) % 3}.webp" alt="" decoding="async" draggable="false"></div>`; }; // rich illustration on top; the flat poster stays underneath if it fails

  /** a stack of cards; each item is { project, index, kicker } */
  C.deck = (items) => {
    const cards = items.map((it, n) => {
      const p = it.project, title = L(p.title);
      const media = (p.cover ? `<div class="cover">${KA.art.poster(it.skill, it.index)}</div>` : C.cover(it.skill, it.index)) + (p.cover ? `<img class="cover-img" src="${esc(p.cover)}" alt="" decoding="async" draggable="false" referrerpolicy="no-referrer">` : ""); // the drawing stays underneath if the image fails
      const meta = L(p.meta) || T.range(p.from, p.to, "now");
      const metric = L(p.metric) || (p.deals ? U("closed", { n: p.deals }) : "");
      const isVideo = p.video || p.youtube || p.vimeo || (p.videos && p.videos.length);
      return `
        <article class="card" data-card="${n}" aria-label="${esc(title)}">
          <div class="card-media">${media}${isVideo ? `<span class="card-play">${I.play}</span>` : ""}</div>
          <div class="card-info">
            <div><span class="card-kicker">${esc(it.kicker || (p.tags || []).map(KA.tagName).join(" · "))}</span><h3>${esc(title)}</h3></div>
            <div class="card-side">${meta ? `<span>${esc(meta)}</span>` : ""}${metric ? `<span class="card-metric">${esc(metric)}</span>` : ""}</div>
          </div>
          ${p.sample ? `<span class="card-sample">${U("sample")}</span>` : ""}
        </article>`;
    }).join("");
    const dots = items.map((_, n) => `<i class="${n === 0 ? "on" : ""}"></i>`).join("");
    return `
      <div class="deck-wrap reveal">
        <div class="deck" tabindex="0" role="listbox" aria-label="${esc(U("selected"))}" data-deck>${cards}</div>
        <div class="deck-foot">
          <button class="deck-btn" type="button" data-deck-prev aria-label="Previous">${I.left}</button>
          <span class="deck-hint">${U("dragHint")}</span>
          <span class="deck-dots" aria-hidden="true">${dots}</span>
          <button class="deck-btn" type="button" data-deck-next aria-label="Next">${I.right}</button>
        </div>
      </div>`;
  };

  C.releases = ({ label, title, lede, buttons, deckItems }) => `
    <section class="releases" id="work">
      <div class="wrap rel-grid">
        <div class="rel-copy">
          <h2 class="reveal">${title}</h2>
          <p class="lede reveal">${lede}</p>
          <div class="btn-row reveal">${buttons}</div>
        </div>
        ${C.deck(deckItems)}
      </div>
    </section>`;

  /* ── brands wall (graphic page) ───────────────────────────────── */

  /** brands that have their own images; used by the wall and the all-brands page */
  C.brandList = () => (KA.D ? KA.D.projects : []).filter((p) => p.images && p.images.length);

  /** two rows of design tiles drifting in opposite directions; every tile opens its brand */
  C.wall = () => {
    const brands = C.brandList();
    if (!brands.length) return "";
    const tiles = [];
    for (let r = 0; r < 3; r++) brands.forEach((p) => { const src = p.images[(r + 1) % p.images.length]; if (src) tiles.push({ src, p }); });
    const href = (p) => `#${esc(p.slug || "")}`;
    const half = Math.ceil(tiles.length / 2);
    const row = (list, rev) => {
      const set = (hidden) => list.map((t) => `<a class="tile" href="${href(t.p)}" ${hidden ? 'tabindex="-1" aria-hidden="true"' : `aria-label="${esc(L(t.p.title))}"`}><img src="${esc(t.src)}" alt="" width="240" height="240" decoding="async" draggable="false"></a>`).join("");
      return `<div class="wall-row${rev ? " rev" : ""}"><div class="wall-track">${set(false)}${set(true)}</div></div>`;
    };
    return `
      <section class="wall" id="brands">
        <div class="wrap wall-head">
          <div>
            <h2 class="reveal">${U("brandsTitle")}</h2>
            <p class="lede reveal">${U("brandsLede")}</p>
          </div>
        </div>
        <div class="wall-rows">${row(tiles.slice(0, half), false)}${row(tiles.slice(half), true)}</div>
      </section>`;
  };

  /** every brand with all of its designs; a click opens the gallery at that design */
  C.brandSections = () => {
    const list = C.brandList();
    KA.brandItems = list;
    return list.map((p, bi) => `
      <section class="bsec" id="${esc(p.slug || "brand-" + bi)}">
        <div class="wrap">
          <header class="brand-head reveal">
            <h3>${esc(L(p.title))}</h3>
            <p class="brand-note">${esc(L(p.desc))}</p>
            <span class="brand-count">${esc(U("designsCount", { n: p.images.length }))}</span>
          </header>
          <ul class="shots" style="--cols:${Math.min(4, p.images.length)}">${p.images.map((src, i) => `
            <li class="reveal"><button class="shot" type="button" data-brand="${bi}" data-shot="${i}" aria-label="${esc(L(p.title))} · ${esc(U("openDesign"))} ${i + 1}">
              <img src="${esc(src)}" alt="" width="640" height="640" decoding="async" draggable="false"></button></li>`).join("")}
          </ul>
        </div>
      </section>`).join("");
  };

  /** real estate: the listing posters (no text on the images), each with its price underneath. One section per kind (sold, rented). */
  C.listings = () => {
    const withImg = KA.skill("real-estate").projects.filter((x) => x.images && x.units);
    KA.brandItems = withImg;
    const fmt = (n) => n.toLocaleString(KA.lang === "ar" ? "ar-EG" : "en-US");
    return ["sold", "rented"].map((kind) => {
      const cards = withImg.flatMap((p, bi) => {
        if (p.kind !== kind) return [];
        if (p.units.some((u) => u.image != null)) return p.units.filter((u) => u.image != null).map((u) => ({ p, bi, price: fmt(u.price), top: u.price, place: L(u.place) + (u.note ? " · " + L(u.note) : "") + (u.area ? " · " + U("sqm", { n: u.area }) : ""), image: u.image }));
        // prices not tied to one ad: one group, the prices written once above its ads
        const ar = KA.lang === "ar", k = p.units.map((u) => fmt(u.price / 1000));
        const all = ar ? k.slice(0, -1).join(" و") + " و" + k[k.length - 1] + " ألف" : k.join("K, ") + "K";
        return [{ p, bi, group: true, price: all, top: Math.max(...p.units.map((u) => u.price)), place: L(p.place), notes: p.images.map((_, i) => (p.notes && p.notes[i] ? L(p.notes[i]) : "")) }];
      }).sort((a, b) => b.top - a.top);
      if (!cards.length) return "";
      const unit = U("egp") + (kind === "rented" ? " " + U("perMonth") : "");
      const chip = `<span class="deal-kind is-${kind}">${esc(U(kind === "sold" ? "sold" : "rented"))}</span>`;
      const shot = (p, bi, i, label) => `<button class="shot list-shot" type="button" data-brand="${bi}" data-shot="${i}" aria-label="${esc(label)} · ${esc(U("openDesign"))}"><img src="${esc(p.images[i])}" alt="" width="640" height="640" decoding="async" draggable="false"></button>`;
      return `
      <section class="listings" id="listings-${kind}">
        <div class="wrap">
          <div class="sec-head"><h2 class="reveal">${esc(U(kind === "sold" ? "listingsTitle" : "rentedTitle"))}</h2><p class="lede reveal">${esc(U(kind === "sold" ? "listingsLede" : "rentedLede"))}</p></div>
          <ul class="list-grid">${cards.map((c) => c.group ? `
            <li class="reveal list-group">
              <div class="list-cap">${chip}<b>${esc(c.price)} <small>${esc(unit)}</small></b><span class="list-meta">${esc(c.place)}</span></div>
              <ul class="list-sub">${c.p.images.map((_, i) => `<li>${shot(c.p, c.bi, i, c.place)}${c.notes[i] ? `<span class="list-meta">${esc(c.notes[i])}</span>` : ""}</li>`).join("")}</ul>
            </li>` : `
            <li class="reveal">
              ${shot(c.p, c.bi, c.image, c.place)}
              <div class="list-cap">${chip}<b>${esc(c.price)} <small>${esc(unit)}</small></b><span class="list-meta">${esc(c.place)}</span></div>
            </li>`).join("")}
          </ul>
        </div>
      </section>`;
    }).join("");
  };

  /** real estate: one hairline row per closed deal (sold / rented, place, price) */
  C.deals = () => {
    const rows = KA.skill("real-estate").projects.flatMap((p) => (p.units || []).map((u) => ({ kind: p.kind, place: u.place || p.place, price: u.price, area: u.area })));
    if (!rows.length) return "";
    const fmt = (n) => n.toLocaleString(KA.lang === "ar" ? "ar-EG" : "en-US");
    return `
      <section class="deals" id="deals">
        <div class="wrap">
          <div class="sec-head"><h2 class="reveal">${esc(U("dealsTitle"))}</h2><p class="lede reveal">${esc(U("dealsLede"))}</p></div>
          <ul class="deal-list">${rows.map((r, i) => `
            <li class="deal reveal"><span class="deal-n">${String(i + 1).padStart(2, "0")}</span>
              <span class="deal-kind is-${esc(r.kind)}">${esc(U(r.kind))}</span>
              <span class="deal-place">${esc(L(r.place))}${r.area ? ` <i>· ${esc(U("sqm", { n: r.area }))}</i>` : ""}</span>
              <span class="deal-price"><b>${esc(fmt(r.price))}</b> ${esc(U("egp"))}${r.kind === "rented" ? ` <i>${esc(U("perMonth"))}</i>` : ""}</span></li>`).join("")}
          </ul>
        </div>
      </section>`;
  };

  /** web page: one case study per project that lists features (image, what it does, stack, buttons) */
  C.cases = () => {
    const list = KA.D.projects.filter((p) => p.features);
    if (!list.length) return "";
    return `
      <section class="cases" id="cases">
        <div class="wrap">
          <div class="sec-head"><h2 class="reveal">${esc(U("casesTitle"))}</h2><p class="lede reveal">${esc(U("casesLede"))}</p></div>
          ${list.map((p, n) => `
            <article class="case reveal${n % 2 ? " flip" : ""}">
              <a class="case-media" href="${esc((p.links && p.links[0] && p.links[0].url) || p.link || "#")}" target="_blank" rel="noopener" aria-label="${esc(L(p.title))}">
                ${p.cover ? `<img src="${esc(p.cover)}" alt="" decoding="async" draggable="false">` : ""}</a>
              <div class="case-body">
                <span class="case-n">${String(n + 1).padStart(2, "0")}</span>
                <h3>${esc(L(p.title))}</h3>
                <p class="case-desc">${esc(L(p.desc))}</p>
                <ul class="case-feats">${(p.features[KA.lang] || p.features.en).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
                <p class="case-stack"><span class="label">${esc(U("builtWith"))}</span> ${(p.stack || []).map((t) => `<span>${esc(t)}</span>`).join("")}</p>
                <div class="btn-row">${(p.links || []).map((l, i) => `<a class="btn ${i ? "btn-ink" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(U(l.kind === "live" ? "openLive" : "viewCode"))} ${KA.icon.arrow}</a>`).join("")}</div>
              </div>
            </article>`).join("")}
        </div>
      </section>`;
  };

  /* ── hairline rows & tables ────────────────────────────────────── */

  /** rows: [{ href?, name, note, count }] */
  C.roster = (id, label, title, rows) => `
    <section class="roster" id="${id}">
      <div class="wrap">
        <div class="sec-head"><h2 class="reveal">${title}</h2></div>
        <ul class="rows">${rows.map((r) => {
          const tag = r.href ? `a href="${esc(r.href)}"` : "div";
          const end = r.href ? "a" : "div";
          return `<li class="reveal"><${tag} class="row${r.href ? " is-link" : ""}">
            <span class="row-name">${esc(r.name)}</span>
            ${r.note ? `<span class="row-note">${esc(r.note)}</span>` : ""}
            <span class="row-count">${esc(r.count)}${r.href ? ` <span class="row-arrow">${I.arrow}</span>` : ""}</span>
          </${end}></li>`;
        }).join("")}</ul>
      </div>
    </section>`;

  /** cols: [heading…]; rows: [[cell…]]; the first cell uses the display face */
  C.table = (cols, rows, extraClass = "") => `
    <div class="table-wrap reveal ${extraClass}">
      <table class="dates">
        <thead><tr>${cols.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead>
        <tbody>${rows.map((r) => `<tr>${r.map((cell, i) => `<td data-h="${esc(cols[i])}">${cell}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>`;

  C.experience = () => {
    const jobs = (SITE.experience || []).map((j) => [
      `${j.end === null ? '<i class="live" aria-hidden="true"></i>' : ""}${esc(L(j.role))}`,
      esc(L(j.org)),
      `<span class="num">${esc(T.range(j.start, j.end))}</span>`,
      `<span class="num">${esc(T.duration(j.start, j.end))}</span>`,
    ]);
    const e = SITE.education;
    const certs = (SITE.certificates || []).map((c) =>
      `<li><span class="cert-name latin-ok">${esc(L(c.name))}</span><span class="cert-meta">${esc(L(c.issuer))} · <span class="num">${esc(c.issued ? T.label(c.issued) : "—")}</span></span></li>`);
    const more = SITE.certificatesUrl ? `<a class="text-link" href="${esc(SITE.certificatesUrl)}" target="_blank" rel="noopener">${U("allCertificates")} ${I.out}</a>` : "";
    const clients = (SITE.clients || []).map((c) => `<li>${esc(L(c))}</li>`).join("");
    return `
      <section class="dates-sec" id="experience">
        <div class="wrap">
          <div class="sec-head"><h2 class="reveal">${U("journey")}</h2></div>
          ${C.table([U("role"), U("company"), U("period"), U("duration")], jobs)}
          <div class="dates-split">
            ${e ? `<div class="reveal edu">
              <span class="label acc-b-text">${U("education")}</span>
              <h3>${esc(L(e.school))}</h3><p>${esc(L(e.degree))}</p><span class="num muted">${esc(T.study(e))}</span>
            </div>` : ""}
            ${certs.length ? `<div class="reveal">
              <span class="label acc-b-text">${U("certificates")}</span>
              <ul class="certs">${certs.join("")}</ul>
              ${more}
            </div>` : ""}
          </div>
          ${clients ? `<div class="clients reveal"><span class="label">${U("clients")}</span><ul>${clients}</ul></div>` : ""}
        </div>
      </section>`;
  };

  /* ── close ─────────────────────────────────────────────────────── */

  /** home: one card per client brand (name, service, one sentence about the work) */
  C.highlights = () => {
    const list = P.highlights || [];
    if (!list.length) return "";
    return `<section class="highlights" id="highlights"><div class="wrap"><div class="sec-head"><h2 class="reveal">${esc(U("highlightsTitle"))}</h2></div>
      <ul class="hl-grid">${list.map((h, i) => `<li class="hl reveal"><span class="hl-n">${String(i + 1).padStart(2, "0")}</span><h3 class="latin">${esc(h.name)}</h3><span class="hl-role">${esc(L(h.role))}</span>${h.quote ? `<blockquote class="hl-quote">${esc(L(h.quote))}</blockquote>` : ""}</li>`).join("")}</ul></div></section>`;
  };

  /** home: client quotes (only real ones, from profile.js; hidden when the list is empty) */
  C.testimonials = () => {
    const list = P.testimonials || [];
    if (!list.length) return "";
    return `<section class="quotes" id="quotes"><div class="wrap"><div class="sec-head"><h2 class="reveal">${esc(U("clientsSay"))}</h2></div>
      <div class="quote-grid">${list.map((t) => `<figure class="quote reveal"><blockquote>${esc(L(t.quote))}</blockquote>${t.sample ? `<span class="quote-tag">${esc(U("sample"))}</span>` : ""}<figcaption><b>${esc(t.name)}</b> ${t.role ? `<span>${esc(L(t.role))}</span>` : ""}</figcaption></figure>`).join("")}</div></div></section>`;
  };

  /** home: visitors leave a few words. Hidden until a shared database is available (see ui/guestbook.js). */
  C.guestbook = () => `<section class="gb" id="words" hidden><div class="wrap"><div class="sec-head"><h2>${esc(U("gbTitle"))}</h2><p class="gb-sub">${esc(U("gbSub"))}</p></div>
    <div class="gb-grid"><form class="gb-form" novalidate><label class="gb-l" for="gb-name">${esc(U("gbName"))}</label><input id="gb-name" name="name" maxlength="40" autocomplete="name" required>
      <label class="gb-l" for="gb-text">${esc(U("gbText"))}</label><textarea id="gb-text" name="text" rows="4" maxlength="400" required></textarea>
      <div class="gb-row"><button class="btn btn-ink" type="submit">${esc(U("gbSend"))}</button><span class="gb-msg" role="status" aria-live="polite"></span></div></form>
      <ul class="gb-list"></ul></div></div></section>`;

  C.close = (skill) => {
    const c = P.contact;
    const socials = (P.socials || []).map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("");
    return `
      <section class="close" id="contact">
        <div class="wrap">
          <div class="close-top">
            <div>
              <h2 class="reveal">${U("letsMake")}</h2>
              <p class="fine reveal">
                <span class="copyable"><span data-copy>${esc(c.email)}</span> <button type="button" class="copy-btn" data-copy-btn>${U("copy")}</button></span>
                <span class="sep" aria-hidden="true">/</span>
                <span class="copyable"><span data-copy class="num">${esc(c.phoneDisplay)}</span> <button type="button" class="copy-btn" data-copy-btn>${U("copy")}</button></span>
              </p>
            </div>
            <div class="btn-row reveal">
              <a class="btn btn-ink" href="${C.waLink(skill && L(skill.title))}" target="_blank" rel="noopener">${U("messageWa")} ${I.arrow}</a>
              <a class="btn" href="mailto:${esc(c.email)}">${U("openMail")}</a>
            </div>
          </div>
          ${(P.cvs || []).length ? `<p class="cv-row reveal"><span class="label">${esc(U("downloadCv"))}</span>${P.cvs.map((x, n) => `<a class="btn" href="${esc(x.file)}" target="_blank" rel="noopener" data-cv="${n}">${esc(L(x.label))}</a>`).join("")}</p>` : ""}
          <div class="foot-strip">
            <span>© ${(P.portfolioYear || new Date().getFullYear())} <span class="latin">${esc(P.fullName)}</span></span>
            <span>${esc(L(P.location))} · <span data-clock>${T.clock()}</span></span>
            <nav aria-label="Profiles">${socials}</nav>
            <a href="#top" class="to-top">${U("backTop")} ${I.up}</a>
          </div>
        </div>
        <div class="giant latin" aria-hidden="true">${esc(P.name.split(" ")[0])} <span class="last">${esc(P.name.split(" ").slice(1).join(" "))}</span><i class="dot">.</i></div>
      </section>`;
  };
})(window.KA);
