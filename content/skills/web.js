/* =====================================================================
   WEB DESIGN page  →  web.html
   ---------------------------------------------------------------------
   Projects are NOT here: add, edit or remove them in content/projects.js.
   ===================================================================== */
window.SITE = window.SITE || {};
SITE.skills = SITE.skills || {};

SITE.skills.web = {
  title: { en: "Web Design", ar: "تصميم المواقع" },
  cover: "assets/images/web/collage.webp", // the home page card
  verb: { en: "build", ar: "أبني" },          // used in the home sentence "I ___ things for a living."
  tagline: { en: "Clean websites, and the *data skills* to measure them.", ar: "مواقع نضيفة، و*مهارات بيانات* تقيس نجاحها." },
  intro: {
    en: "Websites built with HTML, CSS and WordPress, plus data analysis in Python from my Information Systems studies. This portfolio is one of them.",
    ar: "مواقع معمولة بـ HTML و CSS و WordPress، ومعاها تحليل بيانات بلغة Python من دراستي في نظم المعلومات. البورتفوليو ده واحد منهم.",
  },
  services: [
    { title: { en: "Landing pages", ar: "صفحات هبوط" }, text: { en: "One focused page for a launch, an offer or an ad campaign.", ar: "صفحة واحدة مركّزة لإطلاق منتج أو عرض أو حملة إعلانية." } },
    { title: { en: "WordPress sites", ar: "مواقع WordPress" }, text: { en: "Business sites you can update yourself.", ar: "مواقع شركات تقدر تعدّلها بنفسك." } },
    { title: { en: "Portfolios", ar: "بورتفوليو" }, text: { en: "Personal sites for creatives, like this one.", ar: "مواقع شخصية للمبدعين، زي الموقع ده." } },
    { title: { en: "Data analysis", ar: "تحليل بيانات" }, text: { en: "Sales data cleaned, analysed and turned into dashboards.", ar: "بيانات المبيعات بتتنضف وتتحلل وتتحول لداشبورد." } },
  ],
  tools: ["HTML", "CSS", "JavaScript", "WordPress", "Python", "Pandas", "GitHub"],
};
