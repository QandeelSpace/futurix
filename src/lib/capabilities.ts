export type Lang = "en" | "ar";
export type Bi = { en: string; ar: string };
export const bi = (en: string, ar: string): Bi => ({ en, ar });
export const localize = (value: Bi, lang: Lang) => value[lang];

export type Service = {
  slug: string;
  title: Bi;
  group: Bi;
  summary: Bi;
  disciplines: Bi[];
  roles: Bi[];
  offerings: Bi[];
  technologies: Bi[];
  deliverables: Bi[];
  applications: Bi[];
  methodology: Bi;
  quality: Bi;
  security: Bi;
  engagements: Bi[];
  availability: Bi;
  status: "existing-claim" | "proposed";
};

const commonAvailability = bi(
  "Scope and specialist availability are confirmed during discovery and commercial review.",
  "يُؤكَّد نطاق العمل وتوافر المتخصصين خلال الاستكشاف والمراجعة التجارية.",
);
const quality = bi(
  "Define acceptance criteria, review outputs and document release evidence with the partner.",
  "تُحدَّد معايير القبول وتُراجع المخرجات وتُوثَّق أدلة الإصدار مع الشريك.",
);
const security = bi(
  "Apply proportionate access controls, data handling and security review according to the approved scope.",
  "تُطبَّق ضوابط وصول ومعالجة بيانات ومراجعة أمنية ملائمة للنطاق المعتمد.",
);
const project = bi("End-to-end project delivery", "تسليم مشروع متكامل");
const team = bi("Dedicated technical team", "فريق تقني مخصص");
const consulting = bi("Specialist consulting", "استشارات تخصصية");

