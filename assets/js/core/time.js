/* =====================================================================
   core/time.js — everything that depends on today's date.
   Dates in content are "YYYY" or "YYYY-MM". Nothing here is hard-coded,
   so durations, "Present", stats and graduation status update by themselves.
   ===================================================================== */
(function (KA) {
  "use strict";

  const parse = (s) => {
    if (!s) return null;
    const [y, m] = String(s).split("-");
    return new Date(+y, m ? +m - 1 : 0, 1);
  };
  const today = () => new Date();
  const months = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
  const hasMonth = (s) => String(s).includes("-");
  const locale = () => (KA.lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB");

  const T = (KA.time = {
    parse,
    today,

    /** full years (or steps of a year) between a date and today */
    yearsSince(from, step = 1) {
      const y = Math.max(0, months(parse(from), today()) + 1) / 12; // counts the start month, like the durations
      return Math.floor(y / step + 1e-9) * step;
    },
    formatYears: (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1)),

    /** "Mar 2024" / "مارس 2024", or just "2024" when no month was given */
    label(s) {
      if (!s) return "";
      if (!hasMonth(s)) return String(s);
      return new Intl.DateTimeFormat(locale(), { month: KA.lang === "ar" ? "long" : "short", year: "numeric" }).format(parse(s));
    },

    /** "Mar 2024 – Present" ; end === null means ongoing */
    range(start, end, ongoingKey = "present") {
      if (!start) return "";
      if (end === undefined) return T.label(start);
      const right = end === null ? KA.U(ongoingKey) : T.label(end);
      return right === T.label(start) ? right : `${T.label(start)} – ${right}`;
    },

    /** "2 yrs 9 mos" / "سنتين و9 شهور" (inclusive of the start month) */
    duration(start, end) {
      const total = Math.max(1, months(parse(start), end ? parse(end) : today()) + 1);
      const y = Math.floor(total / 12), m = total % 12;
      if (KA.lang === "ar") {
        const yr = y === 0 ? "" : y === 1 ? "سنة" : y === 2 ? "سنتين" : y <= 10 ? `${y} سنين` : `${y} سنة`;
        const mo = m === 0 ? "" : m === 1 ? "شهر" : m === 2 ? "شهرين" : m <= 10 ? `${m} شهور` : `${m} شهر`;
        return [yr, mo].filter(Boolean).join(" و");
      }
      const yr = y ? `${y} ${y === 1 ? "yr" : "yrs"}` : "";
      const mo = m ? `${m} ${m === 1 ? "mo" : "mos"}` : "";
      return [yr, mo].filter(Boolean).join(" ");
    },

    isPast: (s) => !!s && parse(s) < today(),

    /** education line: "Year 4 of 4 · Expected 2027" → later "Graduated 2027" */
    study(ed) {
      const endYear = String(ed.end).slice(0, 4);
      const parts = [];
      if (T.isPast(ed.end)) parts.push(KA.U("graduated", { year: endYear }));
      else {
        const total = Math.round(months(parse(ed.start), parse(ed.end)) / 12);
        const n = Math.min(total, Math.floor(Math.max(0, months(parse(ed.start), today())) / 12) + 1);
        parts.push(KA.U("yearOf", { n, total }), KA.U("expected", { year: endYear }));
      }
      if (ed.gpa) parts.push(KA.U("gpa", { gpa: ed.gpa }));
      return parts.join(" · ");
    },

    /** sum of every project's "deals" across all skills */
    totalDeals() {
      return KA.KEYS.reduce((sum, k) => sum + (KA.skill(k).projects || []).reduce((s, p) => s + (+p.deals || 0), 0), 0);
    },

    /** value for a stats entry in profile.js */
    stat(s) {
      let v;
      if (s.since) v = T.formatYears(T.yearsSince(s.since, s.step || 1));
      else if (s.count === "clients") v = String((KA.SITE.clients || []).length);
      else if (s.count === "deals") v = String(T.totalDeals());
      else v = String(s.value ?? "");
      return v + (s.suffix || "");
    },

    /** Cairo clock for the HUD and footer */
    clock: () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: KA.P.timezone || "Africa/Cairo" }).format(new Date()),
  });
})(window.KA);
