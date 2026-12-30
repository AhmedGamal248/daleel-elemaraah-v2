import fallbackProjectImage from "../assets/hero.webp";

const architectureImageModules = import.meta.glob(
  "../assets/projects/architecture/*/*.webp",
  {
    eager: true,
    import: "default",
  },
);

const mechanicsImageModules = import.meta.glob(
  "../assets/projects/Mechanics/*/*.webp",
  {
    eager: true,
    import: "default",
  },
);

const surveyingImageModules = import.meta.glob(
  "../assets/projects/Surveying/*/*.webp",
  {
    eager: true,
    import: "default",
  },
);

function getProjectImages(category, folder) {
  const modules =
    category === "mechanics"
      ? mechanicsImageModules
      : category === "surveying"
        ? surveyingImageModules
        : architectureImageModules;
  const assetsFolder =
    category === "mechanics"
      ? "Mechanics"
      : category === "surveying"
        ? "Surveying"
        : "architecture";
  const images = Object.entries(modules)
    .filter(([path]) =>
      path.startsWith(`../assets/projects/${assetsFolder}/${folder}/`),
    )
    .sort(([firstPath], [secondPath]) =>
      firstPath.localeCompare(secondPath, undefined, { numeric: true }),
    )
    .map(([, image]) => image);

  return images;
}

