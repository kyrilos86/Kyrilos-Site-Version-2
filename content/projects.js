/* =====================================================================
   PROJECTS  —  the only file you edit to add, change or remove work.
   ---------------------------------------------------------------------
   One entry per project, inside the list below. To ADD one: copy any
   entry, paste it where you want it to appear, change the fields.
   To REMOVE one: delete its block (or add  hidden: true  to keep it
   but hide it). The order here is the order on the site.

   skill     which page it belongs to:  "web" | "graphic" | "video" |
             "real-estate".  It can show on several pages:
             skill: ["video", "graphic"]
   title, desc      { en: "...", ar: "..." }   (title is required)
   from, to         "2026" or "2026-03"; leave "to" out for one date,
                    write  to: null  for ongoing ("2024 – Now")
   tags             ["Website"]  → small labels (Arabic names: content/ui.js → tags)
   cover            "assets/images/web/site.jpg"   card image
   slug             graphic brands only: the anchor on the "All brands" page
   images           ["a.jpg", "b.jpg"]             opens as a gallery
   video            "assets/videos/clip.mp4"
   videos           ["assets/videos/a/01.mp4", "https://youtu.be/ID"]   several videos → a gallery
   youtube / vimeo  the video ID from the link
   link / behance / github   adds a button
   preview          short muted clip that plays on hover
   metric           { en: "+240% reach", ar: "+240% وصول" }
   meta             small text on the right (replaces the dates)
   stack / features / links   web: tech chips, bullet points, and [{kind:"live"|"code", url}] buttons for the case-study section
   units            real estate: [{ price, place? }] one per deal, shown as a list on the page
   kind / place    real estate: "sold" or "rented", and where (used by units)
   deals            a number; counts toward the "deals closed" stat
   sample           true → shows a "Sample" badge
   hidden           true → keep it here but do not show it
   ===================================================================== */
window.SITE = window.SITE || {};

