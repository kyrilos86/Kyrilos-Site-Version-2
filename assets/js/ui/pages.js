/* =====================================================================
   ui/pages.js — the two page layouts: home (one card per skill) and a skill page.
   ===================================================================== */
(function (KA) {
  "use strict";
  const { esc, L, U, P, KEYS, PAGE, icon: I, ui: C } = KA;

  const btn = (href, text, cls = "") => `<a class="btn ${cls}" href="${href}">${text} ${I.arrow}</a>`;

  function home() {
    const [first, ...rest] = P.name.split(" ");
    // one card per skill: it opens that skill's own page (all its work lives there)
    const items = KEYS.map((k, i) => {
      const D = KA.skill(k), cover = D.cover || (D.projects.find((p) => p.cover) || {}).cover;
      return { project: { title: D.title, cover, from: null, desc: { en: C.plain(D.tagline.en), ar: C.plain(D.tagline.ar) } }, index: i, kicker: C.count(D.projects.length), skill: k, href: KA.pageUrl(k) };
    });
    KA.deckItems = items;

    const skillRows = KEYS.map((k, i) => ({
      href: KA.pageUrl(k), name: L(KA.skill(k).title),
      note: L(KA.skill(k).tagline).replace(/\*/g, ""), count: C.count(KA.skill(k).projects.length),
    }));

    return `${C.header()}
      <main id="main">
        ${C.portal({
          first, last: rest.join(" "), latin: true,
          sub: `${U("iVerb")} <span class="rot" data-rotator>${KEYS.map((k, n) => `<span class="${n ? "" : "on"}">${esc(L(KA.skill(k).verb))}</span>`).join("")}</span> ${U("afterVerb")}`,
          scenes: KA.art.strip(),
          meta: { panelL: U("portfolio2"), panelR: String(P.portfolioYear || new Date().getFullYear()), tl: `${P.available ? '<i class="live"></i> ' : ""}${esc(L(P.location))}` },
        })}
        ${C.statement({
          text: C.verbs(L(P.statement)),
          extra: `<div class="me-row reveal">${P.photo ? `<figure class="me"><img src="${esc(P.photo)}" alt="${esc(P.fullName)}" width="400" height="500" decoding="async" draggable="false"></figure>` : ""}<p class="lede">${esc(L(P.intro))}</p></div>${C.stats()}`,
        })}
        ${C.marquee()}
        ${C.releases({
          label: U("work"), title: U("selected"), lede: U("skillsLede"),
          buttons: `${btn("#skills", U("skillsIndex"), "btn-ink")}${btn("#contact", U("letsTalk"))}`, deckItems: items,
        })}
        ${C.roster("skills", U("skillsIndex"), U("skillsTitle"), skillRows)}
        ${C.highlights()}
        ${C.testimonials()}
        ${C.guestbook()}
        ${C.experience()}
        ${C.close()}
      </main>`;
  }

  function skill() {
    const D = KA.D;
    const title = L(D.title), words = title.split(" ");
    const last = words.pop(), firstPart = words.join(" ") || last;
    const items = D.projects.map((p, i) => ({ project: p, index: i, kicker: (p.tags || []).map(KA.tagName).join(" · "), skill: PAGE, pi: i }));
    KA.deckItems = items;

    const services = D.services.map((s) => ({ name: L(s.title), note: L(s.text), count: "" }));
    const tools = (D.tools || []).length ? `<p class="tools reveal"><span class="label">${U("tools")}</span> ${(D.tools || []).map((t) => `<span>${esc(t)}</span>`).join("")}</p>` : "";

    return `${C.header()}
      <main id="main">
        ${C.portal({
          first: words.length ? firstPart : title, last: words.length ? last : "", latin: false,
          sub: esc(C.plain(L(D.tagline))),
          scenes: D.cover
            ? `<figure class="p-scene"><img class="p-collage" src="${esc(D.cover)}" alt="" draggable="false"></figure>` // a skill with a cover image shows it here
            : `<figure class="p-scene">${KA.art.scene(PAGE, 0)}</figure>`,
          meta: { panelL: U("portfolio2"), panelR: String(P.portfolioYear || new Date().getFullYear()), tl: `${P.available ? '<i class="live"></i> ' : ""}${U("takingProjects")}` },
        })}
        ${C.statement({
          text: C.mark(L(D.tagline)),
          extra: `<p class="lede reveal">${esc(L(D.intro))}</p>${tools}`,
        })}
        ${C.releases({
          label: U("selected"), title: U("projects"), lede: U("workLede"),
          buttons: `${btn("#services", U("services"), "btn-ink")}${btn("#contact", U("startProject"))}`, deckItems: items,
        })}
        ${PAGE === "graphic" ? C.wall() + C.brandSections() : PAGE === "real-estate" ? C.listings() + C.deals() : PAGE === "web" ? C.cases() : ""}
        ${C.roster("services", U("services"), U("howHelp"), services)}
        ${C.close(D)}
      </main>`;
  }

  KA.pages = { home, skill };
})(window.KA);