const projectDefinitions = [
  {
    id: "al3ola-club-academy",
    category: "architecture",
    folder: "Al3ola-Club-Academy",
    title: "أكاديمية نادي العلا",
    titleEn: "AlUla Club Academy",
    shortDescription: "تصور معماري لمبنى أكاديمية نادي العلا الرياضي.",
    shortDescriptionEn: "An architectural concept for the AlUla Club Academy.",
    description:
      "تصور معماري لمبنى أكاديمية نادي العلا الرياضي، بواجهة حديثة واسم النادي عند المدخل.",
    descriptionEn:
      "An architectural concept for the AlUla Club Academy, featuring a modern facade and the club name at the entrance.",
  },
  {
    id: "chery-automobile",
    category: "architecture",
    folder: "Chery-Automobile",
    title: "مركز سيارات شيري",
    titleEn: "Chery Automobile Center",
    shortDescription: "تصميم معماري لمعرض وخدمات سيارات شيري.",
    shortDescriptionEn:
      "An architectural design for a Chery showroom and service center.",
    description:
      "يظهر المشروع مبنى معرض وخدمات سيارات شيري بواجهة زجاجية ومساحة خارجية للسيارات.",
    descriptionEn:
      "The project features a Chery showroom and service center with a glazed facade and an outdoor vehicle area.",
  },
  {
    id: "drive-thru",
    category: "architecture",
    folder: "Drive-Thru",
    title: "مشروع درايف ثرو",
    titleEn: "Drive-Thru Project",
    shortDescription: "تصور معماري لمشروع تجاري بنظام Drive-Thru.",
    shortDescriptionEn:
      "An architectural concept for a commercial drive-thru project.",
    description:
      "مجموعة تصورات معمارية للمشروع التجاري ومبانيه ومسارات حركة المركبات.",
    descriptionEn:
      "A collection of architectural views showing the commercial project, its buildings, and vehicle circulation.",
  },
  {
    id: "el3ola-club",
    category: "architecture",
    folder: "el3ola-club",
    title: "نادي العلا الرياضي",
    titleEn: "AlUla Sports Club",
    shortDescription: "تصور معماري لمبنى ومرافق نادي العلا الرياضي.",
    shortDescriptionEn:
      "An architectural concept for AlUla Sports Club and its facilities.",
    description:
      "تصورات لمبنى ومرافق نادي العلا الرياضي، كما تظهر في صور المشروع.",
    descriptionEn:
      "Architectural views of AlUla Sports Club and its facilities, as shown in the project images.",
  },
  {
    id: "gas-station",
    category: "architecture",
    folder: "gas-station",
    title: "محطة وقود",
    titleEn: "Gas Station",
    shortDescription: "تصميم معماري لمحطة وقود ومرافقها.",
    shortDescriptionEn:
      "An architectural design for a gas station and its facilities.",
    description:
      "تصور لمحطة وقود يوضح مباني الخدمات ومناطق التزود بالوقود ومسارات المركبات.",
    descriptionEn:
      "A gas station concept showing service buildings, fueling areas, and vehicle routes.",
  },
  {
    id: "al-munajem-company",
    category: "architecture",
    folder: "al-munajem-company",
    title: "شركة المنجم",
    titleEn: "Almunajem Company",
    shortDescription: "تصميم معماري لمشروع شركة المنجم.",
    shortDescriptionEn: "An architectural design for the Almunajem Company project.",
    description:
      "تصورات معمارية لمشروع شركة المنجم، تشمل تصميم المباني والواجهات.",
    descriptionEn:
      "Architectural views of the Almunajem Company project, including its buildings and facades.",
  },
  {
    id: "hotel-1",
    category: "architecture",
    folder: "hotel-1",
    title: "مشروع فندقي 1",
    titleEn: "Hotel Project 1",
    shortDescription: "تصميم معماري لمشروع فندقي.",
    shortDescriptionEn: "An architectural design for a hotel project.",
    description: "تصورات معمارية لمبنى فندقي وواجهاته.",
    descriptionEn: "Architectural views of a hotel building and its facades.",
  },
  {
    id: "hotel-2",
    category: "architecture",
    folder: "hotel_2",
    title: "مشروع فندقي 2",
    titleEn: "Hotel Project 2",
    shortDescription: "تصميم معماري لمشروع فندقي.",
    shortDescriptionEn: "An architectural design for a hotel project.",
    description: "تصورات معمارية لمبنى فندقي وواجهاته.",
    descriptionEn: "Architectural views of a hotel building and its facades.",
  },
  {
    id: "gas-station-2",
    category: "architecture",
    folder: "gas-station_2",
    title: "محطة وقود 2",
    titleEn: "Gas Station 2",
    shortDescription: "تصميم معماري لمحطة وقود ومرافقها.",
    shortDescriptionEn:
      "An architectural design for a gas station and its facilities.",
    description:
      "تصور لمحطة وقود يوضح مباني الخدمات ومناطق التزود بالوقود ومسارات المركبات.",
    descriptionEn:
      "A gas station concept showing service buildings, fueling areas, and vehicle routes.",
  },
  {
    id: "profitable-assets-investment-company",
    category: "architecture",
    folder: "Profitable-Assets-Investment-Company",
    title: "شركة الأصول الرابحة للاستثمار",
    titleEn: "Profitable Assets Investment Company",
    shortDescription: "مجموعة تصورات معمارية لمشروع الشركة الاستثماري.",
    shortDescriptionEn:
      "Architectural views of the company's investment project.",
    description:
      "مجموعة صور لمشروع استثماري تتضمن تصورات معمارية لمبانيه وواجهاته.",
    descriptionEn:
      "A collection of images showing architectural concepts for the investment project's buildings and facades.",
  },
  {
    id: "toyota",
    category: "architecture",
    folder: "toyota",
    title: "مركز تويوتا للسيارات",
    titleEn: "Toyota Automotive Center",
    shortDescription: "تصميم معماري لمركز عرض وخدمات سيارات تويوتا.",
    shortDescriptionEn:
      "An architectural design for a Toyota showroom and service center.",
    description:
      "تصورات معمارية لمركز تويوتا للسيارات، تشمل الواجهات ومناطق العرض والخدمات.",
    descriptionEn:
      "Architectural views of a Toyota automotive center, including its facades, display areas, and services.",
  },
  {
    id: "air-conditioning-network-at-king-fahd-hospital-in-dammam",
    category: "mechanics",
    folder: "air-conditioning-network-at-king-fahd-hospital-in-dammam",
    title: "أعاده تأهيل قسم العلاج الكيماوي بمستشفي الملك فهد بالدمام",
    titleEn:
      "Rehabilitation of the Chemotherapy Department at King Fahad Specialist Hospital in Dammam",
    shortDescription: "شبكة أنظمة تكييف لمستشفى الملك فهد بالدمام.",
    shortDescriptionEn:
      "Air conditioning system network at King Fahd Hospital in Dammam.",
    description:
      "مشروع أعاده تأهيل قسم العلاج الكيماوي بمستشفي الملك فهد بالدمام، ويشمل أعمال الأنظمة الميكانيكية الخاصة بالتبريد والتوزيع.",
    descriptionEn:
      "Rehabilitation of the Chemotherapy Department at King Fahad Specialist Hospital in Dammam, covering mechanical cooling and distribution systems.",
    location: "الدمام، المملكة العربية السعودية",
    locationEn: "Dammam, Saudi Arabia",
  },
  {
    id: "riyadh-cop-16-event",
    category: "mechanics",
    folder: "riyadh-cop-16-event",
    title: "فعالية مؤتمر المناخ COP16 بالرياض",
    titleEn: "COP16 Climate Conference Event in Riyadh",
    shortDescription: "أعمال هندسية ميكانيكية لفعالية COP16 في الرياض.",
    shortDescriptionEn:
      "Mechanical engineering works for the COP16 event in Riyadh.",
    description:
      "مشروع الخدمات والأنظمة الميكانيكية لفعالية مؤتمر المناخ COP16 في الرياض.",
    descriptionEn:
      "Mechanical systems and engineering services for the COP16 climate conference event in Riyadh.",
    location: "الرياض، المملكة العربية السعودية",
    locationEn: "Riyadh, Saudi Arabia",
  },
  {
    id: "al-ula-art-valley-events-project",
    category: "surveying",
    folder: "al-ula-art-valley-events-project",
    title: "فعاليات وادي الفن بالعلا",
    titleEn: "AlUla Art Valley Events Project",
    shortDescription: "أعمال مساحة لمشروع فعاليات وادي الفن بالعلا.",
    shortDescriptionEn:
      "Surveying work for the AlUla Art Valley events project.",
    description: "أعمال مساحة مرتبطة بمشروع فعاليات وادي الفن في العلا.",
    descriptionEn:
      "Surveying work associated with the AlUla Art Valley events project.",
  },
  {
    id: "dakar-rally-saudi-arabia",
    category: "surveying",
    folder: "dakar-rally-saudi-arabia",
    title: "رالي داكار السعودية",
    titleEn: "Dakar Rally Saudi Arabia",
    shortDescription:
      "أعمال مساحة لمشروع رالي داكار في المملكة العربية السعودية.",
    shortDescriptionEn:
      "Surveying work for the Dakar Rally project in Saudi Arabia.",
    description:
      "أعمال مساحة مرتبطة بمشروع رالي داكار في المملكة العربية السعودية.",
    descriptionEn:
      "Surveying work associated with the Dakar Rally project in Saudi Arabia.",
  },
  {
    id: "developing-sports-halls-for-250-girls-schools",
    category: "surveying",
    folder: "developing-sports-halls-for-250-girls-schools",
    title: "تطوير الصالات الرياضية لـ250 مدرسة بنات",
    titleEn: "Sports Halls Development for 250 Girls' Schools",
    shortDescription: "أعمال مساحة لمشروع تطوير الصالات الرياضية في 250 مدرسة.",
    shortDescriptionEn:
      "Surveying work for the sports halls development project at 250 schools.",
    description:
      "أعمال مساحة مرتبطة بمشروع تطوير الصالات الرياضية في 250 مدرسة للبنات.",
    descriptionEn:
      "Surveying work associated with the development of sports halls at 250 girls' schools.",
  },
  {
    id: "environmental-security-sites-across-all-regions-of-the-kingdom",
    category: "surveying",
    folder: "environmental-security-sites-across-all-regions-of-the-kingdom",
    title: "مواقع الأمن البيئي في جميع مناطق المملكة",
    titleEn: "Environmental Security Sites Across the Kingdom",
    shortDescription: "أعمال مساحة لمواقع الأمن البيئي في مناطق المملكة.",
    shortDescriptionEn:
      "Surveying work for environmental security sites across the Kingdom.",
    description:
      "أعمال مساحة مرتبطة بمواقع الأمن البيئي المنتشرة في جميع مناطق المملكة.",
    descriptionEn:
      "Surveying work associated with environmental security sites across all regions of the Kingdom.",
  },
  {
    id: "for-the-ministry-of-hajj-and-umrah",
    category: "surveying",
    folder: "for-the-ministry-of-hajj-and-umrah",
    title: "مشروع وزارة الحج والعمرة",
    titleEn: "Project for the Ministry of Hajj and Umrah",
    shortDescription: "أعمال مساحة لمشروع وزارة الحج والعمرة.",
    shortDescriptionEn:
      "Surveying work for a project with the Ministry of Hajj and Umrah.",
    description: "أعمال مساحة مرتبطة بمشروع وزارة الحج والعمرة.",
    descriptionEn:
      "Surveying work associated with a project for the Ministry of Hajj and Umrah.",
  },
  {
    id: "preparation-of-execution-documents-for-the-remaining-works-for-52-villas-in-medina",
    category: "surveying",
    folder:
      "preparation-of-execution-documents-for-the-remaining-works-for-(52)-villas-in-medina",
    title: "وثائق تنفيذ الأعمال المتبقية لـ52 فيلا بالمدينة المنورة",
    titleEn: "Execution Documents for Remaining Works on 52 Villas in Medina",
    shortDescription:
      "إعداد وثائق تنفيذ الأعمال المتبقية لـ52 فيلا في المدينة المنورة.",
    shortDescriptionEn:
      "Preparation of execution documents for remaining work on 52 villas in Medina.",
    description:
      "مشروع إعداد وثائق تنفيذ الأعمال المتبقية لمجموعة تضم 52 فيلا في المدينة المنورة.",
    descriptionEn:
      "Preparation of execution documents for the remaining works on 52 villas in Medina.",
  },
  {
    id: "project-for-surveying-land-and-assets-for-future-water-and-sewage-infrastructure",
    category: "surveying",
    folder:
      "project-for-surveying-land-and-assets-for-future-water-and-sewage-infrastructure",
    title: "مسح الأراضي والأصول للبنية التحتية المستقبلية للمياه والصرف الصحي",
    titleEn: "Land and Asset Survey for Future Water and Sewage Infrastructure",
    shortDescription:
      "مسح الأراضي والأصول لأعمال البنية التحتية المستقبلية للمياه والصرف الصحي.",
    shortDescriptionEn:
      "Land and asset surveying for future water and sewage infrastructure.",
    description:
      "مشروع مسح الأراضي والأصول اللازمة لأعمال البنية التحتية المستقبلية للمياه والصرف الصحي.",
    descriptionEn:
      "Surveying land and assets for future water and sewage infrastructure works.",
  },
];