SITE.projects = [

  /* ── WEB DESIGN ───────────────────────────────────────── */
  {
    skill: "web",
    title: { en: "KyrilosTech", ar: "KyrilosTech" },
    desc: { en: "Arabic RTL learning platform in a cyberpunk neon style: course pages, timed exams, results, printable certificates, feedback and Firebase login. HTML, CSS, JavaScript.", ar: "منصة تعليمية بالعربي (RTL) بتصميم Cyberpunk نيون: صفحات كورسات، وامتحانات بمؤقت، ونتائج، وشهادات قابلة للطباعة، وفيدباك، وتسجيل دخول Firebase. HTML وCSS وJavaScript." },
    from: "2026", tags: ["Website"], cover: "assets/images/web/site-1.webp", link: "https://kyrilos-edu-platform.vercel.app/",
    stack: ["HTML5", "CSS3", "JavaScript ES6+", "Firebase Auth", "Firestore"],
    features: { en: ["Course search and filter, with a detail page per course", "Interactive exams with a timer, then a results page with statistics", "Printable certificate for students who score 60% or more", "Feedback and ratings, FAQ, mobile menu, custom 404", "Real accounts on Firebase, or a local fallback mode"], ar: ["بحث وفلترة في الكورسات، وصفحة تفاصيل لكل كورس", "امتحانات تفاعلية بمؤقت، وصفحة نتائج بإحصائيات", "شهادة إتمام قابلة للطباعة لمن يجتاز 60% أو أكتر", "تقييمات وفيدباك، وأسئلة شائعة، وقائمة موبايل، وصفحة 404 مخصصة", "حسابات حقيقية على Firebase، أو وضع محلي احتياطي"] },
    links: [{ kind: "live", url: "https://kyrilos-edu-platform.vercel.app/" }],
  },
  {
    skill: "web",
    title: { en: "Taiba Academy assistant", ar: "مساعد طيبة الذكي" },
    desc: { en: "Arabic student chat assistant (installable PWA) with an offline knowledge base and a Gemini layer on a Vercel serverless function. Voice input, file upload, GPA calculator, schedule and tickets.", ar: "مساعد شات عربي للطلاب (PWA قابل للتثبيت) بقاعدة معرفة تشتغل بدون إنترنت وطبقة Gemini على Vercel Serverless. إدخال صوتي، ورفع ملفات، وحاسبة معدل، وجدول، وتذاكر." },
    from: "2026", tags: ["Website"], cover: "assets/images/web/site-2.webp", link: "https://kyrillos-academic-ai-2tbr.vercel.app/",
    stack: ["HTML / CSS / JS", "Vercel Serverless", "Gemini API", "PWA"],
    features: { en: ["Knowledge base that answers without internet or an API key", "Gemini rewrites answers from the knowledge base only, with rate limiting", "Voice questions in Egyptian Arabic and file upload (images, PDF, Word)", "GPA calculator, lecture schedule, academic calendar and local tickets", "Installable PWA with a network-first service worker"], ar: ["قاعدة معرفة بتجاوب بدون إنترنت أو مفتاح API", "Gemini بيصيغ الرد من قاعدة المعرفة بس، مع تحديد معدل الطلبات", "أسئلة صوتية بالعامية المصرية ورفع ملفات (صور وPDF وWord)", "حاسبة معدل تراكمي، وجدول محاضرات، وتقويم أكاديمي، وتذاكر", "PWA قابل للتثبيت وService Worker بنمط network-first"] },
    links: [{ kind: "live", url: "https://kyrillos-academic-ai-2tbr.vercel.app/" }],
  },
  {
    skill: "web",
    title: { en: "This portfolio", ar: "البورتفوليو ده" },
    desc: { en: "Bilingual editorial site with scroll animations, built in plain HTML, CSS and JavaScript.", ar: "موقع بلغتين فيه أنيميشن مع السكرول، معمول بـ HTML و CSS و JavaScript." },
    from: "2026", tags: ["Website"], cover: "assets/images/web/portfolio.webp", link: "https://github.com/kyrilos86",
    stack: ["HTML", "CSS", "JavaScript"],
    features: { en: ["Bilingual English and Arabic, with full right-to-left layout", "All content in editable files, no build step", "Scroll animations that play both ways and respect reduced motion", "Four skill pages, each a standalone page"], ar: ["بلغتين عربي وإنجليزي، مع اتجاه كامل من اليمين لليسار", "كل المحتوى في ملفات سهلة التعديل، من غير build", "أنيميشن مع السكرول بيشتغل في الاتجاهين وبيحترم تقليل الحركة", "أربع صفحات مهارات، كل واحدة صفحة مستقلة"] },
    links: [{ kind: "code", url: "https://github.com/kyrilos86" }],
  },
  {
    skill: "web",
    title: { en: "Retail Sales EDA", ar: "تحليل مبيعات تجزئة" },
    desc: { en: "End-to-end EDA on 12K synthetic retail orders: data generation, cleaning, KPIs, trends by month, region, category and age, and a 7-chart dashboard. Python, Pandas, Matplotlib, Seaborn.", ar: "تحليل بيانات كامل على 12 ألف طلب تجزئة تجريبي: توليد البيانات، وتنضيفها، ومؤشرات الأداء، واتجاهات حسب الشهر والمنطقة والفئة والعمر، وداشبورد من 7 رسومات. Python وPandas وMatplotlib وSeaborn." },
    from: "2026", tags: ["Data analysis"], cover: "assets/images/web/retail.webp", link: "https://github.com/kyrilos86/retail-sales-eda",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    features: { en: ["12,000 synthetic orders with seasonality, regional and category effects", "Cleaning: 120 duplicates, 15 impossible ages and about 550 missing values handled", "Revenue $2.70M; Electronics is about 53% of it; peak in December", "Revenue tracks unit price (r 0.82) far more than quantity (0.10)", "7 charts plus one combined dashboard, with insights written automatically"], ar: ["12 ألف طلب تجريبي فيها موسمية وتأثير للمنطقة والفئة", "تنضيف: 120 صف مكرر و15 عمر مستحيل وحوالي 550 قيمة ناقصة", "الإيرادات 2.70 مليون دولار، الإلكترونيات حوالي 53% منها، والذروة في ديسمبر", "الإيراد مرتبط بسعر الوحدة (0.82) أكتر بكتير من الكمية (0.10)", "7 رسومات وداشبورد مجمّع، والاستنتاجات بتتكتب تلقائي"] },
    links: [{ kind: "code", url: "https://github.com/kyrilos86/retail-sales-eda" }],
  },

  /* ── GRAPHIC DESIGN ───────────────────────────────────────── */
  /* A brand with  images: [...]  also gets its own gallery section on the graphic page.
     The first image is the card cover. */
  {
    skill: "graphic", slug: "creative-concepts",
    title: { en: "Creative concepts", ar: "أفكار إبداعية" },
    desc: { en: "Photo manipulation and concept ads: a dental campaign and an Eid greeting.", ar: "فوتوموتاج وإعلانات بفكرة: حملة لعيادة أسنان وتهنئة عيد." },
    tags: ["Creative"],
    cover: "assets/images/graphic/creative-concepts/01.webp",
    images: ["assets/images/graphic/creative-concepts/01.webp", "assets/images/graphic/creative-concepts/02.webp"],
  },
  {
    skill: "graphic", slug: "k-invest",
    title: { en: "K Invest", ar: "K Invest" },
    desc: { en: "Real estate social media posts with a local, funny voice.", ar: "بوستات عقارية للسوشيال ميديا بروح مصرية خفيفة." },
    tags: ["Real estate"],
    cover: "assets/images/graphic/k-invest/01.webp",
    images: ["assets/images/graphic/k-invest/01.webp", "assets/images/graphic/k-invest/02.webp"],
  },
  {
    skill: "graphic", slug: "saint-therese",
    title: { en: "St. Thérèse Hospital", ar: "مستشفى سانت تريز" },
    desc: { en: "Medical social media content for the hospital's departments.", ar: "محتوى طبي للسوشيال ميديا لأقسام المستشفى." },
    tags: ["Healthcare"],
    cover: "assets/images/graphic/saint-therese/01.webp",
    images: ["assets/images/graphic/saint-therese/01.webp", "assets/images/graphic/saint-therese/02.webp", "assets/images/graphic/saint-therese/03.webp", "assets/images/graphic/saint-therese/04.webp", "assets/images/graphic/saint-therese/05.webp", "assets/images/graphic/saint-therese/06.webp", "assets/images/graphic/saint-therese/07.webp", "assets/images/graphic/saint-therese/08.webp", "assets/images/graphic/saint-therese/09.webp", "assets/images/graphic/saint-therese/10.webp"],
  },
  {
    skill: "graphic", slug: "city-mall-shoubra",
    title: { en: "City Mall Shoubra", ar: "سيتي مول شبرا" },
    desc: { en: "Advertising and lifestyle content for the mall.", ar: "إعلانات ومحتوى لايف ستايل للمول." },
    tags: ["Retail"],
    cover: "assets/images/graphic/city-mall-shoubra/01.webp",
    images: ["assets/images/graphic/city-mall-shoubra/01.webp", "assets/images/graphic/city-mall-shoubra/02.webp", "assets/images/graphic/city-mall-shoubra/03.webp", "assets/images/graphic/city-mall-shoubra/04.webp", "assets/images/graphic/city-mall-shoubra/05.webp", "assets/images/graphic/city-mall-shoubra/06.webp", "assets/images/graphic/city-mall-shoubra/07.webp", "assets/images/graphic/city-mall-shoubra/08.webp", "assets/images/graphic/city-mall-shoubra/09.webp"],
  },
  {
    skill: "graphic", slug: "panorama-lodge",
    title: { en: "Panorama Lodge Nuweiba", ar: "بانوراما لودج نويبع" },
    desc: { en: "Booking posts for a Red Sea lodge.", ar: "بوستات حجز لفندق على البحر الأحمر." },
    tags: ["Tourism"],
    cover: "assets/images/graphic/panorama-lodge/01.webp",
    images: ["assets/images/graphic/panorama-lodge/01.webp", "assets/images/graphic/panorama-lodge/02.webp", "assets/images/graphic/panorama-lodge/03.webp", "assets/images/graphic/panorama-lodge/04.webp", "assets/images/graphic/panorama-lodge/05.webp", "assets/images/graphic/panorama-lodge/06.webp", "assets/images/graphic/panorama-lodge/07.webp", "assets/images/graphic/panorama-lodge/08.webp", "assets/images/graphic/panorama-lodge/09.webp"],
  },
  {
    skill: "graphic", slug: "old-wolf",
    title: { en: "Old Wolf Pet Store", ar: "أولد وولف بت ستور" },
    desc: { en: "Branded posts and seasonal greetings for a pet store.", ar: "بوستات بهوية البراند وتهاني المواسم لمتجر حيوانات أليفة." },
    tags: ["Branding"],
    cover: "assets/images/graphic/old-wolf/01.webp",
    images: ["assets/images/graphic/old-wolf/01.webp", "assets/images/graphic/old-wolf/02.webp", "assets/images/graphic/old-wolf/03.webp", "assets/images/graphic/old-wolf/04.webp", "assets/images/graphic/old-wolf/05.webp", "assets/images/graphic/old-wolf/06.webp"],
  },
  {
    skill: "graphic", slug: "social-media-products",
    title: { en: "Social media products", ar: "منتجات سوشيال ميديا" },
    desc: { en: "Product ads for food, beverage and care brands.", ar: "إعلانات منتجات لبراندات أغذية ومشروبات وعناية." },
    tags: ["Social media"],
    cover: "assets/images/graphic/social-media-products/01.webp",
    images: ["assets/images/graphic/social-media-products/01.webp", "assets/images/graphic/social-media-products/02.webp", "assets/images/graphic/social-media-products/03.webp", "assets/images/graphic/social-media-products/04.webp", "assets/images/graphic/social-media-products/05.webp", "assets/images/graphic/social-media-products/06.webp", "assets/images/graphic/social-media-products/07.webp"],
  },
  {
    skill: "graphic", slug: "reach",
    title: { en: "RYYCH", ar: "RYYCH" },
    desc: { en: "Seasonal offers and campaign posts for an online learning platform.", ar: "عروض مواسم وبوستات حملات لمنصة تعليم أونلاين." },
    tags: ["Education"],
    cover: "assets/images/graphic/reach/01.webp",
    images: ["assets/images/graphic/reach/01.webp", "assets/images/graphic/reach/02.webp", "assets/images/graphic/reach/03.webp", "assets/images/graphic/reach/04.webp", "assets/images/graphic/reach/05.webp", "assets/images/graphic/reach/06.webp", "assets/images/graphic/reach/07.webp", "assets/images/graphic/reach/08.webp"],
  },
  { skill: "graphic", title: { en: "Fire-rated doors company", ar: "شركة أبواب مقاومة للحريق" }, desc: { en: "Social media carousel and product mockups.", ar: "كاروسيل سوشيال ميديا وموكابس للمنتجات." }, tags: ["Industrial"], behance: "https://www.behance.net/gallery/240397781/Fire-Rated-Doors-Industrial-Visual-Design-Branding" },
  { skill: "graphic", title: { en: "Social media posts · vol. 1", ar: "بوستات سوشيال ميديا · الجزء 1" }, desc: { en: "A collection of social media post designs.", ar: "مجموعة تصميمات بوستات سوشيال ميديا." }, tags: ["Branding"], behance: "https://www.behance.net/gallery/231323939/Social-media-posts-portfoliovol1" },
  { skill: "graphic", title: { en: "Modern social media campaign", ar: "حملة سوشيال ميديا حديثة" }, desc: { en: "A campaign concept for a sample brand.", ar: "فكرة حملة لبراند تجريبي." }, tags: ["Branding"], sample: true, behance: "https://www.behance.net/gallery/244940709/Modern-Social-Media-Campaign-Brand-XYZ" },
  { skill: "graphic", title: { en: "Graphic design portfolio 2026", ar: "بورتفوليو جرافيك 2026" }, desc: { en: "Selected branding and graphic work.", ar: "مختارات من أعمال الهوية والجرافيك." }, from: "2026", tags: ["Branding"], behance: "https://www.behance.net/gallery/240412513/Graphic-Design-Portfolio-Branding-2026" },

  /* ── VIDEO EDITING ───────────────────────────────────────── */
  /* Each brand = one card. Put its videos in  videos: [...]  (file paths or YouTube / Vimeo links);
     they open as a gallery with next / previous. Remove the // in front of cover and videos. */
  {
    skill: "video",
    title: { en: "Professional business advice", ar: "نصائح أعمال احترافية" },
    desc: { en: "A video series with business advice.", ar: "سلسلة فيديوهات بنصائح أعمال." },
    tags: ["Series"],
    cover: "assets/images/video/business-advice.webp",
    videos: [
      "https://www.youtube.com/shorts/UJ4rBwufRLc",
      "https://www.youtube.com/shorts/09Qj69e8xwY",
      "https://www.youtube.com/shorts/h72El9xiaNo",
      "https://www.youtube.com/shorts/RvvyodcULbo",
      "https://www.youtube.com/shorts/FtsS0HVct4k",
      "https://www.youtube.com/watch?v=hxN34yWEU_Q",
      "https://www.youtube.com/watch?v=7csVwkfIrx0",
      "https://www.youtube.com/watch?v=3Qc9e96MgcQ",
      "https://www.youtube.com/watch?v=YTT0IkQ6544",
      "https://www.youtube.com/watch?v=9JDTFBK9VVc",
      "https://www.youtube.com/watch?v=Ic0SyamGS9E",
      "https://www.youtube.com/watch?v=L1nIj-XTlUM",
      "https://www.youtube.com/watch?v=SCwvWl-l6zc",
      "https://www.youtube.com/watch?v=tLSP7uyDH50",
      "https://www.youtube.com/watch?v=-dqP8c9SJzA",
      "https://www.youtube.com/watch?v=uMkIFbsZtBA",
    ],
    link: "https://www.youtube.com/playlist?list=PLJ6HH-8duvW0",
    linkLabel: "Full playlist ↗",
  },
  {
    skill: "video",
    title: { en: "K Investment", ar: "K Investment" },
    desc: { en: "Listing videos for the real estate company, including District 9, 6th of October.", ar: "فيديوهات وحدات لشركة العقارات، منها الحي التاسع في 6 أكتوبر." },
    tags: ["Real estate"],
    from: "2024", to: null,
    cover: "assets/images/video/k-investment.webp",
    // videos: ["assets/videos/k-investment/district-9.mp4", "assets/videos/k-investment/02.mp4"],   // or YouTube links
  },
  {
    skill: "video",
    title: { en: "City Mall Shoubra", ar: "سيتي مول شبرا" },
    desc: { en: "Videos for the mall and the brands inside it: Amusement Park, El Abd Pastry and Yasmine El Sham.", ar: "فيديوهات للمول والبراندات اللي جواه: Amusement Park وEl Abd Pastry وYasmine El Sham." },
    tags: ["Retail"],
    cover: "assets/images/video/city-mall-shoubra.webp",
    videos: [
      { src: "https://www.youtube.com/watch?v=vG2NT7aWoLk", title: { en: "City Mall promo", ar: "إعلان سيتي مول" } },
      { src: "https://www.youtube.com/playlist?list=PLbST6NlXvZDg", title: { en: "Amusement Park", ar: "Amusement Park" } },
      { src: "https://www.youtube.com/playlist?list=PLSn5sp2Bf5M0", title: { en: "El Abd Pastry", ar: "El Abd Pastry" } },
      { src: "https://www.youtube.com/watch?v=TnpQS77zee8", title: { en: "Yasmine El Sham", ar: "Yasmine El Sham" } },
    ],
  },
  {
    skill: "video",
    title: { en: "Grieves Clothing Store", ar: "جريفز للملابس" },
    desc: { en: "Fashion reels for a clothing store.", ar: "ريلز أزياء لمتجر ملابس." },
    tags: ["Fashion"],
    cover: "assets/images/video/grieves.webp",
    videos: ["https://www.youtube.com/playlist?list=PLKHvKbgHtXiU"],
  },
  {
    skill: "video",
    title: { en: "Moroca Steel", ar: "موروكا ستيل" },
    desc: { en: "Product and brand videos for a steel company.", ar: "فيديوهات منتجات وبراند لشركة ستيل." },
    tags: ["Industrial"],
    cover: "assets/images/video/moroca-steel.webp",
    videos: ["https://www.youtube.com/playlist?list=PLdh-MrSKuhkk"],
  },
  {
    skill: "video",
    title: { en: "Old Wolf Pet Store", ar: "أولد وولف بت ستور" },
    desc: { en: "Short promotional edits for a pet store.", ar: "فيديوهات دعائية قصيرة لمتجر حيوانات أليفة." },
    tags: ["Retail"],
    cover: "assets/images/video/old-wolf.webp",
    videos: ["https://www.youtube.com/playlist?list=PLaUmbw_cWoos"],
  },
  {
    skill: "video",
    title: { en: "Panorama Lodge Nuweiba", ar: "بانوراما لودج نويبع" },
    desc: { en: "Promotional videos for a Red Sea lodge.", ar: "فيديوهات دعائية لفندق على البحر الأحمر." },
    tags: ["Tourism"],
    cover: "assets/images/video/panorama-lodge.webp",
    videos: [
      "https://www.youtube.com/watch?v=PcV7Z0q-hzM",
      "https://www.youtube.com/watch?v=iOgkuHbWx08",
    ],
    link: "https://www.youtube.com/playlist?list=PLUDOahfC8UZw",
    linkLabel: "Full playlist ↗",
  },
  {
    skill: "video",
    title: { en: "Fight edits · boxing trials", ar: "مونتاج قتال · تجارب ملاكمة" },
    desc: { en: "Boxing trial edits and fight highlights.", ar: "تجارب مونتاج ملاكمة ولقطات قتال." },
    tags: ["Sports"],
    cover: "assets/images/video/fight-edits.webp",
    videos: ["https://youtu.be/0AjoFbLptrA", "https://youtu.be/G-8eIa18uQ8"],
  },

  /* ── DIGITAL MARKETING ───────────────────────────────────────── */

  /* ── REAL ESTATE ───────────────────────────────────────── */
  /* Prices are in EGP; rents are per month. */
  {
    skill: "real-estate",
    title: { en: "Apartment sales · 6th of October", ar: "بيع شقق · 6 أكتوبر" },
    desc: { en: "Three apartments sold in 6th of October, from 185 to 205 m²: 2.75M, 3M and 4.5M EGP.", ar: "تلات شقق اتباعت في 6 أكتوبر، من 185 لـ 205 متر: 2.75 و3 و4.5 مليون جنيه." },
    meta: { en: "6th of October", ar: "6 أكتوبر" }, deals: 3, tags: ["Resale"],
    kind: "sold", place: { en: "District 9, 6th of October", ar: "الحي التاسع، 6 أكتوبر" },
    cover: "assets/images/art/real-estate-0.webp",
    images: ["assets/images/real-estate/sale-3.webp", "assets/images/real-estate/sale-1.webp", "assets/images/real-estate/sale-2.webp"],
    /* one entry per sold apartment, in the same order as images. price in EGP. */
    units: [
      { price: 2750000, area: 185, image: 0, place: { en: "District 9, 6th of October", ar: "الحي التاسع، 6 أكتوبر" } },
      { price: 4500000, area: 200, image: 1, place: { en: "Al-Fath Buildings, 6th of October", ar: "عمارات الفتح، 6 أكتوبر" } },
      { price: 3000000, area: 205, image: 2, place: { en: "District 9, 6th of October", ar: "الحي التاسع، 6 أكتوبر" } },
    ],
  },
  {
    skill: "real-estate",
    title: { en: "Rentals · Zed West", ar: "إيجارات · زد ويست" },
    desc: { en: "Three apartments rented in Zed West, Sheikh Zayed: 55K, 45K and 40K EGP a month.", ar: "تلات شقق اتأجرت في زد ويست، الشيخ زايد: 55 و45 و40 ألف جنيه في الشهر." },
    meta: { en: "Sheikh Zayed", ar: "الشيخ زايد" }, deals: 3, tags: ["Rentals"],
    cover: "assets/images/art/rental-2.webp",
    images: ["assets/images/real-estate/zed-1.webp", "assets/images/real-estate/zed-2.webp", "assets/images/real-estate/zed-3.webp"],
    /* one rent per ad (the order is arbitrary: change the prices to match the ads if you like) */
    units: [
      { price: 55000, image: 0, place: { en: "Zed West, Sheikh Zayed", ar: "زد ويست، الشيخ زايد" }, note: { en: "Furnished studio · floor 6", ar: "استوديو مفروش · دور 6" } },
      { price: 45000, image: 1, place: { en: "Zed West, Sheikh Zayed", ar: "زد ويست، الشيخ زايد" }, note: { en: "Hotel-style studio", ar: "استوديو فندقي" } },
      { price: 40000, image: 2, place: { en: "Zed West, Sheikh Zayed", ar: "زد ويست، الشيخ زايد" }, note: { en: "Furnished studio · floor 8", ar: "استوديو مفروش · دور 8" } },
    ],
    kind: "rented", place: { en: "Zed West, Sheikh Zayed", ar: "زد ويست، الشيخ زايد" },
  },
  {
    skill: "real-estate",
    title: { en: "Rentals · District 8 and Yasmine", ar: "إيجارات · الحي الثامن والياسمين" },
    desc: { en: "District 8, Sheikh Zayed: 30K a month. Yasmine: 35K a month.", ar: "الحي الثامن، الشيخ زايد: 30 ألف في الشهر. الياسمين: 35 ألف في الشهر." },
    meta: { en: "Sheikh Zayed", ar: "الشيخ زايد" }, deals: 2, tags: ["Rentals"],
    kind: "rented",
    cover: "assets/images/art/rental.webp",
    images: ["assets/images/real-estate/rent-1.webp"],
    units: [
      { price: 30000, place: { en: "District 8, Sheikh Zayed", ar: "الحي الثامن، الشيخ زايد" } },
      { price: 35000, area: 330, image: 0, place: { en: "Yasmine Compound, Sheikh Zayed (furnished)", ar: "كمبوند الياسمين، الشيخ زايد (مفروشة)" } },
    ],
  },
];
