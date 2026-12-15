/* =====================================================================
   EXPERIENCE — jobs, education, certificates and clients (home page).
   ---------------------------------------------------------------------
   Dates are "YYYY-MM". Leave  end: null  for a job you still do: the site
   shows "Present" and keeps the duration (e.g. "2 yrs 9 mos") up to date.
   Newest job first.
   ===================================================================== */
window.SITE = window.SITE || {};

SITE.experience = [
  {
    role: { en: "Sales & Marketing Specialist", ar: "أخصائي مبيعات وتسويق" },
    org: "K Invest Real Estate",
    start: "2024-03",
    end: null,
    text: {
      en: "Full sales cycle in 6th of October and Sheikh Zayed, from leads to signed agreements. Property listings for Facebook, Instagram and TikTok, plus video voice-overs. {deals} deals closed.",
      ar: "دورة البيع كاملة في 6 أكتوبر والشيخ زايد، من العميل المحتمل لحد العقد. إعلانات الوحدات على فيسبوك وإنستجرام وتيك توك، والتعليق الصوتي للفيديوهات. {deals} صفقات اتقفلت.",
    },
  },
  {
    role: { en: "Freelance Graphic Designer & Video Editor", ar: "مصمم جرافيك ومونتير فريلانس" },
    org: { en: "Self-employed", ar: "عمل حر" },
    start: "2022-01",
    end: null,
    text: {
      en: "Social media and print design for healthcare, education, retail and tourism brands. Short promotional videos in Premiere Pro, After Effects and CapCut.",
      ar: "تصميمات سوشيال ميديا ومطبوعات لبراندات في المجال الطبي والتعليمي والتجاري والسياحي. وفيديوهات دعائية قصيرة على Premiere Pro و After Effects و CapCut.",
    },
  },
  {
    role: { en: "Sales Consultant", ar: "مستشار مبيعات" },
    org: "Experts Consultancy",
    start: "2023-10",
    end: "2024-01",
    text: {
      en: "Outbound cold-calling campaigns to generate and qualify leads, and supported deal closing.",
      ar: "حملات اتصال لجلب العملاء وتأهيلهم، والمساعدة في قفل الصفقات.",
    },
  },
  {
    role: { en: "Sales Associate", ar: "مندوب مبيعات" },
    org: { en: "Fashion retail", ar: "محل ملابس" },
    start: "2023-06",
    end: "2023-09",
    text: {
      en: "Advised customers on purchases and met daily sales targets.",
      ar: "مساعدة العملاء في الاختيار وتحقيق التارجت اليومي.",
    },
  },
];

// Shows "Year 4 of 4 · Expected 2027" now, and "Graduated 2027" once the end date passes.
SITE.education = {
  school: { en: "Taibah Higher Institute of Technology", ar: "معهد طيبة العالي للتكنولوجيا" },
  degree: { en: "Bachelor of Management Information Systems", ar: "بكالوريوس نظم المعلومات الإدارية" },
  start: "2023-10",
  end: "2027-06",
  gpa: "3.17",
};

// Certificates always show. "issued" is the month you got it, e.g. "2025-03".
SITE.certificates = [
  { name: "Effective Leadership", issuer: "HP Foundation", issued: "2026-12" },
  { name: "Introduction to Claude Cowork", issuer: "Anthropic", issued: "2026-10" },
  { name: "AI Foundations", issuer: "OpenAI Academy", issued: "2026-10" },
  { name: "Welcome to Conferbot", issuer: "Conferbot", issued: "2026-10" },
  { name: "HCIA-AI V4.0 Course", issuer: "Huawei ICT Academy", issued: "2026-09" },
  { name: "Introduction to Metaverse", issuer: "John Essmat Consultancy", issued: "2025-05" },
  { name: "Marketing Planning", issuer: "John Essmat Consultancy", issued: "2025-05" },
  { name: "Affiliate Marketing", issuer: "John Essmat Consultancy", issued: "2025-05" },
  { name: "Instagram Ads", issuer: "John Essmat Consultancy", issued: "2025-05" },
  { name: "الذكاء الاصطناعي", issuer: "Future Career Academy", issued: "2025-02" },
  { name: "Digital Advertising - Managing Paid Campaigns", issuer: "Edraak", issued: "2024-12" },
];
SITE.certificatesUrl = "https://www.credential.net/profile/kyrilosayman007/wallet";

// Brands you've worked for. The home page counts them for the stats.
SITE.clients = [
  "St. Thérèse Hospital",
  "City Mall Shoubra",
  "Panorama Lodge Nuweiba",
  "Old Wolf Pet Store",
  "Rich Educational Platform",
  "K Invest Real Estate",
];
