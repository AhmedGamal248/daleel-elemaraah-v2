export const projectCategories = [
  { key: "all", label: "الكل" },
  { key: "architecture", label: "معماري" },
  { key: "civil", label: "مدني" },
  { key: "electrical", label: "كهربائي" },
];

export const categoryLabels = {
  architecture: "معماري",
  civil: "مدني",
  electrical: "كهربائي",
};

export const projects = [
  {
    id: "toyota-tower",
    title: "شركة تويوتا (عبداللطيف جميل)",
    category: "architecture",
    location: "المدينة، المملكة العربية السعودية",
    year: 2023,
    coverImage:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
    shortDescription:
      "إعادة تطوير المبني الرئيسي ( فرع طريق المطار)إستشاري - أعمال الرفع المساحي ",
    description:
      "يُعد مجمع برج الرياض علامة بارزة في قلب العاصمة. قاد فريقنا أعمال الهندسة المعمارية من مرحلة الفكرة وحتى مستندات التنفيذ، مع دمج أنظمة واجهات متطورة وتحسين المساحات الطابقية وتنسيق أنظمة MEP بكفاءة عالية.",
    scopeOfWork: [
      "التصميم المعماري الكامل وإعداد المستندات",
      "هندسة الواجهات وتحديد المواد",
      "تنسيق BIM مع استشاريي MEP",
      "دعم التقديم والموافقات لدى الجهات المختصة",
    ],
    technologies: ["AutoCAD", "Revit", "Rhino 3D", "Enscape", "BIM 360"],
    gallery: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
      "https://images.unsplash.com/photo-1511818965862-d3d04e303b35?w=900&q=80",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=900&q=80",
    ],
    featured: true,
  },
  {
    id: "eastern-bridge-expansion",
    title: "توسعة جسر المنطقة الشرقية",
    category: "civil",
    location: "الدمام، المملكة العربية السعودية",
    year: 2022,
    coverImage:
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=900&q=80",
    shortDescription:
      "توسعة جسر رئيسي وتدعيم إنشائي لاستيعاب زيادة حجم الحركة المرورية.",
    description:
      "تضمّن هذا المشروع تقييماً إنشائياً وتوسعة جسر حيوي على محور مروري رئيسي. صمّم مهندسونا مدنيون أساسات ركائز جديدة وتوسعة للبلاطة وإجراءات تدعيم الزلزالي مع الحفاظ على جزء من الحركة المرورية أثناء التنفيذ.",
    scopeOfWork: [
      "التقييم الإنشائي وتحليل الأحمال",
      "تصميم توسعة الجسر",
      "تدعيم الأساسات",
      "خطط مراحل التنفيذ",
    ],
    technologies: ["SAP2000", "AutoCAD Civil 3D", "ETABS", "STAAD.Pro"],
    gallery: [
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=900&q=80",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=900&q=80",
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900&q=80",
    ],
    featured: true,
  },
  {
    id: "smart-campus-electrical",
    title: "شبكة كهربائية ذكية للحرم الجامعي",
    category: "electrical",
    location: "جدة، المملكة العربية السعودية",
    year: 2024,
    coverImage:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
    shortDescription:
      "بنية تحتية كهربائية ذكية متكاملة لتوسعة حرم جامعي بمساحة 50 هكتار.",
    description:
      "صممنا شبكة توزيع كهربائية شاملة لجناح جامعي جديد، تشمل عدادات ذكية وتكامل الطاقة الشمسية وأنظمة إدارة مبانٍ مركزية لتحسين استهلاك الطاقة.",
    scopeOfWork: [
      "تصميم شبكات الجهد المتوسط والمنخفض",
      "تكامل نظام الطاقة الشمسية",
      "بنية BMS والعدادات الذكية",
      "أنظمة الطوارئ والطاقة الاحتياطية",
    ],
    technologies: ["ETAP", "Dialux", "Revit MEP", "SKM PowerTools"],
    gallery: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900&q=80",
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=900&q=80",
    ],
    featured: true,
  },
  {
    id: "luxury-villa-estate",
    title: "مجمع فلل فاخرة",
    category: "architecture",
    location: "الخبر، المملكة العربية السعودية",
    year: 2021,
    coverImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80",
    shortDescription:
      "تصميم سكني فاخر يجمع بين العمارة المعاصرة والهوية المحلية.",
    description:
      "فيلا فاخرة بمساحة 2,400 م²، صُممت بمساحات معيشة مفتوحة وفسحات داخلية وتشطيبات عالية الجودة. أدار فريقنا دورة التصميم الكاملة بما في ذلك تنسيق المناظر الطبيعية والتخطيط الداخلي.",
    scopeOfWork: [
      "التصميم المعماري والتصور ثلاثي الأبعاد",
      "تنسيق التخطيط الداخلي",
      "التكامل مع تنسيق المواقع",
      "الإشراف على التنفيذ",
    ],
    technologies: ["SketchUp", "Revit", "Lumion", "AutoCAD"],
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80",
    ],
    featured: true,
  },
  {
    id: "industrial-warehouse-complex",
    title: "مجمع مستودعات صناعية",
    category: "civil",
    location: "الجبيل، المملكة العربية السعودية",
    year: 2020,
    coverImage:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80",
    shortDescription:
      "مستودع فولاذي مسبق الصنع بمساحات واسعة وبنية لوجستية متطورة.",
    description:
      "تصميم وإشراف على مركز لوجستي بمساحة 45,000 م² يضم مباني معدنية مسبقة الصنع وأرضيات خرسانية ثقيلة وشبكات صرف واسعة في المنطقة الصناعية بالجبيل.",
    scopeOfWork: [
      "تصميم الهيكل الفولاذي",
      "هندسة الأساسات والبلاطات",
      "تسوية الموقع والصرف",
      "الإشراف على التنفيذ",
    ],
    technologies: ["STAAD.Pro", "AutoCAD", "SAFE", "Revit Structure"],
    gallery: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80",
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=900&q=80",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=900&q=80",
    ],
    featured: true,
  },
  {
    id: "hospital-power-upgrade",
    title: "ترقية شبكة كهرباء مستشفى",
    category: "electrical",
    location: "المدينة المنورة، المملكة العربية السعودية",
    year: 2019,
    coverImage:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=80",
    shortDescription: "ترقية بنية تحتية كهربائية حيوية لمستشفى بسعة 300 سرير.",
    description:
      "ترقية كهربائية حيوية تشمل لوحات رئيسية جديدة وأنظمة UPS احتياطية ومزامنة مولدات ودوائر طاقة معزولة طبية بما يتوافق مع معايير المنشآت الصحية.",
    scopeOfWork: [
      "استبدال اللوحات الرئيسية",
      "مزامنة UPS والمولدات",
      "دوائر الطاقة المعزولة الطبية",
      "الامتثال لكودات المنشآت الصحية",
    ],
    technologies: ["ETAP", "SKM PowerTools", "Revit MEP", "Dialux"],
    gallery: [
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=80",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=900&q=80",
      "https://images.unsplash.com/photo-1538108149393-fbbd81894957?w=900&q=80",
    ],
    featured: false,
  },
];

export function getProjectById(id) {
  return projects.find((project) => project.id === id);
}

export function getFeaturedProjects(limit = 6) {
  return projects.filter((p) => p.featured).slice(0, limit);
}

export function getCategoryLabel(category) {
  return categoryLabels[category] || category;
}
