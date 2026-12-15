/* =====================================================================
   PROFILE — who you are, how to reach you, and the numbers on the home page.
   ---------------------------------------------------------------------
   Text in two languages:  { en: "English", ar: "عربي" }
   One plain string (e.g. name) shows the same in both.

   Live values: write these inside any text and the site fills them in
   from today's date, so they never go stale:
     {since:2022-01}       → full years since that month   (e.g. 4)
     {since:2024-03:0.5}   → years in half steps          (e.g. 2.5)
     {deals}               → total of every "deals" number in content/skills
     {clients}             → how many names are in "clients" (experience.js)
     {year}                → the current year
   Dates are written "YYYY-MM", e.g. "2024-03" = March 2024.
   ===================================================================== */
window.SITE = window.SITE || {};

SITE.profile = {
  name: "Kyrilos Ayman",
  fullName: "Kyrilos Ayman Adly",
  initials: "KA",
  location: { en: "Sheikh Zayed, Giza, Egypt", ar: "الشيخ زايد، الجيزة" },
  coords: "30.0444°N · 30.9760°E",
  timezone: "Africa/Cairo",
  available: true,                       // false hides the "Available for freelance" badge
  photo: "assets/images/profile.webp",   // your photo (a portrait, 4:5 works best)
  // CV files (PDF) shown as download buttons at the bottom of every page. Put the file in assets/cv/.
  cvs: [
    { label: { en: "CV · Graphic design", ar: "السيرة الذاتية · جرافيك" }, file: "assets/cv/Kyrilos-Ayman-Graphic-Designer-CV.pdf", pages: ["assets/cv/graphic-1.webp", "assets/cv/graphic-2.webp"] },
    { label: { en: "CV · Sales & marketing", ar: "السيرة الذاتية · مبيعات وتسويق" }, file: "assets/cv/Kyrilos-Ayman-Sales-Marketing-CV.pdf", pages: ["assets/cv/sales-1.webp", "assets/cv/sales-2.webp"] },
    { label: { en: "CV · Customer support", ar: "السيرة الذاتية · خدمة عملاء" }, file: "assets/cv/Kyrilos-Ayman-Customer-Support-CV.pdf", pages: ["assets/cv/support-1.webp", "assets/cv/support-2.webp"] },
  ],

  // Client project highlights (shown on the home page). One card per brand: name, what you did, one sentence.
  highlights: [
    { name: "St. Thérèse Hospital", role: { en: "Social Media Design", ar: "تصميم سوشيال ميديا" },
      text: { en: "Created clean, professional social media designs that communicate healthcare services clearly while maintaining a consistent and trustworthy visual identity.", ar: "صممت بوستات سوشيال ميديا نضيفة واحترافية بتوصّل الخدمات الطبية بوضوح، مع هوية بصرية ثابتة بتبني الثقة." } , quote: { en: "We needed someone who understands the nature of hospital work and presents the content in a respectful, simple way. He always made sure every post delivered the information clearly and appropriately.", ar: "كنا محتاجين حد يفهم طبيعة شغل المستشفى ويقدم المحتوى بشكل محترم وبسيط، وكان دايمًا مهتم إن كل بوست يوصل المعلومة بشكل واضح ومناسب." } },
    { name: "City Mall Shoubra", role: { en: "Graphic Design & Video Editing", ar: "تصميم جرافيك ومونتاج" },
      text: { en: "Developed engaging promotional designs and video content to showcase products, highlight offers, and create a more attractive visual presence.", ar: "عملت تصميمات وفيديوهات ترويجية جذابة بتعرض المنتجات وتبرز العروض وتدّي حضور بصري أجمل للمول." } , quote: { en: "Honestly, Kyrilos added a different look to our content. The designs and videos caught the eye, and he was willing to try new ideas until we reached the look we wanted.", ar: "بصراحة كيرلس أضاف شكل مختلف للمحتوى بتاعنا. التصميمات والفيديوهات كانت بتلفت النظر، وكان عنده استعداد يجرب أفكار جديدة لحد ما نوصل للشكل اللي إحنا عايزينه." } },
    { name: "Panorama Lodge Nuweiba", role: { en: "Graphic Design & Video Editing", ar: "تصميم جرافيك ومونتاج" },
      text: { en: "Produced appealing visual content that captures the lodge's atmosphere, highlights its experience, and presents its identity in an engaging way.", ar: "قدمت محتوى بصري جذاب بينقل أجواء اللودج ويبرز تجربة الإقامة ويعرض هويته بشكل مشوّق." } , quote: { en: "The best thing about the work is that he captured the feeling of the place, not just designed posts. The photos and videos made the beauty and details of the place look much better.", ar: "أجمل حاجة في الشغل إنه قدر ينقل إحساس المكان مش مجرد يصمم بوستات. الصور والفيديوهات خلت جمال المكان وتفاصيله يظهروا بشكل أحلى بكتير." } },
    { name: "Old Wolf Pet Store", role: { en: "Social Media Design", ar: "تصميم سوشيال ميديا" },
      text: { en: "Designed creative and eye-catching social media posts to showcase pet products, attract attention, and strengthen the brand's online presence.", ar: "صممت بوستات سوشيال ميديا إبداعية ولافتة بتعرض منتجات الحيوانات الأليفة وتجذب الانتباه وتقوّي حضور البراند أونلاين." } , quote: { en: "Working with Kyrilos was easy and pleasant, and he understood that our content needs to feel close to people who love animals. The designs were cheerful and a great fit for the brand.", ar: "التعامل مع كيرلس كان سهل ولطيف، وكان فاهم إن المحتوى بتاعنا محتاج يكون قريب من الناس اللي بتحب الحيوانات. التصميمات كانت مبهجة ومناسبة جدًا لطبيعة البراند." } },
  ],

  // Real client quotes (only when a client really said it). Empty hides the section.   { quote: {en, ar}, name, role: {en, ar} }
  testimonials: [],
  // "Words from friends & clients" section. Visitors post, you approve. Fill this in to turn it on when the site is hosted
  // (Vercel, Netlify, GitHub Pages…). Steps are in GUESTBOOK-SETUP.md. Leave both empty and the section stays hidden.
  guestbook: { firebase: { projectId: "", apiKey: "" } },

  siteUrl: "",                           // your domain once it's live, e.g. "https://kyrilosayman.com"

  // The year shown on the hero panel. Remove this line to use the current year automatically.
  portfolioYear: 2027,

  // The order of the skill pages. Each name needs a file in content/skills/ and a matching .html page.
  skills: ["web", "graphic", "video", "real-estate"],

  intro: {
    en: "Graphic designer and video editor with {since:2022-01}+ years of freelance work for hospitals, malls, schools and hotels. Also a real estate sales & marketing specialist at K Invest in Sheikh Zayed.",
    ar: "مصمم جرافيك ومونتير بخبرة أكتر من {since:2022-01} سنين فريلانس مع مستشفيات ومولات ومنصات تعليمية وفنادق. وكمان أخصائي مبيعات وتسويق عقاري في K Invest بالشيخ زايد.",
  },

  // Big sentence under the hero. Put *stars* around the words to colour them.
  statement: {
    en: "One person for the whole job: I *design, edit, market and sell*, so your brand speaks with one voice.",
    ar: "شخص واحد للشغلانة كلها: *بصمم وبمنتج وبسوّق وببيع*، عشان البراند بتاعك يتكلم بصوت واحد.",
  },

  // Optional: a wide photo for the opening hero, e.g. "assets/images/hero.jpg".
  // Leave it empty to use the built-in abstract artwork.
  heroImage: "",

  // Optional looping background video (a file in assets/ or a link). It plays at half speed behind everything; if it cannot load, the moving artwork shows instead.
  heroVideo: "assets/video/hero.mp4",

  about: [
    {
      en: "I'm a versatile creative working across graphic design, video editing, marketing and sales. I produce visual content, manage social media and market real estate, with a strong focus on clear communication with clients.",
      ar: "أنا مبدع متعدد المهارات، بشتغل في الجرافيك والمونتاج والتسويق والمبيعات. بعمل محتوى بصري، وبدير سوشيال ميديا، وبسوّق عقارات، وأهم حاجة عندي التواصل الواضح مع العميل.",
    },
    {
      en: "My background in sales and customer service taught me what audiences actually respond to. I'm studying Management Information Systems, combining technology with creativity to build practical digital solutions.",
      ar: "شغلي في المبيعات وخدمة العملاء علّمني الناس بتتفاعل مع إيه فعلًا. وبدرس نظم معلومات إدارية، عشان أجمع بين التكنولوجيا والإبداع وأعمل حلول رقمية عملية.",
    },
  ],

  /* Big numbers on the home page. Each one is worked out automatically:
       { since: "2022-01" }            years since a date
       { since: "2024-03", step: 0.5 } years in half steps
       { count: "clients" }            number of clients in experience.js
       { count: "deals" }              sum of "deals" in your skill projects
       { value: "10" }                 a fixed number you type yourself      */
  stats: [
    { since: "2022-01", suffix: "+", label: { en: "years designing", ar: "سنين تصميم" } },
    { count: "clients", label: { en: "brands I've worked with", ar: "براندات اشتغلت معاها" } },
    { since: "2024-03", step: 0.5, suffix: "+", label: { en: "years in real estate", ar: "سنين في العقارات" } },
    { count: "deals", label: { en: "property deals closed", ar: "صفقات عقارية اتقفلت" } },
  ],

  facts: [
    { label: { en: "Based in", ar: "المكان" }, value: { en: "Sheikh Zayed, Giza", ar: "الشيخ زايد، الجيزة" } },
    { label: { en: "Studying", ar: "الدراسة" }, value: { en: "Management Information Systems", ar: "نظم المعلومات الإدارية" } },
    { label: { en: "Languages", ar: "اللغات" }, value: { en: "Arabic · English", ar: "عربي · إنجليزي" } },
    { label: { en: "Works", ar: "الشغل" }, value: { en: "Freelance + K Invest", ar: "فريلانس + K Invest" } },
  ],

  contact: {
    email: "kyrilosayman12@gmail.com",
    whatsapp: "201208495571",          // country code first, no + or spaces
    phoneDisplay: "+20 120 849 5571",
  },

  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/kyrilos-ayman-kero007kr/" },
    { label: "Behance", url: "https://www.behance.net/kyrilosayman" },
    { label: "GitHub", url: "https://github.com/kyrilos86" },
    { label: "Certificates", url: "https://www.credential.net/profile/kyrilosayman007/wallet" },
  ],

  // The scrolling strip of tools under the home hero
  tools: ["Photoshop", "Illustrator", "Premiere Pro", "After Effects", "CapCut", "Canva",
          "HTML", "CSS", "WordPress", "Python", "Excel", "Facebook", "Instagram", "TikTok"],
};
