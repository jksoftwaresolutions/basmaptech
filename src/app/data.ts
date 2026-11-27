import {
  Bot,
  Boxes,
  Braces,
  Cloud,
  Code2,
  LayoutDashboard,
  LifeBuoy,
  Palette,
  ShoppingBag,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  title: string;
  titleEn: string;
  short: string;
  icon: string;
  category: string;
  active: boolean;
  features: string[];
};

export type Project = {
  id: string;
  title: string;
  titleAr: string;
  category: string;
  summary: string;
  tech: string[];
  accent: string;
  featured: boolean;
  published: boolean;
};

export type RequestStatus =
  | "جديد"
  | "قيد المراجعة"
  | "بانتظار التفاصيل"
  | "تم إرسال العرض"
  | "مقبول"
  | "قيد التنفيذ"
  | "مكتمل"
  | "مغلق";

export type ProjectRequest = {
  id: string;
  types: string[];
  name: string;
  description: string;
  audience: string;
  features: string;
  existing: string;
  references: string;
  budget: string;
  timeline: string;
  clientName: string;
  company: string;
  email: string;
  phone: string;
  contactMethod: string;
  notes: string;
  internalNotes: string;
  status: RequestStatus;
  priority: "عادي" | "مرتفع" | "عاجل";
  createdAt: string;
  demo?: boolean;
};

export const iconMap: Record<string, LucideIcon> = {
  Code2,
  Smartphone,
  LayoutDashboard,
  ShoppingBag,
  Cloud,
  Bot,
  Palette,
  Braces,
  LifeBuoy,
  Boxes,
};

export const initialServices: Service[] = [
  {
    id: "web-development",
    title: "تطوير المواقع الإلكترونية",
    titleEn: "Web Development",
    short: "مواقع سريعة ومتجاوبة تحوّل الزيارات إلى فرص حقيقية.",
    icon: "Code2",
    category: "ويب",
    active: true,
    features: ["تصميم متجاوب", "تحسين الأداء وSEO", "لوحة تحكم مرنة"],
  },
  {
    id: "mobile-apps",
    title: "تطبيقات Android وiOS",
    titleEn: "Mobile Applications",
    short: "تجارب جوال أصلية وسلسة ترافق عملاءك أينما كانوا.",
    icon: "Smartphone",
    category: "تطبيقات",
    active: true,
    features: ["تطبيقات متعددة المنصات", "إشعارات فورية", "نشر المتاجر"],
  },
  {
    id: "erp-crm",
    title: "الأنظمة الإدارية ERP وCRM",
    titleEn: "ERP & CRM Systems",
    short: "أنظمة مخصصة توحّد العمليات والبيانات في مساحة واحدة.",
    icon: "LayoutDashboard",
    category: "أنظمة",
    active: true,
    features: ["إدارة الصلاحيات", "تقارير لحظية", "أتمتة العمليات"],
  },
  {
    id: "ecommerce",
    title: "المتاجر الإلكترونية",
    titleEn: "E-commerce",
    short: "متاجر موثوقة صُممت لتبسيط الشراء وزيادة المبيعات.",
    icon: "ShoppingBag",
    category: "تجارة",
    active: true,
    features: ["إدارة المنتجات", "الدفع والشحن", "تقارير المبيعات"],
  },
  {
    id: "saas",
    title: "المنصات السحابية SaaS",
    titleEn: "SaaS Platforms",
    short: "منتجات سحابية قابلة للنمو وإدارة الاشتراكات بكفاءة.",
    icon: "Cloud",
    category: "أنظمة",
    active: true,
    features: ["بنية متعددة العملاء", "الاشتراكات والفوترة", "قابلية التوسع"],
  },
  {
    id: "ai-automation",
    title: "الذكاء الاصطناعي والأتمتة",
    titleEn: "AI & Automation",
    short: "حلول ذكية تقلل العمل المتكرر وتحسن جودة القرار.",
    icon: "Bot",
    category: "ذكاء اصطناعي",
    active: true,
    features: ["مساعدات ذكية", "تحليل البيانات", "أتمتة سير العمل"],
  },
  {
    id: "ui-ux",
    title: "تصميم تجربة وواجهات UI/UX",
    titleEn: "UI/UX Design",
    short: "واجهات واضحة وجذابة مبنية حول سلوك المستخدم.",
    icon: "Palette",
    category: "تصميم",
    active: true,
    features: ["بحث المستخدم", "نماذج تفاعلية", "أنظمة تصميم"],
  },
  {
    id: "api-integrations",
    title: "التكاملات وواجهات API",
    titleEn: "API Integrations",
    short: "نربط أنظمتك وخدماتك لتعمل كمنظومة متكاملة.",
    icon: "Braces",
    category: "ويب",
    active: true,
    features: ["واجهات آمنة", "ربط الخدمات", "توثيق تقني"],
  },
  {
    id: "support",
    title: "الصيانة والدعم الفني",
    titleEn: "Support & Maintenance",
    short: "متابعة مستمرة تضمن استقرار منتجك وتطوره.",
    icon: "LifeBuoy",
    category: "دعم",
    active: true,
    features: ["مراقبة الأداء", "تحديثات أمنية", "دعم مستمر"],
  },
];