export const projects = projectDefinitions.map((project) => {
  const { folder, category, locationEn, ...details } = project;
  const gallery = getProjectImages(category, folder);

  return {
    ...details,
    category,
    coverImage: gallery[0] || fallbackProjectImage,
    gallery,
    featured: true,
    locationEn,
  };
});

export const projectCategories = [
  { key: "all", label: "الكل" },
  { key: "architecture", label: "معماري" },
  { key: "mechanics", label: "ميكانيكا" },
  { key: "surveying", label: "مساحة" },
  { key: "civil", label: "مدني" },
  { key: "electrical", label: "كهرباء" },
  { key: "safety", label: "سلامة" },
  { key: "project-management", label: "إدارة المشاريع" },
  { key: "construction-supervision", label: "الإشراف على التنفيذ" },
];

export const categoryLabels = {
  architecture: "معماري",
  mechanics: "ميكانيكا",
  surveying: "مساحة",
  civil: "مدني",
  electrical: "كهرباء",
  safety: "سلامة",
  "project-management": "إدارة المشاريع",
  "construction-supervision": "الإشراف على التنفيذ",
};

export function getProjectById(id) {
  return projects.find((project) => project.id === id);
}

export function getFeaturedProjects(limit = projects.length) {
  return projects.filter((project) => project.featured).slice(0, limit);
}

export function getCategoryLabel(category) {
  return categoryLabels[category] || category;
}
