/* =====================================================================
   loader.js — loads the content files, then the engine, in order.
   Every page includes only this file. The list of skill pages comes from
   content/profile.js (profile.skills), so adding a skill never means
   editing this file.
   ===================================================================== */
(function () {
  "use strict";

  var ENGINE = [
    "assets/js/core/kit.js",      // namespace, helpers, icons
    "assets/js/core/i18n.js",     // English / Arabic, live text values
    "assets/js/core/time.js",     // dates, durations, auto-updating numbers
    "assets/js/ui/art.js",        // line illustrations
    "assets/js/ui/components.js", // header, cards, sections
    "assets/js/ui/pages.js",      // home page and skill pages
    "assets/js/ui/lightbox.js",   // project viewer
    "assets/js/ui/guestbook.js",  // visitor comments (needs a shared database; hidden otherwise)
    "assets/js/fx/effects.js",    // reveals, parallax, counters, transitions
    "assets/js/fx/theme.js",      // v2: grain, cursor, magnetic buttons, hero art
    "assets/js/app.js",           // renders the page and wires everything up
  ];

  function load(src, onload) {
    var s = document.createElement("script");
    s.src = src;
    s.async = false;              // keeps execution in list order
    if (onload) s.onload = onload;
    s.onerror = function () { console.error("Could not load " + src); };
    document.head.appendChild(s);
  }

  load("content/profile.js", function () {
    var skills = (window.SITE && SITE.profile && SITE.profile.skills) || [];
    ["content/ui.js", "content/experience.js", "content/projects.js"]
      .concat(skills.map(function (k) { return "content/skills/" + k + ".js"; }))
      .concat(ENGINE)
      .forEach(function (src) { load(src); });
  });
})();