export const initialProjects: Project[] = [
  {
    id: "enterprise-erp",
    title: "Enterprise ERP",
    titleAr: "نظام موارد مؤسسي",
    category: "الأنظمة الإدارية",
    summary: "مركز عمليات موحد لإدارة الموارد، المخزون، والفرق.",
    tech: ["React", "Node.js", "PostgreSQL"],
    accent: "#6d5dfc",
    featured: true,
    published: true,
  },
  {
    id: "ai-support",
    title: "Nexa AI Support",
    titleAr: "منصة دعم بالذكاء الاصطناعي",
    category: "الذكاء الاصطناعي",
    summary: "منصة محادثات ذكية لتنظيم الطلبات وتسريع الاستجابة.",
    tech: ["AI", "TypeScript", "Vector DB"],
    accent: "#00b8d9",
    featured: true,
    published: true,
  },
  {
    id: "ecommerce-platform",
    title: "Noura Commerce",
    titleAr: "منصة تجارة إلكترونية",
    category: "التجارة الإلكترونية",
    summary: "تجربة تسوق مرنة مع إدارة متقدمة للمنتجات والطلبات.",
    tech: ["React", "Payments", "Cloud"],
    accent: "#ff8a65",
    featured: true,
    published: true,
  },
  {
    id: "mobile-services",
    title: "Swift Services",
    titleAr: "تطبيق خدمات جوال",
    category: "تطبيقات الجوال",
    summary: "تطبيق يربط المستخدم بمقدمي الخدمات بخطوات بسيطة.",
    tech: ["React Native", "Maps", "Realtime"],
    accent: "#45d6a9",
    featured: true,
    published: true,
  },
  {
    id: "finance-system",
    title: "Clarity Finance",
    titleAr: "نظام الإدارة المالية",
    category: "الأنظمة الإدارية",
    summary: "لوحة مالية واضحة للتدفقات والتقارير والتوقعات.",
    tech: ["React", "Analytics", "API"],
    accent: "#f4c95d",
    featured: false,
    published: true,
  },
  {
    id: "saas-dashboard",
    title: "Orbit SaaS",
    titleAr: "لوحة إدارة SaaS",
    category: "SaaS",
    summary: "إدارة الاشتراكات والعملاء ومؤشرات النمو في مكان واحد.",
    tech: ["Next.js", "Stripe", "PostgreSQL"],
    accent: "#a78bfa",
    featured: true,
    published: true,
  },
];

export const faqs = [
  [
    "كم تبلغ تكلفة تطوير مشروع برمجي؟",
    "تعتمد التكلفة على النطاق والخصائص والتكاملات. بعد مراجعة طلبك نقدم تقديرًا واضحًا ومفصلًا دون التزام.",
  ],
  [
    "كم تستغرق مدة التنفيذ؟",
    "تختلف المدة حسب حجم المشروع، وغالبًا نحدد جدولًا مرحليًا بعد التحليل لتكون كل مرحلة واضحة.",
  ],
  [
    "هل يمكنني الحصول على نموذج أولي؟",
    "نعم، يمكن بدء المشروع بنموذج تفاعلي لاختبار الفكرة وتجربة المستخدم قبل التطوير الكامل.",
  ],
  [
    "هل أحصل على الأكواد المصدرية؟",
    "نعم، تُسلّم الأكواد المصدرية والوثائق المتفق عليها عند اكتمال المشروع.",
  ],
  [
    "هل توفرون الدعم الفني بعد التسليم؟",
    "نوفر خطط دعم وصيانة مرنة لضمان الاستقرار والتحسين المستمر بعد الإطلاق.",
  ],
  [
    "هل يمكن تطوير نظام موجود مسبقًا؟",
    "نعم، نبدأ بتقييم تقني للنظام الحالي ثم نقترح خطة تطوير آمنة ومتدرجة.",
  ],
  [
    "هل يمكن تنفيذ تطبيق وموقع ضمن مشروع واحد؟",
    "بالتأكيد، يمكن تصميم منظومة موحدة تشمل الموقع والتطبيق ولوحة الإدارة وواجهات الربط.",
  ],
];

export const initialDemoRequests: ProjectRequest[] = [
  {
    id: "BT-DEMO-1042",
    types: ["منصة SaaS"],
    name: "منصة حجوزات",
    description: "منصة تجريبية لإدارة الحجوزات والاشتراكات.",
    audience: "الشركات الصغيرة",
    features: "لوحة تحكم، تقارير، اشتراكات",
    existing: "",
    references: "",
    budget: "3,000 – 5,000 دولار",
    timeline: "خلال شهرين",
    clientName: "عميل تجريبي",
    company: "بيانات توضيحية",
    email: "demo@example.com",
    phone: "—",
    contactMethod: "البريد الإلكتروني",
    notes: "",
    internalNotes: "هذا سجل تجريبي ويمكن تعديله.",
    status: "قيد المراجعة",
    priority: "مرتفع",
    createdAt: "2025-05-18",
    demo: true,
  },
  {
    id: "BT-DEMO-1038",
    types: ["متجر إلكتروني"],
    name: "متجر متخصص",
    description: "متجر توضيحي متعدد الأقسام.",
    audience: "المستهلكون",
    features: "دفع، شحن، كوبونات",
    existing: "",
    references: "",
    budget: "1,000 – 3,000 دولار",
    timeline: "خلال شهرين",
    clientName: "مستخدم تجريبي",
    company: "",
    email: "sample@example.com",
    phone: "—",
    contactMethod: "البريد الإلكتروني",
    notes: "",
    internalNotes: "",
    status: "تم إرسال العرض",
    priority: "عادي",
    createdAt: "2025-05-14",
    demo: true,
  },
];