export const services: Service[] = [
  {
    slug: "software-engineering",
    title: bi("Software Engineering & Development", "هندسة وتطوير البرمجيات"),
    group: bi("Build", "البناء"),
    summary: bi(
      "Architecture, applications and integrations shaped around a defined product or enterprise need.",
      "تصميم البنية والتطبيقات والتكاملات وفق احتياج محدد للمنتج أو المؤسسة.",
    ),
    disciplines: [
      bi("Frontend and backend engineering", "هندسة الواجهات والخلفيات"),
      bi("Mobile and API engineering", "هندسة تطبيقات الهاتف وواجهات البرمجة"),
      bi("Solution architecture", "هندسة الحلول"),
    ],
    roles: [
      bi(
        "Frontend, backend and full-stack engineers",
        "مهندسو الواجهات والخلفيات والبرمجيات المتكاملة",
      ),
      bi(
        "Mobile developers and solution architects",
        "مطورو الهاتف ومهندسو الحلول",
      ),
      bi("API and integration specialists", "متخصصو واجهات البرمجة والتكامل"),
    ],
    offerings: [
      bi("Product and platform development", "تطوير المنتجات والمنصات"),
      bi("System integration and modernization", "تكامل الأنظمة وتحديثها"),
    ],
    technologies: [
      bi(
        "React, Next.js and TypeScript — subject to stack approval",
        "React وNext.js وTypeScript — رهن اعتماد الحزمة",
      ),
      bi(
        "Node.js, Python and relational databases — subject to verification",
        "Node.js وPython وقواعد البيانات العلائقية — رهن التحقق",
      ),
    ],
    deliverables: [
      bi("Architecture and technical specification", "بنية ومواصفات تقنية"),
      bi("Application, API and documentation", "تطبيق وواجهة برمجة وتوثيق"),
    ],
    applications: [
      bi("Digital products", "المنتجات الرقمية"),
      bi("Enterprise workflows", "سير العمل المؤسسي"),
    ],
    methodology: bi(
      "Discover requirements, design architecture, build iteratively, verify and hand over.",
      "استكشاف المتطلبات وتصميم البنية والبناء التكراري والتحقق والتسليم.",
    ),
    quality,
    security,
    engagements: [project, team, consulting],
    availability: commonAvailability,
    status: "proposed",
  },
  {
    slug: "cybersecurity",
    title: bi("Cybersecurity", "الأمن السيبراني"),
    group: bi("Protect", "الحماية"),
    summary: bi(
      "Security assessment, engineering and risk-informed improvement for approved environments.",
      "تقييم وهندسة أمنية وتحسين مستند إلى المخاطر للبيئات المعتمدة.",
    ),
    disciplines: [
      bi("Application and cloud security", "أمن التطبيقات والسحابة"),
      bi("Network security and GRC", "أمن الشبكات والحوكمة والمخاطر والامتثال"),
    ],
    roles: [
      bi(
        "Security and application security engineers",
        "مهندسو الأمن وأمن التطبيقات",
      ),
      bi(
        "Penetration testing and GRC specialists",
        "متخصصو اختبار الاختراق والحوكمة",
      ),
    ],
    offerings: [
      bi("Security reviews and hardening plans", "مراجعات الأمن وخطط التعزيز"),
      bi(
        "Authorized testing and risk assessment",
        "الاختبار المصرح به وتقييم المخاطر",
      ),
    ],
    technologies: [
      bi(
        "Approved assessment and monitoring tools only",
        "أدوات التقييم والمراقبة المعتمدة فقط",
      ),
    ],
    deliverables: [
      bi("Risk register and remediation roadmap", "سجل مخاطر وخارطة معالجة"),
      bi(
        "Security findings and verification report",
        "تقرير نتائج أمنية والتحقق منها",
      ),
    ],
    applications: [
      bi("Application protection", "حماية التطبيقات"),
      bi(
        "Cloud and infrastructure risk reduction",
        "خفض مخاطر السحابة والبنية التحتية",
      ),
    ],
    methodology: bi(
      "Authorize scope, assess exposure, prioritize fixes and verify remediation.",
      "اعتماد النطاق وتقييم التعرض وترتيب المعالجات والتحقق منها.",
    ),
    quality: bi(
      "Use reproducible findings, severity rationale and remediation verification.",
      "استخدام نتائج قابلة لإعادة الاختبار مع تبرير مستوى الخطورة والتحقق من المعالجة.",
    ),
    security: bi(
      "Testing requires written authorization, controlled access and agreed data handling.",
      "يتطلب الاختبار تصريحاً كتابياً ووصولاً مضبوطاً واتفاقاً على معالجة البيانات.",
    ),
    engagements: [consulting, project],
    availability: commonAvailability,
    status: "proposed",
  },
  {
    slug: "quality-engineering",
    title: bi("Quality Engineering & QA", "هندسة الجودة وضمانها"),
    group: bi("Assure", "ضمان الجودة"),
    summary: bi(
      "Structured functional and non-functional verification across the delivery lifecycle.",
      "تحقق منظم للوظائف والأداء وإمكانية الوصول عبر دورة التسليم.",
    ),
    disciplines: [
      bi("Manual and automated testing", "الاختبار اليدوي والآلي"),
      bi(
        "API, performance and accessibility testing",
        "اختبار الواجهات والأداء وإمكانية الوصول",
      ),
    ],
    roles: [
      bi("QA leads and manual testers", "قادة الجودة والمختبرون اليدويون"),
      bi(
        "Automation, performance and accessibility specialists",
        "متخصصو الأتمتة والأداء وإمكانية الوصول",
      ),
    ],
    offerings: [
      bi("Test strategy and execution", "استراتيجية الاختبار وتنفيذه"),
      bi("Automation and release verification", "الأتمتة والتحقق قبل الإصدار"),
    ],
    technologies: [
      bi(
        "Playwright, API and performance tooling — subject to approval",
        "Playwright وأدوات الواجهات والأداء — رهن الاعتماد",
      ),
    ],
    deliverables: [
      bi("Test plan and traceability", "خطة اختبار وتتبع المتطلبات"),
      bi("Defect and release evidence", "سجل العيوب وأدلة الإصدار"),
    ],
    applications: [
      bi("Reliable product releases", "إصدارات منتجات موثوقة"),
      bi("Regression risk control", "ضبط مخاطر التراجع"),
    ],
    methodology: bi(
      "Plan coverage, execute risk-based tests, triage findings and verify closure.",
      "تخطيط التغطية وتنفيذ اختبارات حسب المخاطر وفرز النتائج والتحقق من إغلاقها.",
    ),
    quality,
    security,
    engagements: [team, project, consulting],
    availability: commonAvailability,
    status: "proposed",
  },
  {
    slug: "ai-automation",
    title: bi(
      "Artificial Intelligence & Automation",
      "الذكاء الاصطناعي والأتمتة",
    ),
    group: bi("Intelligence", "الذكاء"),
    summary: bi(
      "Scoped AI workflows, model integration and automation with measurable evaluation criteria.",
      "سير عمل ذكاء اصطناعي وتكامل نماذج وأتمتة ضمن نطاق ومعايير تقييم محددة.",
    ),
    disciplines: [
      bi("AI and ML engineering", "هندسة الذكاء الاصطناعي والتعلم الآلي"),
      bi(
        "LLM integration and workflow automation",
        "تكامل النماذج اللغوية وأتمتة العمل",
      ),
    ],
    roles: [
      bi(
        "AI and machine learning engineers",
        "مهندسو الذكاء الاصطناعي والتعلم الآلي",
      ),
      bi("LLM integration specialists", "متخصصو تكامل النماذج اللغوية"),
    ],
    offerings: [
      bi(
        "AI feasibility and prototyping",
        "دراسة جدوى الذكاء الاصطناعي والنمذجة",
      ),
      bi("Workflow automation", "أتمتة سير العمل"),
    ],
    technologies: [
      bi(
        "Approved model APIs, Python and orchestration tools",
        "واجهات النماذج المعتمدة وPython وأدوات التنسيق",
      ),
    ],
    deliverables: [
      bi("Evaluation plan and prototype", "خطة تقييم ونموذج أولي"),
      bi(
        "Integrated workflow and monitoring design",
        "سير عمل متكامل وتصميم مراقبة",
      ),
    ],
    applications: [
      bi("Knowledge workflows", "سير عمل المعرفة"),
      bi("Operational automation", "الأتمتة التشغيلية"),
    ],
    methodology: bi(
      "Define use case and guardrails, prototype, evaluate and integrate where viable.",
      "تحديد الحالة والضوابط ثم النمذجة والتقييم والتكامل عند الجدوى.",
    ),
    quality: bi(
      "Assess output accuracy, failure modes and human review needs.",
      "تقييم دقة النتائج وحالات الفشل والحاجة إلى مراجعة بشرية.",
    ),
    security: bi(
      "Review data permissions, model provider terms and sensitive-data exposure.",
      "مراجعة أذونات البيانات وشروط مزود النموذج والتعرض للبيانات الحساسة.",
    ),
    engagements: [consulting, project, team],
    availability: commonAvailability,
    status: "proposed",
  },
  {
    slug: "cloud-devops",
    title: bi("Cloud, DevOps & DevSecOps", "السحابة وDevOps وDevSecOps"),
    group: bi("Operate", "التشغيل"),
    summary: bi(
      "Cloud architecture, delivery pipelines and operational practices for defined environments.",
      "بنية سحابية ومسارات تسليم وممارسات تشغيل لبيئات محددة.",
    ),
    disciplines: [
      bi(
        "Cloud architecture and platform engineering",
        "هندسة السحابة والمنصات",
      ),
      bi("CI/CD and DevSecOps", "التكامل والتسليم المستمر وDevSecOps"),
    ],
    roles: [
      bi("Cloud architects and engineers", "مهندسو ومعماريو السحابة"),
      bi(
        "DevOps, DevSecOps and reliability engineers",
        "مهندسو DevOps وDevSecOps والموثوقية",
      ),
    ],
    offerings: [
      bi("Infrastructure design and automation", "تصميم البنية وأتمتتها"),
      bi("Delivery pipeline setup", "إعداد مسارات التسليم"),
    ],
    technologies: [
      bi(
        "Cloud platforms, containers and infrastructure as code — platform approval required",
        "المنصات السحابية والحاويات والبنية كرمز — يتطلب اعتماد المنصة",
      ),
    ],
    deliverables: [
      bi("Infrastructure architecture and pipeline", "بنية تحتية ومسار تسليم"),
      bi("Runbooks and observability plan", "أدلة تشغيل وخطة مراقبة"),
    ],
    applications: [
      bi("Repeatable releases", "إصدارات قابلة للتكرار"),
      bi("Resilient operations", "عمليات مرنة"),
    ],
    methodology: bi(
      "Assess environment, design target state, automate, validate and transfer operations.",
      "تقييم البيئة وتصميم الوضع المستهدف ثم الأتمتة والتحقق ونقل التشغيل.",
    ),
    quality,
    security,
    engagements: [project, team, consulting],
    availability: commonAvailability,
    status: "proposed",
  },
  {
    slug: "data-engineering",
    title: bi("Data Engineering & Analytics", "هندسة البيانات والتحليلات"),
    group: bi("Intelligence", "الذكاء"),
    summary: bi(
      "Data pipelines, models and reporting designed for usable and governed information.",
      "مسارات ونماذج وتقارير بيانات مصممة لمعلومات قابلة للاستخدام ومحكومة.",
    ),
    disciplines: [
      bi("Data pipelines and modeling", "مسارات البيانات ونمذجتها"),
      bi("Analytics and business intelligence", "التحليلات وذكاء الأعمال"),
    ],
    roles: [
      bi("Data and database engineers", "مهندسو البيانات وقواعد البيانات"),
      bi(
        "Data analysts and BI specialists",
        "محللو البيانات ومتخصصو ذكاء الأعمال",
      ),
    ],
    offerings: [
      bi("Data integration and transformation", "تكامل البيانات وتحويلها"),
      bi("Analytics design", "تصميم التحليلات"),
    ],
    technologies: [
      bi(
        "SQL, Python and approved warehouse or BI platforms",
        "SQL وPython ومستودعات أو منصات ذكاء أعمال معتمدة",
      ),
    ],
    deliverables: [
      bi("Pipeline and data model", "مسار بيانات ونموذجها"),
      bi(
        "Dashboard specification and data dictionary",
        "مواصفات لوحة معلومات وقاموس بيانات",
      ),
    ],
    applications: [
      bi("Operational reporting", "التقارير التشغيلية"),
      bi("Decision support", "دعم القرار"),
    ],
    methodology: bi(
      "Profile sources, define governance, model data, build pipelines and validate outputs.",
      "تحليل المصادر وتحديد الحوكمة ونمذجة البيانات وبناء المسارات والتحقق من المخرجات.",
    ),
    quality,
    security,
    engagements: [project, team, consulting],
    availability: commonAvailability,
    status: "proposed",
  },
  {
    slug: "product-design",
    title: bi(
      "UI/UX & Digital Product Design",
      "تصميم تجربة المستخدم والمنتجات الرقمية",
    ),
    group: bi("Design", "التصميم"),
    summary: bi(
      "Research, interaction and interface design aligned to user and business outcomes.",
      "بحث وتصميم تفاعل وواجهات يراعي احتياجات المستخدم والهدف التجاري.",
    ),
    disciplines: [
      bi(
        "UX research and product design",
        "بحث تجربة المستخدم وتصميم المنتجات",
      ),
      bi("Design systems and interaction", "أنظمة التصميم والتفاعل"),
    ],
    roles: [
      bi("UI/UX and product designers", "مصممو الواجهات والمنتجات"),
      bi(
        "UX researchers and design system specialists",
        "باحثو تجربة المستخدم ومتخصصو أنظمة التصميم",
      ),
    ],
    offerings: [
      bi("Discovery and experience design", "الاستكشاف وتصميم التجربة"),
      bi(
        "Interface and design system development",
        "تطوير الواجهات وأنظمة التصميم",
      ),
    ],
    technologies: [
      bi(
        "Approved design, prototyping and accessibility tools",
        "أدوات التصميم والنمذجة وإمكانية الوصول المعتمدة",
      ),
    ],
    deliverables: [
      bi("User journeys and prototypes", "رحلات مستخدم ونماذج أولية"),
      bi(
        "Interface specification and component library",
        "مواصفات واجهة ومكتبة مكونات",
      ),
    ],
    applications: [
      bi("Product usability", "قابلية استخدام المنتج"),
      bi("Consistent digital channels", "اتساق القنوات الرقمية"),
    ],
    methodology: bi(
      "Research, map journeys, prototype, test and document implementation.",
      "البحث ورسم الرحلات والنمذجة والاختبار وتوثيق التنفيذ.",
    ),
    quality,
    security,
    engagements: [project, team, consulting],
    availability: commonAvailability,
    status: "proposed",
  },
  {
    slug: "enterprise-solutions",
    title: bi("Enterprise Solutions", "الحلول المؤسسية"),
    group: bi("Build", "البناء"),
    summary: bi(
      "Enterprise architecture and integration pathways for complex organizational systems.",
      "بنية مؤسسية ومسارات تكامل للأنظمة التنظيمية المعقدة.",
    ),
    disciplines: [
      bi("Enterprise architecture", "الهندسة المؤسسية"),
      bi("Systems and API integration", "تكامل الأنظمة وواجهات البرمجة"),
    ],
    roles: [
      bi("Enterprise and solution architects", "معماريو المؤسسة والحلول"),
      bi(
        "Integration engineers and business analysts",
        "مهندسو التكامل ومحللو الأعمال",
      ),
    ],
    offerings: [
      bi(
        "Platform assessment and integration design",
        "تقييم المنصات وتصميم التكامل",
      ),
      bi("Workflow modernization", "تحديث سير العمل"),
    ],
    technologies: [
      bi(
        "Approved APIs, identity and integration platforms",
        "واجهات البرمجة والهوية ومنصات التكامل المعتمدة",
      ),
    ],
    deliverables: [
      bi(
        "Architecture and integration specification",
        "مواصفات البنية والتكامل",
      ),
      bi("Migration or implementation roadmap", "خارطة انتقال أو تنفيذ"),
    ],
    applications: [
      bi("Connected business systems", "أنظمة أعمال مترابطة"),
      bi("Process visibility", "وضوح العمليات"),
    ],
    methodology: bi(
      "Map systems and constraints, design interfaces, validate dependencies and deliver in stages.",
      "رسم الأنظمة والقيود وتصميم الواجهات والتحقق من الاعتماديات والتسليم المرحلي.",
    ),
    quality,
    security,
    engagements: [consulting, project, team],
    availability: commonAvailability,
    status: "proposed",
  },
  {
    slug: "infrastructure-operations",
    title: bi(
      "IT Infrastructure & Managed Operations",
      "البنية التحتية وعمليات تقنية المعلومات",
    ),
    group: bi("Operate", "التشغيل"),
    summary: bi(
      "Infrastructure planning, operational controls and support models within agreed boundaries.",
      "تخطيط البنية وضوابط التشغيل ونماذج الدعم ضمن حدود متفق عليها.",
    ),
    disciplines: [
      bi("Infrastructure and networking", "البنية التحتية والشبكات"),
      bi("Reliability and operational support", "الموثوقية والدعم التشغيلي"),
    ],
    roles: [
      bi("Infrastructure and network engineers", "مهندسو البنية والشبكات"),
      bi("Reliability and operations engineers", "مهندسو الموثوقية والتشغيل"),
    ],
    offerings: [
      bi("Infrastructure assessment", "تقييم البنية التحتية"),
      bi("Operational design and runbooks", "تصميم التشغيل وأدلته"),
    ],
    technologies: [
      bi(
        "Approved infrastructure, monitoring and service-management tools",
        "أدوات البنية والمراقبة وإدارة الخدمات المعتمدة",
      ),
    ],
    deliverables: [
      bi(
        "Environment baseline and operating model",
        "خط أساس للبيئة ونموذج تشغيل",
      ),
      bi("Runbooks and escalation matrix", "أدلة تشغيل ومصفوفة تصعيد"),
    ],
    applications: [
      bi("Operational continuity", "استمرارية التشغيل"),
      bi("Infrastructure visibility", "وضوح حالة البنية"),
    ],
    methodology: bi(
      "Baseline assets and risks, agree service boundaries, implement controls and review performance.",
      "حصر الأصول والمخاطر والاتفاق على حدود الخدمة وتطبيق الضوابط ومراجعة الأداء.",
    ),
    quality,
    security,
    engagements: [
      project,
      consulting,
      bi(
        "Managed technology services, subject to agreement",
        "خدمات تقنية مُدارة وفق الاتفاق",
      ),
    ],
    availability: commonAvailability,
    status: "proposed",
  },
  {
    slug: "emerging-technologies",
    title: bi("Emerging Technologies", "التقنيات الناشئة"),
    group: bi("Explore", "الاستكشاف"),
    summary: bi(
      "Feasibility-led exploration of emerging interfaces, connected systems and new technical approaches.",
      "استكشاف قائم على الجدوى للواجهات الناشئة والأنظمة المتصلة والنهج التقنية الجديدة.",
    ),
    disciplines: [
      bi("Technical research and prototyping", "البحث التقني والنمذجة"),
      bi("Connected and immersive experiences", "التجارب المتصلة والغامرة"),
    ],
    roles: [
      bi(
        "Technical researchers and creative developers",
        "باحثون تقنيون ومطورون إبداعيون",
      ),
      bi(
        "Specialist engineers subject to project scope",
        "مهندسون متخصصون بحسب نطاق المشروع",
      ),
    ],
    offerings: [
      bi("Feasibility assessment", "تقييم الجدوى"),
      bi("Scoped proof of concept", "إثبات مفهوم محدد النطاق"),
    ],
    technologies: [
      bi(
        "Technology selection follows feasibility and approval",
        "اختيار التقنية يتبع دراسة الجدوى والاعتماد",
      ),
    ],
    deliverables: [
      bi("Feasibility report", "تقرير جدوى"),
      bi("Prototype and decision criteria", "نموذج أولي ومعايير قرار"),
    ],
    applications: [
      bi("Innovation validation", "التحقق من الابتكار"),
      bi("New interaction models", "نماذج تفاعل جديدة"),
    ],
    methodology: bi(
      "Frame hypothesis, test feasibility, document limitations and recommend next steps.",
      "صياغة الفرضية واختبار الجدوى وتوثيق القيود والتوصية بالخطوات التالية.",
    ),
    quality,
    security,
    engagements: [consulting, project],
    availability: commonAvailability,
    status: "proposed",
  },
  {
    slug: "technology-consulting",
    title: bi(
      "Technology Consulting & Digital Transformation",
      "الاستشارات التقنية والتحول الرقمي",
    ),
    group: bi("Advise", "الاستشارة"),
    summary: bi(
      "Independent discovery, architecture and delivery planning for technology decisions.",
      "استكشاف وهندسة وتخطيط تسليم لدعم القرارات التقنية.",
    ),
    disciplines: [
      bi(
        "Technical strategy and architecture",
        "الاستراتيجية والهندسة التقنية",
      ),
      bi(
        "Business analysis and transformation planning",
        "تحليل الأعمال وتخطيط التحول",
      ),
    ],
    roles: [
      bi(
        "Technical advisors and solution architects",
        "مستشارون تقنيون ومهندسو حلول",
      ),
      bi("Business analysts and product managers", "محللو أعمال ومديرو منتجات"),
    ],
    offerings: [
      bi("Technology assessment", "تقييم تقني"),
      bi("Roadmap and operating-model design", "تصميم خارطة طريق ونموذج تشغيل"),
    ],
    technologies: [
      bi(
        "Technology selection depends on the assessed environment",
        "اختيار التقنية يعتمد على البيئة محل التقييم",
      ),
    ],
    deliverables: [
      bi("Assessment and options paper", "تقييم وورقة خيارات"),
      bi("Prioritized transformation roadmap", "خارطة تحول مرتبة الأولويات"),
    ],
    applications: [
      bi("Investment decisions", "قرارات الاستثمار"),
      bi("Delivery alignment", "مواءمة التسليم"),
    ],
    methodology: bi(
      "Discover context, assess options, align stakeholders and define an actionable plan.",
      "استكشاف السياق وتقييم الخيارات ومواءمة الأطراف وصياغة خطة قابلة للتنفيذ.",
    ),
    quality,
    security,
    engagements: [consulting, project],
    availability: commonAvailability,
    status: "existing-claim",
  },
  {
    slug: "outsourcing-managed-services",
    title: bi(
      "IT Outsourcing & Managed Services",
      "إسناد تقنية المعلومات والخدمات المُدارة",
    ),
    group: bi("Partner", "الشراكة"),
    summary: bi(
      "Flexible technical capacity and managed workstreams under an agreed governance model.",
      "طاقة تقنية مرنة ومسارات عمل مُدارة وفق نموذج حوكمة متفق عليه.",
    ),
    disciplines: [
      bi("Team assembly and delivery management", "تشكيل الفرق وإدارة التسليم"),
      bi(
        "Technical operations and specialist support",
        "التشغيل التقني والدعم التخصصي",
      ),
    ],
    roles: [
      bi("Delivery managers and technical leads", "مديرو تسليم وقادة تقنيون"),
      bi(
        "Approved specialists matched to scope",
        "متخصصون معتمدون مطابقون للنطاق",
      ),
    ],
    offerings: [
      bi("Dedicated teams and staff augmentation", "فرق مخصصة وتعزيز الكوادر"),
      bi("Managed delivery workstreams", "مسارات تسليم مُدارة"),
    ],
    technologies: [
      bi(
        "Stack and tools align to the partner's approved environment",
        "تتوافق الأدوات مع بيئة الشريك المعتمدة",
      ),
    ],
    deliverables: [
      bi("Team and governance plan", "خطة فريق وحوكمة"),
      bi("Workstream reports and handover", "تقارير مسار العمل والتسليم"),
    ],
    applications: [
      bi("Delivery capacity extension", "توسيع طاقة التسليم"),
      bi("Specialist coverage", "تغطية تخصصية"),
    ],
    methodology: bi(
      "Agree scope, roles, reporting, security and exit conditions before allocation.",
      "الاتفاق على النطاق والأدوار والتقارير والأمن وشروط الإنهاء قبل التخصيص.",
    ),
    quality,
    security,
    engagements: [
      team,
      bi("Staff augmentation", "تعزيز الكوادر"),
      bi("White-label delivery", "تسليم بعلامة الشريك"),
    ],
    availability: commonAvailability,
    status: "proposed",
  },
  {
    slug: "corporate-training",
    title: bi(
      "Corporate Training & Technical Enablement",
      "التدريب المؤسسي والتمكين التقني",
    ),
    group: bi("Enable", "التمكين"),
    summary: bi(
      "Practical learning paths and technical enablement shaped around organizational needs.",
      "مسارات تعلم عملية وتمكين تقني مصممان لاحتياجات المؤسسة.",
    ),
    disciplines: [
      bi(
        "Curriculum design and technical instruction",
        "تصميم المناهج والتدريب التقني",
      ),
      bi("Workshops and skills assessment", "ورش العمل وتقييم المهارات"),
    ],
    roles: [
      bi(
        "Technical trainers and curriculum specialists",
        "مدربون تقنيون ومتخصصو مناهج",
      ),
      bi("Subject specialists matched to scope", "متخصصون بحسب النطاق"),
    ],
    offerings: [
      bi("Technical workshops", "ورش تقنية"),
      bi("Role-based learning programs", "برامج تعلم حسب الدور"),
    ],
    technologies: [
      bi(
        "Tools and lab environments selected for the approved curriculum",
        "تُختار الأدوات وبيئات التدريب حسب المنهج المعتمد",
      ),
    ],
    deliverables: [
      bi("Learning plan and materials", "خطة تعلم ومواد تدريبية"),
      bi("Workshop and assessment outputs", "مخرجات ورش وتقييم"),
    ],
    applications: [
      bi("Team upskilling", "رفع مهارات الفريق"),
      bi("Technology adoption", "تبني التقنية"),
    ],
    methodology: bi(
      "Assess learning needs, design curriculum, facilitate, evaluate and refine.",
      "تقييم الاحتياجات وتصميم المنهج والتنفيذ والتقييم والتحسين.",
    ),
    quality,
    security,
    engagements: [consulting, project],
    availability: commonAvailability,
    status: "existing-claim",
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug);

export const teamGroups = [
  {
    title: bi("Software Engineering", "هندسة البرمجيات"),
    roles: bi(
      "Frontend, backend, full-stack and mobile engineers; software and solution architects; API and integration specialists.",
      "مهندسو الواجهات والخلفيات والبرمجيات المتكاملة والهاتف؛ معماريو البرمجيات والحلول؛ متخصصو التكامل وواجهات البرمجة.",
    ),
  },
  {
    title: bi("Cybersecurity", "الأمن السيبراني"),
    roles: bi(
      "Security, application, cloud and network engineers; authorized testing specialists; GRC consultants.",
      "مهندسو أمن التطبيقات والسحابة والشبكات؛ متخصصو الاختبار المصرح به؛ مستشارو الحوكمة والمخاطر.",
    ),
  },
  {
    title: bi("Quality Engineering", "هندسة الجودة"),
    roles: bi(
      "Manual and automation QA; performance, API and accessibility testing; QA leadership.",
      "الجودة اليدوية والآلية؛ اختبار الأداء والواجهات وإمكانية الوصول؛ قيادة الجودة.",
    ),
  },
  {
    title: bi("AI & Data", "الذكاء الاصطناعي والبيانات"),
    roles: bi(
      "AI and ML engineers; LLM integration; data and database engineers; analysts and BI specialists.",
      "مهندسو الذكاء الاصطناعي والتعلم الآلي؛ تكامل النماذج اللغوية؛ مهندسو البيانات وقواعدها؛ المحللون ومتخصصو ذكاء الأعمال.",
    ),
  },
  {
    title: bi("Cloud & Infrastructure", "السحابة والبنية التحتية"),
    roles: bi(
      "Cloud and DevOps engineers; DevSecOps, infrastructure, networking and reliability specialists.",
      "مهندسو السحابة وDevOps وDevSecOps والبنية والشبكات والموثوقية.",
    ),
  },
  {
    title: bi("Product & Experience", "المنتج والتجربة"),
    roles: bi(
      "UI/UX and product designers; researchers; design system specialists; interaction and creative developers.",
      "مصممو الواجهات والمنتجات؛ الباحثون؛ متخصصو أنظمة التصميم والتفاعل والتطوير الإبداعي.",
    ),
  },
  {
    title: bi("Delivery & Consulting", "التسليم والاستشارات"),
    roles: bi(
      "Technical project managers, business analysts, product managers, advisors and technical trainers.",
      "مديرو المشاريع التقنية ومحللو الأعمال ومديرو المنتجات والمستشارون والمدربون التقنيون.",
    ),
  },
];

export const engagementModels = [
  {
    title: bi("End-to-End Project Delivery", "تسليم مشروع متكامل"),
    scenario: bi(
      "A defined outcome needs one coordinated delivery plan.",
      "عندما يتطلب هدف محدد خطة تسليم موحدة.",
    ),
    structure: bi(
      "A scoped multidisciplinary team with a delivery lead.",
      "فريق متعدد التخصصات ضمن نطاق وقائد تسليم.",
    ),
    responsibility: bi(
      "Requirements, design, implementation, verification and handover are agreed in the statement of work.",
      "تُتفق المتطلبات والتصميم والتنفيذ والتحقق والتسليم في نطاق العمل.",
    ),
  },
  {
    title: bi("Dedicated Engineering Teams", "فرق هندسية مخصصة"),
    scenario: bi(
      "A partner needs sustained engineering capacity.",
      "عندما يحتاج الشريك إلى طاقة هندسية مستمرة.",
    ),
    structure: bi(
      "Roles and leadership matched to backlog and availability.",
      "أدوار وقيادة بحسب قائمة العمل والتوافر.",
    ),
    responsibility: bi(
      "Shared planning, reporting and quality gates are agreed before allocation.",
      "يُتفق على التخطيط والتقارير وبوابات الجودة قبل التخصيص.",
    ),
  },
  {
    title: bi("Staff Augmentation", "تعزيز الكوادر"),
    scenario: bi(
      "An existing team needs a defined specialist skill.",
      "عندما يحتاج فريق قائم إلى مهارة تخصصية محددة.",
    ),
    structure: bi(
      "Individual specialists work within partner governance.",
      "يعمل متخصصون أفراد ضمن حوكمة الشريك.",
    ),
    responsibility: bi(
      "Supervision, access and acceptance responsibilities are defined together.",
      "تُحدَّد مسؤوليات الإشراف والوصول والقبول بشكل مشترك.",
    ),
  },
  {
    title: bi("White-Label Technology Services", "خدمات تقنية بعلامة الشريك"),
    scenario: bi(
      "A company needs discreet delivery capacity for its customers.",
      "عندما تحتاج شركة إلى طاقة تسليم خلف علامتها لعملائها.",
    ),
    structure: bi(
      "A scoped delivery cell aligned to partner standards.",
      "وحدة تسليم محددة تتوافق مع معايير الشريك.",
    ),
    responsibility: bi(
      "Brand, communication, security and customer-facing boundaries are contractual.",
      "تُحدد العلامة والاتصال والأمن وحدود التعامل مع العميل تعاقدياً.",
    ),
  },
  {
    title: bi("Managed Technology Services", "خدمات تقنية مُدارة"),
    scenario: bi(
      "An ongoing technical workstream needs agreed operations.",
      "عندما يحتاج مسار تقني مستمر إلى تشغيل متفق عليه.",
    ),
    structure: bi(
      "An operations lead and approved specialist coverage.",
      "قائد تشغيل وتغطية تخصصية معتمدة.",
    ),
    responsibility: bi(
      "Service boundaries, hours, escalation and reporting require a specific agreement.",
      "تتطلب الحدود والساعات والتصعيد والتقارير اتفاقاً محدداً.",
    ),
  },
  {
    title: bi("Specialist Consulting", "استشارات تخصصية"),
    scenario: bi(
      "A decision needs focused technical evaluation.",
      "عندما يحتاج القرار إلى تقييم تقني مركز.",
    ),
    structure: bi(
      "An advisor or small expert team for a defined question.",
      "مستشار أو فريق خبراء صغير لمسألة محددة.",
    ),
    responsibility: bi(
      "Findings, options and recommendations are documented; implementation is separately scoped.",
      "تُوثَّق النتائج والخيارات والتوصيات؛ ويُحدد التنفيذ بنطاق منفصل.",
    ),
  },
  {
    title: bi("Strategic Technology Partnerships", "شراكات تقنية استراتيجية"),
    scenario: bi(
      "Two organizations want complementary delivery capabilities.",
      "عندما ترغب مؤسستان في تكامل قدرات التسليم.",
    ),
    structure: bi(
      "A joint governance group and opportunity-specific teams.",
      "مجموعة حوكمة مشتركة وفرق بحسب الفرصة.",
    ),
    responsibility: bi(
      "Commercial, intellectual property and delivery terms are agreed per opportunity.",
      "تُتفق الشروط التجارية والملكية الفكرية والتسليم لكل فرصة.",
    ),
  },
  {
    title: bi("Joint Business Development", "تطوير أعمال مشترك"),
    scenario: bi(
      "Partners want to explore shared market opportunities.",
      "عندما يرغب الشركاء في استكشاف فرص سوقية مشتركة.",
    ),
    structure: bi(
      "Commercial and technical representatives shape the opportunity.",
      "يصوغ ممثلون تجاريون وتقنيون الفرصة.",
    ),
    responsibility: bi(
      "Lead ownership, proposal work and delivery commitments need written agreement.",
      "تحتاج ملكية الفرص والعمل على العروض والتزامات التسليم إلى اتفاق مكتوب.",
    ),
  },
];

export const technologyGroups = [
  {
    title: bi("Frontend", "الواجهات"),
    detail: bi(
      "Web interfaces, accessible components and design systems.",
      "واجهات ويب ومكونات ميسرة وأنظمة تصميم.",
    ),
    examples: "React · Next.js · TypeScript",
  },
  {
    title: bi("Backend", "الخلفيات"),
    detail: bi(
      "APIs, services and integrations.",
      "واجهات برمجة وخدمات وتكاملات.",
    ),
    examples: "Node.js · Python · APIs",
  },
  {
    title: bi("Mobile", "الهاتف"),
    detail: bi(
      "Mobile product architecture and delivery.",
      "بنية وتسليم المنتجات المحمولة.",
    ),
    examples: "Platform selection pending",
  },
  {
    title: bi("Databases", "قواعد البيانات"),
    detail: bi(
      "Data models, storage and query design.",
      "نماذج البيانات والتخزين وتصميم الاستعلام.",
    ),
    examples: "SQL · relational systems",
  },
  {
    title: bi("Cloud Platforms", "المنصات السحابية"),
    detail: bi(
      "Hosting, architecture and environment controls.",
      "الاستضافة والبنية وضوابط البيئة.",
    ),
    examples: "Vendor selection pending",
  },
  {
    title: bi("DevOps", "DevOps"),
    detail: bi(
      "Build pipelines, infrastructure automation and observability.",
      "مسارات البناء وأتمتة البنية والمراقبة.",
    ),
    examples: "CI/CD · containers · IaC",
  },
  {
    title: bi("Cybersecurity", "الأمن السيبراني"),
    detail: bi(
      "Assessment, hardening and authorized verification.",
      "التقييم والتعزيز والتحقق المصرح به.",
    ),
    examples: "Tool approval pending",
  },
  {
    title: bi("Quality Assurance", "ضمان الجودة"),
    detail: bi(
      "Functional, API, performance and accessibility checks.",
      "اختبارات الوظائف والواجهات والأداء وإمكانية الوصول.",
    ),
    examples: "Playwright · test automation",
  },
  {
    title: bi("Artificial Intelligence", "الذكاء الاصطناعي"),
    detail: bi(
      "Model integration, evaluation and workflow automation.",
      "تكامل النماذج وتقييمها وأتمتة سير العمل.",
    ),
    examples: "Python · approved model APIs",
  },
  {
    title: bi("Data Engineering", "هندسة البيانات"),
    detail: bi(
      "Pipelines, transformation and analytics.",
      "مسارات البيانات وتحويلها وتحليلها.",
    ),
    examples: "SQL · Python · BI",
  },
  {
    title: bi("Enterprise Integration", "التكامل المؤسسي"),
    detail: bi(
      "Connected systems, identity and workflow interfaces.",
      "الأنظمة المتصلة والهوية وواجهات سير العمل.",
    ),
    examples: "APIs · integration patterns",
  },
  {
    title: bi("Emerging Technologies", "التقنيات الناشئة"),
    detail: bi(
      "Feasibility and prototypes before platform selection.",
      "الجدوى والنماذج الأولية قبل اختيار المنصة.",
    ),
    examples: "Scope-dependent",
  },
];
