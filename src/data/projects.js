import fallbackProjectImage from "../assets/hero.png";

const architectureImageModules = import.meta.glob(
  "../assets/projects/architecture/*/*.jpeg",
  {
    eager: true,
    import: "default",
  },
);

const mechanicsImageModules = import.meta.glob(
  "../assets/projects/Mechanics/*/*.{jpeg,jpg,png}",
  {
    eager: true,
    import: "default",
  },
);

function getProjectImages(category, folder) {
  const modules =
    category === "mechanics"
      ? mechanicsImageModules
      : architectureImageModules;
  const images = Object.entries(modules)
    .filter(([path]) =>
      path.startsWith(`../assets/projects/${category === "mechanics" ? "Mechanics" : "architecture"}/${folder}/`),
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
    title: "شبكة التكييف بمستشفى الملك فهد بالدمام",
    titleEn: "Air Conditioning Network at King Fahd Hospital in Dammam",
    shortDescription: "شبكة أنظمة تكييف لمستشفى الملك فهد بالدمام.",
    shortDescriptionEn:
      "Air conditioning system network at King Fahd Hospital in Dammam.",
    description:
      "مشروع شبكات التكييف بمستشفى الملك فهد بالدمام، ويشمل أعمال الأنظمة الميكانيكية الخاصة بالتبريد والتوزيع.",
    descriptionEn:
      "An air conditioning network project at King Fahd Hospital in Dammam, covering mechanical cooling and distribution systems.",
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
];

export const categoryLabels = {
  architecture: "معماري",
  mechanics: "ميكانيكا",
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
