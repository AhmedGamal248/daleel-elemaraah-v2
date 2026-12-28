import architectureImage from "../assets/services/Architecture.png";
import civilEngineeringImage from "../assets/services/Civil-Engineering.png";
import electricalEngineeringImage from "../assets/services/Electrical-Engineering.png";
import mechanicalEngineeringImage from "../assets/services/mechanical-engineering.png";
import safetyEngineeringImage from "../assets/services/safty-engineering.png";
import projectManagementImage from "../assets/services/project-manegment.jpg";
import constructionSupervisionImage from "../assets/services/Supervision-of-implementation.png";

export const services = [
  {
    id: "architectural-engineering",
    title: "الهندسة المعمارية",
    shortDescription:
      "تصاميم معمارية مبتكرة تجمع بين الجماليات والسلامة الإنشائية والكفاءة الوظيفية.",
    description:
      "يقدّم فريق الهندسة المعمارية لدينا حلول تصميم شاملة من مرحلة الفكرة الأولية وحتى مستندات التنفيذ. ندمج الشكل والوظيفة والاستدامة لابتكار مساحات ملهمة وعملية.",
    features: [
      "التصميم المبدئي والتخطيطي",
      "النمذجة ثلاثية الأبعاد وتكامل BIM",
      "تخطيط المساحات والتنسيق الداخلي",
      "الامتثال لاشتراطات البناء والكود",
      "استراتيجيات التصميم المستدام",
    ],
    image: architectureImage,
    icon: "Building2",
  },
  {
    id: "civil-engineering",
    title: "الهندسة المدنية",
    shortDescription:
      "حلول بنية تحتية وإنشائية متينة للطرق والجسور والمشاريع التطويرية الكبرى.",
    description:
      "من تطوير المواقع إلى الأنظمة الإنشائية المعقدة، يضمن مهندسونا المدنيون بناء كل مشروع على أسس متينة. نتولى التحليل الجيوتكنيكي والتصميم الإنشائي وتخطيط البنية التحتية بدقة عالية.",
    features: [
      "التحليل والتصميم الإنشائي",
      "تطوير المواقع وأعمال التسوية",
      "هندسة الطرق والجسور",
      "تصميم الأساسات والجدران الساندة",
      "تصميم شبكات الصرف والهيدرولوجيا",
    ],
    image: civilEngineeringImage,
    icon: "HardHat",
  },
  {
    id: "electrical-engineering",
    title: "الهندسة الكهربائية",
    shortDescription:
      "أنظمة طاقة وإضاءة وجهد منخفض ذكية مصممة للسلامة والكفاءة والجاهزية المستقبلية.",
    description:
      "يصمّم فريق الهندسة الكهربائية شبكات توزيع طاقة موثوقة وأنظمة إضاءة متقدمة وتقنيات مباني متكاملة تتوافق مع المعايير الدولية واللوائح المحلية.",
    features: [
      "تصميم شبكات توزيع الطاقة",
      "أنظمة الإضاءة والطوارئ",
      "تكامل أنظمة الإنذار والأمن",
      "حلول الطاقة المتجددة",
      "حسابات الأحمال وجداول اللوحات",
    ],
    image: electricalEngineeringImage,
    icon: "Zap",
  },
  {
    id: "mechanical-engineering",
    title: "الهندسة الميكانيكية",
    shortDescription:
      "أنظمة ميكانيكية متكاملة للتكييف والتبريد والتهوية وشبكات المياه والوقاية.",
    description:
      "نصمم وننفذ أنظمة ميكانيكية متخصصة تضمن كفاءة المباني وراحة المستخدمين. تشمل خبرتنا أنظمة التكييف والتبريد والتهوية والسباكة والحماية من الحريق ورفع وتنزيل المياه.",
    features: [
      "تصميم أنظمة التكييف والتبريد والتهوية",
      "تصميم شبكات السباكة والمياه",
      "أنظمة الحماية والإنذار من الحريق",
      "اختيار المعدات وحساب الأحمال",
      "التنسيق والتنفيذ ومراقبة الجودة",
    ],
    image: mechanicalEngineeringImage,
    icon: "Wrench",
  },
  {
    id: "safety-engineering",
    title: "هندسة السلامة (الوقاية والحماية من الحريق)",
    shortDescription:
      "أنظمة الوقاية والسلامة والحماية من الحريق لتأمين المباني والأفراد.",
    description:
      "نقدم حلول هندسية متخصصة للوقاية والسلامة والحماية من الحريق، تشمل تقييم المخاطر وتصميم أنظمة الإنذار والإطفاء ومسارات الإخلاء وفق اشتراطات الدفاع المدني والكودات المعتمدة.",
    features: [
      "تقييم مخاطر الحريق والسلامة",
      "تصميم أنظمة إنذار الحريق",
      "تصميم أنظمة الإطفاء والرش الآلي",
      "إعداد خطط الإخلاء ومسارات الهروب",
      "مراجعة اشتراطات الدفاع المدني والكودات",
    ],
    image: safetyEngineeringImage,
    icon: "ShieldCheck",
  },
  {
    id: "project-management",
    title: "إدارة المشاريع",
    shortDescription:
      "تنسيق شامل للمشاريع يضمن التسليم في الوقت المحدد وضمن الميزانية مع تواصل شفاف.",
    description:
      "يجلب مديرو مشاريعنا الانضباط والوضوح إلى المشاريع المعقدة. ننسّق فرق العمل متعددة التخصصات، وندير الجداول الزمنية والميزانيات، ونُبقي أصحاب المصلحة على اطلاع في كل مرحلة.",
    features: [
      "إدارة الجدول الزمني والتكلفة",
      "تقييم المخاطر وخطط التخفيف",
      "تنسيق أصحاب المصلحة",
      "برامج ضمان الجودة",
      "تقارير التقدم والتوثيق",
    ],
    image: projectManagementImage,
    icon: "ClipboardList",
  },
  {
    id: "construction-supervision",
    title: "الإشراف على التنفيذ",
    shortDescription:
      "إشراف ميداني يضمن جودة التنفيذ والامتثال للسلامة والالتزام بالتصميم المعتمد.",
    description:
      "يمثل فريق الإشراف عينيك على أرض الواقع. نراقب جودة التنفيذ، ونتحقق من المواد، ونجري الفحوصات، ونعالج القضايا الميدانية لحماية استثمارك والجدول الزمني للمشروع.",
    features: [
      "الزيارات والفحص اليومي للموقع",
      "قوائم مراقبة الجودة",
      "متابعة الامتثال لاشتراطات السلامة",
      "مراجعة الاستفسارات والتسليمات",
      "توثيق مخططات التنفيذ النهائية",
    ],
    image: constructionSupervisionImage,
    icon: "Eye",
  },
];
