export type Locale = "ar" | "en";
export type Theme = "light" | "dark";

export type Agent = {
  id: "thaki" | "nadeem" | "areef" | "gawdat" | "faheem";
  name: string;
  title: string;
  summary: string;
  details: string[];
  cardImage: string;
  avatar: string;
  color: string;
  softColor: string;
};

type Copy = {
  nav: { home: string; platforms: string; contact: string; language: string; theme: string };
  hero: string;
  trusted: string;
  feature: { eyebrow: string; title: string; description: string };
  team: { title: string; subtitle: string; hint: string; visit: string };
  cta: { title: string; subtitle: string };
  timeline: { title: string; subtitle: string };
  footer: { follow: string; contact: string; quick: string; tagline: string; rights: string };
  agents: Agent[];
};

const agentVisuals = {
  thaki: { cardImage: "/assets/card-thaki.png", avatar: "/assets/av-thaki.png", color: "#6e3dbe", softColor: "#efe6ff" },
  nadeem: { cardImage: "/assets/card-nadeem.png", avatar: "/assets/av-nadeem.png", color: "#e0b23c", softColor: "#fff3cc" },
  areef: { cardImage: "/assets/card-areef.png", avatar: "/assets/av-areef.png", color: "#b5333f", softColor: "#ffd9de" },
  gawdat: { cardImage: "/assets/card-gawdat.png", avatar: "/assets/av-gawdat.png", color: "#6e9bd8", softColor: "#e0f0ff" },
  faheem: { cardImage: "/assets/card-faheem.png", avatar: "/assets/av-faheem.png", color: "#3e9e6e", softColor: "#d6f7e6" },
};

