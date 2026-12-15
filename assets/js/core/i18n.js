/* =====================================================================
   core/i18n.js — English / Arabic.
   L(value)  picks the current language from { en, ar } and fills in
             live values such as {since:2022-01} or {deals}.
   U(key)    a word from content/ui.js.
   Open any page in Arabic with ?lang=ar (or #ar).
   ===================================================================== */
(function (KA) {
  "use strict";

  const pick = () => {
    const q = new URLSearchParams(location.search).get("lang");
    const h = location.hash.replace("#", "");
    return [q, h, KA.store.get("lang")].find((v) => v === "ar" || v === "en") || "en";
  };
  KA.lang = pick();

  KA.setLang = (lang) => {
    KA.lang = lang;
    KA.store.set("lang", lang);
  };

  // Live values: each token is replaced on every render, so text never goes stale.
  const TOKENS = {
    since: (from, step) => KA.time.formatYears(KA.time.yearsSince(from, step ? parseFloat(step) : 1)),
    deals: () => String(KA.time.totalDeals()),
    clients: () => String((KA.SITE.clients || []).length),
    year: () => String(new Date().getFullYear()),
  };
  KA.fill = (text, vars = {}) =>
    String(text).replace(/\{(\w+)(?::([^}:]+))?(?::([^}]+))?\}/g, (m, key, a, b) => {
      if (key in vars) return vars[key];
      if (TOKENS[key] && KA.time) return TOKENS[key](a, b);
      return m; // unknown token: leave it for later (e.g. {skill})
    });

  KA.L = (v, vars) => {
    const raw = v && typeof v === "object" && !Array.isArray(v) ? (v[KA.lang] ?? v.en ?? "") : (v ?? "");
    return raw.indexOf && raw.indexOf("{") > -1 ? KA.fill(raw, vars) : raw;
  };
  KA.U = (key, vars) => KA.L(KA.SITE.ui[key], vars);
  KA.tagName = (t) => (KA.lang === "ar" && KA.SITE.ui.tags && KA.SITE.ui.tags[t]) || t;
  KA.isArabic = (s) => /[؀-ۿ]/.test(s);
})(window.KA);
