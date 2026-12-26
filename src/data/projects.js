const projectImageModules = import.meta.glob("../assets/projects/*/*.jpeg", {
  eager: true,
  import: "default",
});

function getProjectImages(folder) {
  const images = Object.entries(projectImageModules)
    .filter(([path]) => path.startsWith(`../assets/projects/${folder}/`))
    .sort(([firstPath], [secondPath]) =>
      firstPath.localeCompare(secondPath, undefined, { numeric: true }),
    )
    .map(([, image]) => image);

  if (images.length === 0) {
    throw new Error(`No project images found in "${folder}".`);
  }

  return images;
}

const projectDefinitions = [
  {
    id: "al3ola-club-academy",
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
    folder: "Chery-Automobile",
    title: "مركز سيارات شيري",
    titleEn: "Chery Automobile Center",
    shortDescription: "تصميم معماري لمعرض وخدمات سيارات شيري.",
    shortDescriptionEn: "An architectural design for a Chery showroom and service center.",
    description:
      "يظهر المشروع مبنى معرض وخدمات سيارات شيري بواجهة زجاجية ومساحة خارجية للسيارات.",
    descriptionEn:
      "The project features a Chery showroom and service center with a glazed facade and an outdoor vehicle area.",
  },
  {
    id: "drive-thru",
    folder: "Drive-Thru",
    title: "مشروع درايف ثرو",
    titleEn: "Drive-Thru Project",
    shortDescription: "تصور معماري لمشروع تجاري بنظام Drive-Thru.",
    shortDescriptionEn: "An architectural concept for a commercial drive-thru project.",
    description:
      "مجموعة تصورات معمارية للمشروع التجاري ومبانيه ومسارات حركة المركبات.",
    descriptionEn:
      "A collection of architectural views showing the commercial project, its buildings, and vehicle circulation.",
  },
  {
    id: "el3ola-club",
    folder: "el3ola-club",
    title: "نادي العلا الرياضي",
    titleEn: "AlUla Sports Club",
    shortDescription: "تصور معماري لمبنى ومرافق نادي العلا الرياضي.",
    shortDescriptionEn: "An architectural concept for AlUla Sports Club and its facilities.",
    description:
      "تصورات لمبنى ومرافق نادي العلا الرياضي، كما تظهر في صور المشروع.",
    descriptionEn:
      "Architectural views of AlUla Sports Club and its facilities, as shown in the project images.",
  },
  {
    id: "gas-station",
    folder: "gas-station",
    title: "محطة وقود",
    titleEn: "Gas Station",
    shortDescription: "تصميم معماري لمحطة وقود ومرافقها.",
    shortDescriptionEn: "An architectural design for a gas station and its facilities.",
    description:
      "تصور لمحطة وقود يوضح مباني الخدمات ومناطق التزود بالوقود ومسارات المركبات.",
    descriptionEn:
      "A gas station concept showing service buildings, fueling areas, and vehicle routes.",
  },
  {
    id: "profitable-assets-investment-company",
    folder: "Profitable-Assets-Investment-Company",
    title: "شركة الأصول الرابحة للاستثمار",
    titleEn: "Profitable Assets Investment Company",
    shortDescription: "مجموعة تصورات معمارية لمشروع الشركة الاستثماري.",
    shortDescriptionEn: "Architectural views of the company's investment project.",
    description:
      "مجموعة صور لمشروع استثماري تتضمن تصورات معمارية لمبانيه وواجهاته.",
    descriptionEn:
      "A collection of images showing architectural concepts for the investment project's buildings and facades.",
  },
  {
    id: "toyota",
    folder: "toyota",
    title: "مركز تويوتا للسيارات",
    titleEn: "Toyota Automotive Center",
    shortDescription: "تصميم معماري لمركز عرض وخدمات سيارات تويوتا.",
    shortDescriptionEn: "An architectural design for a Toyota showroom and service center.",
    description:
      "تصورات معمارية لمركز تويوتا للسيارات، تشمل الواجهات ومناطق العرض والخدمات.",
    descriptionEn:
      "Architectural views of a Toyota automotive center, including its facades, display areas, and services.",
  },
];

export const projects = projectDefinitions.map((project) => {
  const { folder, ...details } = project;
  const gallery = getProjectImages(folder);

  return {
    ...details,
    category: "architecture",
    coverImage: gallery[0],
    gallery,
    featured: true,
  };
});

export const projectCategories = [
  { key: "all", label: "الكل" },
  { key: "architecture", label: "معماري" },
];

export const categoryLabels = {
  architecture: "معماري",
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