export const content: Record<Locale, Copy> = {
  ar: {
    nav: { home: "الرئيسية", platforms: "المنصات", contact: "تواصل معنا", language: "تغيير اللغة", theme: "تغيير المظهر" },
    hero: "أدوات ذكية تساعد الشركات على التحليل، الأتمتة، خدمة العملاء، التسويق، واتخاذ قرارات أسرع.",
    trusted: "شركات وثقت بنا",
    feature: {
      eyebrow: "جودت \"وكيل تحليل الفجوات والامتثال\"",
      title: "اكتشف أكثر أدواتنا استخداماً في الشركات العالمية",
      description: "وكيل ذكاء اصطناعي يساعد الشركات على مراجعة وضعها الحالي، اكتشاف الفجوات التشغيلية أو التنظيمية، وتحليل مدى الالتزام بالمعايير والسياسات المطلوبة. يعمل كأداة ذكية لتحديد نقاط الضعف، ترتيب الأولويات، وتقديم توصيات واضحة تساعد الإدارة على تحسين الأداء وتقليل المخاطر.",
    },
    team: {
      title: "فريقك الذكي في مكان واحد",
      subtitle: "مجموعة من وكلاء الذكاء الاصطناعي المصممين لمساعدة شركتك على الرد، التأهيل، المتابعة، التحليل، واتخاذ قرارات أسرع.",
      hint: "مرّر المؤشر أو اضغط على أي وكيل لعرض التفاصيل الكاملة",
      visit: "زيارة الموقع",
    },
    cta: {
      title: "ابدأ رحلتك مع أدوات AI المصممة لعملك",
      subtitle: "اختر الوكيل الذكي المناسب لشركتك، أو دعنا نصمم لك حلاً مخصصاً يساعد فريقك على العمل بكفاءة أكبر.",
    },
    timeline: {
      title: "اختار ما يناسب شركتك",
      subtitle: "فريق متكامل من وكلاء الذكاء الاصطناعي مصمم لمساعدة شركتك على التطور السريع",
    },
    footer: {
      follow: "تابعنا على",
      contact: "تواصل معنا",
      quick: "الروابط سريعة",
      tagline: "دليلك الذكي لنمو شركتك",
      rights: "جميع الحقوق محفوظة جودت 2026",
    },
    agents: [
      {
        id: "thaki", name: "ذكي", title: "منصة ذكاء تسويقي موحدة",
        summary: "منصة تجمع بيانات التسويق والمبيعات من مصادر متعددة وتحولها إلى رؤى وخطط نمو قابلة للتنفيذ.",
        details: ["منصة تجمع بيانات التسويق والمبيعات من مصادر متعددة وتحولها إلى رؤى وخطط نمو قابلة للتنفيذ.", "تحليل شامل للهوية الرقمية يشمل وسائل التواصل الاجتماعي، سمعة العلامة التجارية، الموقع الإلكتروني، مع إمكانية مقارنة الأداء بالمنافسين.", "مساعد ذكاء أعمال يحلل بيانات CRM ويجيب على الأسئلة التحليلية ويكشف فرص النمو والبيع المتقاطعة.", "توصيات استراتيجية مدعومة بالذكاء الاصطناعي تحدد نقاط القوة والضعف وتقترح خطوات عملية لتحسين النتائج."],
        ...agentVisuals.thaki,
      },
      {
        id: "nadeem", name: "نديم", title: "مساعد تعليمي ذكي",
        summary: "دعم تعليمي شخصي على مدار الساعة مع متابعة مستوى كل طالب وتقديم شروحات وتمارين تناسب احتياجاته.",
        details: ["مساعد تعليمي ذكي يتعلم من محتوى وأسلوب المدرس ليجيب على أسئلة الطلاب بنفس طريقة الشرح والمنهجية.", "دعم تعليمي شخصي على مدار الساعة مع متابعة مستوى كل طالب وتقديم شروحات وتمارين تناسب احتياجاته.", "إنشاء الاختبارات والواجبات تلقائياً بما يوافق أهداف المقرر ومستوى الطلاب.", "لوحة تحليلات متقدمة تعرض تقدم الطلاب والفجوات التعليمية وأنماط التعلم."],
        ...agentVisuals.nadeem,
      },
      {
        id: "areef", name: "عارف", title: "مساعدك الذكي لمعرفة الأخبار",
        summary: "متابعة ذكية لأخبار وتطورات القطاع مع ملخصات دورية تركز على أهم المستجدات والاتجاهات.",
        details: ["متابعة ذكية لأخبار وتطورات القطاع مع ملخصات يومية وأسبوعية وشهرية.", "إنشاء مقالات احترافية محسنة لمحركات البحث جاهزة للنشر.", "إنتاج مجلة رقمية شهرية تلقائياً تضم أبرز أخبار وتحليلات القطاع.", "بناء الريادة الفكرية من خلال تحويل المعلومات إلى محتوى مستمر يعزز الظهور والمصداقية."],
        ...agentVisuals.areef,
      },
      {
        id: "gawdat", name: "جودت", title: "تحليل فجوات والامتثال",
        summary: "تقييم الوضع الحالي وتحديد المتطلبات الناقصة من خلال معايير وجدول زمني واضح قابل للتنفيذ.",
        details: ["يقوم بتقييم الوضع الحالي وتحديد المتطلبات الناقصة للوصول إلى الاعتماد.", "خطة تنفيذ خطوة بخطوة تحول متطلبات المعايير إلى مهام واضحة وجدول زمني قابل للتنفيذ.", "إدارة وإعداد وثائق الامتثال من خلال قوالب وسياسات ونماذج جاهزة.", "الاستعداد الكامل للمراجعة عبر تدقيق داخلي وقوائم تحقق وتقييم جاهزية."],
        ...agentVisuals.gawdat,
      },
      {
        id: "faheem", name: "فهيم", title: "وكيل مبيعات ذكي",
        summary: "يعمل 24/7 ليرد على استفسارات العملاء ويؤهل العملاء المحتملين ويساعد في إتمام عمليات البيع تلقائياً.",
        details: ["يعمل 24/7 ليرد على استفسارات العملاء ويؤهل العملاء المحتملين ويساعد في إتمام عمليات البيع تلقائياً.", "محادثات طبيعية مدعومة بالذكاء الاصطناعي تفهم سياق الحديث وتتعامل مع الاعتراضات.", "تكامل مع واتساب وإنستغرام وفيسبوك ماسنجر لإدارة المحادثات من مكان واحد.", "لوحة تحكم ومتابعة مباشرة مع إمكانية مراجعة أداء الوكيل والتدخل اليدوي عند الحاجة."],
        ...agentVisuals.faheem,
      },
    ],
  },
  en: {
    nav: { home: "Home", platforms: "Platforms", contact: "Contact us", language: "Change language", theme: "Change theme" },
    hero: "Smart tools that help companies analyze, automate, serve customers, market, and make faster decisions.",
    trusted: "Companies that trust us",
    feature: {
      eyebrow: "Gawdat — Gap Analysis & Compliance Agent",
      title: "Discover our most-used tool in global companies",
      description: "An AI agent that reviews your current position, uncovers operational and organizational gaps, and analyzes compliance with required standards and policies. It identifies weaknesses, prioritizes action, and gives management clear recommendations to improve performance and reduce risk.",
    },
    team: {
      title: "Your smart team in one place",
      subtitle: "A group of AI agents designed to help your company respond, qualify, follow up, analyze, and make faster decisions.",
      hint: "Hover over or tap an agent to view full details",
      visit: "Visit website",
    },
    cta: {
      title: "Start your journey with AI tools built for your work",
      subtitle: "Choose the right smart agent for your company, or let us design a custom solution that helps your team work more efficiently.",
    },
    timeline: {
      title: "Choose what fits your company",
      subtitle: "A complete team of AI agents designed to help your company grow faster",
    },
    footer: { follow: "Follow us", contact: "Contact us", quick: "Quick links", tagline: "Your smart guide to business growth", rights: "All rights reserved, Gawdat 2026" },
    agents: [
      { id: "thaki", name: "Thaki", title: "Unified marketing intelligence", summary: "A platform that turns marketing and sales data from multiple sources into actionable insights and growth plans.", details: ["Unifies marketing and sales data into actionable insights and growth plans.", "Analyzes your digital identity, social presence, brand reputation, website, and competitors.", "An AI business analyst examines CRM data and uncovers growth opportunities.", "Strategic recommendations explain performance and suggest practical improvements."], ...agentVisuals.thaki },
      { id: "nadeem", name: "Nadeem", title: "Smart learning assistant", summary: "Personal learning support around the clock, with progress tracking and exercises tailored to every student.", details: ["Learns from the teacher’s content and style to answer students consistently.", "Provides personal, around-the-clock learning support.", "Creates tests and assignments aligned with course goals.", "Advanced analytics reveal progress, learning gaps, and learning patterns."], ...agentVisuals.nadeem },
      { id: "areef", name: "Areef", title: "Your smart news assistant", summary: "Intelligent industry monitoring with regular summaries focused on the developments and trends that matter.", details: ["Tracks industry news with daily, weekly, and monthly summaries.", "Creates professional search-optimized articles ready to publish.", "Automatically produces a polished monthly digital magazine.", "Builds thought leadership through consistent, credible content."], ...agentVisuals.areef },
      { id: "gawdat", name: "Gawdat", title: "Gap analysis & compliance", summary: "Assesses your current position and turns missing requirements into clear standards and an actionable timeline.", details: ["Assesses the current position and missing requirements for accreditation.", "Turns standards into clear tasks and an actionable schedule.", "Manages compliance documents with ready-made policies and templates.", "Improves audit readiness through internal checks and readiness assessments."], ...agentVisuals.gawdat },
      { id: "faheem", name: "Faheem", title: "Smart sales agent", summary: "Works 24/7 to answer questions, qualify prospects, and help complete sales automatically.", details: ["Answers customers, qualifies prospects, and supports sales 24/7.", "Natural AI conversations understand context and handle objections.", "Connects WhatsApp, Instagram, and Facebook Messenger in one place.", "Live supervision lets teams review performance and step in when needed."], ...agentVisuals.faheem },
    ],
  },
};

export const trustedLogos = ["logo-tour.png", "logo6.png", "logo2.png", "logo3.png", "logo4.png"];
