import { companyInfo, stats, aboutContent } from "./company";
import {
  navLinks,
  footerLinks,
  ui,
  homeContent,
  aboutPage,
  servicesPage,
  projectsPage,
  projectDetailsPage,
  teamPage,
  contactPage,
} from "./labels";
import { services } from "./services";
import { projects, projectCategories, categoryLabels } from "./projects";
import { teamMembers } from "./team";

const englishProjects = projects.map(
  ({ titleEn, shortDescriptionEn, descriptionEn, locationEn, ...project }) => ({
    ...project,
    title: titleEn,
    shortDescription: shortDescriptionEn,
    description: descriptionEn,
    location: locationEn,
  }),
);

const englishTeamMemberTranslations = {
  "abdulrahman-al-alfaqiri": {
    name: "Eng. Dr. Abdulrahman Al-Faqiri",
    position: "General Manager & CEO",
    bio: "Over 5 years of experience in applied civil engineering; holds a PhD in Engineering Management from Old Dominion University, USA.",
  },
  "abdullah-al-zahri": {
    name: "Eng. Abdullah Al-Zahri",
    position: "Head of Electrical Engineering",
    bio: "",
  },
  "ahmed-el-shenawy": {
    name: "Eng. Ahmed El-Shenawy",
    position: "Head of Architectural Engineering",
    bio: "",
  },
  "abdulghany-ali": {
    name: "Eng. Abdulghany Ali",
    position: "Head of Civil Engineering",
    bio: "",
  },
  "fared-nofal": {
    name: "Eng. Fareed Nofal",
    position: "Head of Mechanical Engineering",
    bio: "",
  },
  "hossam-eldin-gamal": {
    name: "Eng. Hossam Eldin Gamal",
    position: "Head of Surveying",
    bio: "",
  },
  "waleed-al-badri": {
    name: "Eng. Waleed Al-Badri",
    position: "Civil Engineer",
    bio: "",
  },
  "mohamed-abdelrazak": {
    name: "Eng. Mohamed Abdelrazak",
    position: "Architectural Engineer",
    bio: "",
  },
  "ayman-al-hatmi": {
    name: "Eng. Ayman Al-Hatmi",
    position: "Architectural Engineer",
    bio: "",
  },
  "ebrahim-alqsas": {
    name: "Eng. Ibrahim Al-Qassas",
    position: "Civil Engineer",
    bio: "",
  },
  "khalid-mansour": {
    name: "Eng. Ahmed Sedor El-Deen",
    position: "Mechanical Engineer",
    bio: "",
  },
  "yousef-ahmed": {
    name: "Eng. Yousef Ahmed",
    position: "Design Review Department",
    bio: "",
  },
  "abdelazez-elharby": {
    name: "Eng. Abdulaziz Al-Harbi",
    position: "Civil Technician",
    bio: "",
  },
  "hussen-al-odroosy": {
    name: "Eng. Hussein Al-Odroosy",
    position: "Architectural Engineer and Planner",
    bio: "",
  },
};

const englishTeamMembers = teamMembers.map((member) => {
  const translation = englishTeamMemberTranslations[member.id];

  if (!translation) {
    throw new Error(
      `Missing English translation for team member "${member.id}".`,
    );
  }

  return { ...member, ...translation };
});

const arabic = {
  siteTitle: "دليل العمارة | استشارات هندسية",
  siteDescription:
    "دليل العمارة — شركة استشارات هندسية متخصصة في الحلول المعمارية والمدنية والكهربائية.",
  companyInfo,
  stats,
  aboutContent,
  navLinks,
  footerLinks,
  ui,
  homeContent,
  aboutPage,
  servicesPage,
  projectsPage,
  projectDetailsPage,
  teamPage,
  contactPage,
  services,
  projects,
  projectCategories,
  categoryLabels,
  teamMembers,
  imageAlt: {
    engineeringTeam: "فريق هندسي يعمل على مشروع",
    engineeringOffice: "مكتب هندسي",
    projectImage: (title, index) => `${title} - صورة ${index + 1}`,
  },
};

const english = {
  siteTitle: "Dalel Al Emarah | Engineering Consultancy",
  siteDescription:
    "Dalel Al Emarah is an engineering consultancy specializing in architectural, civil, and electrical solutions.",
  companyInfo: {
    ...companyInfo,
    name: companyInfo.nameEn,
    tagline: "Integrated engineering solutions for a more sustainable future",
    subtitle: "Engineering Consultancy",
    description:
      "We provide engineering consultancy, design, supervision, and construction services to the highest standards of quality and efficiency.",
    address:
      "Al Qurtubi Al Maliki, Riyadh–Qassim Road, Madinah 42364, Saudi Arabia",
  },
  stats: [
    { value: "+5", label: "Years of experience" },
    { value: "+1000", label: "Projects completed" },
    { value: "+500", label: "Clients" },
    { value: "+20", label: "Engineers and experts" },
  ],
  aboutContent: {
    story:
      "Founded in 2022 with a clear vision, Dalel Al Emarah delivers integrated engineering solutions that combine technical precision with design innovation. Starting with a small team of passionate engineers, the company has grown over more than fifteen years into a trusted partner for government entities, real estate developers, and private-sector clients across the Kingdom.",
    vision:
      "To be the region's leading engineering partner and set new standards in design, sustainability, and project delivery.",
    mission:
      "To deliver world-class engineering solutions that exceed client expectations, while prioritizing safety, sustainability, and long-term value in every project.",
    values: [
      {
        title: "Quality",
        description:
          "We uphold the highest quality standards at every stage of design, construction, and delivery.",
      },
      {
        title: "Innovation",
        description:
          "We apply the latest technologies and engineering practices to find creative solutions to complex challenges.",
      },
      {
        title: "Commitment",
        description:
          "We honor our promises on schedules and budgets while maintaining the highest level of professionalism.",
      },
      {
        title: "Transparency",
        description:
          "We build client relationships on clarity, ongoing communication, and mutual trust.",
      },
      {
        title: "Sustainability",
        description:
          "We integrate sustainability into our designs to use resources efficiently and support a lasting built environment.",
      },
    ],
    timeline: [
      {
        year: "2022",
        event: "Company founded in Riyadh with a team of five engineers.",
      },
      {
        year: "2023",
        event:
          "Expanded services to include electrical engineering and project management.",
      },
      {
        year: "2024",
        event:
          "Achieved ISO 9001 certification for quality management systems.",
      },
      {
        year: "2026",
        event: "Completed more than 1000 projects across the Kingdom.",
      },
    ],
  },
  navLinks: [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/projects", label: "Projects" },
    { to: "/team", label: "Our Team" },
    { to: "/contact", label: "Contact" },
  ],
  footerLinks: [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/projects", label: "Projects" },
    { to: "/team", label: "Our Team" },
    { to: "/contact", label: "Contact" },
  ],
  ui: {
    getQuote: "Request a Quote",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    learnMore: "Learn more",
    viewAllServices: "View all services",
    viewAllProjects: "View all projects",
    browseWork: "Explore our work",
    contactToday: "Contact us today",
    backToProjects: "Back to projects",
    noProjectsFound: "No projects found in this category.",
    startSimilarProject: "Start a similar project",
    sendMessage: "Send message",
    formSuccess: "Thank you for contacting us! We'll get back to you soon.",
    allRightsReserved: "All rights reserved.",
    quickLinks: "Quick Links",
    contactInfo: "Contact Information",
    workingHours: "Working Hours",
    workingDays: "Saturday – Thursday",
    workingTime: "9:00 AM – 5:00 PM",
    closedWeekend: "Closed on Friday",
    mapTitle: "Office location",
    featuresTitle: "Key Features",
    viewProjects: "View our projects",
    contactUs: "Contact us",
  },
  homeContent: {
    heroBadge: "Engineering Consultancy",
    aboutSubtitle: "About Us",
    aboutTitle: "Building the future with precision and integrity",
    aboutPreview:
      "For more than fifteen years, Dalel Al Emarah has been at the forefront of engineering innovation in the Kingdom. Our multidisciplinary team delivers integrated solutions from initial design through construction supervision.",
    aboutCta: "More about the company",
    servicesSubtitle: "Our Services",
    servicesTitle: "Comprehensive Engineering Solutions",
    servicesDescription:
      "From architectural design to on-site supervision, we offer a full range of engineering consultancy services.",
    projectsSubtitle: "Our Portfolio",
    projectsTitle: "Featured Projects",
    projectsDescription:
      "Explore a selection of our architectural, mechanical, and surveying projects.",
    ctaSubtitle: "Get Started",
    ctaTitle: "Ready to start your next project?",
    ctaDescription:
      "Let's discuss how our engineering expertise can turn your vision into reality. Contact us today for a free consultation.",
    trustedSince: "A trusted partner",
  },
  aboutPage: {
    badge: "About Us",
    title: "Our Story & Values",
    subtitle:
      "Meet the team and principles that guide our work at Dalel Al Emarah.",
    storySubtitle: "Company Overview",
    storyTitle: "Over 5 Years of Engineering Excellence",
    visionTitle: "Our Vision",
    missionTitle: "Our Mission",
    valuesSubtitle: "What Drives Us",
    valuesTitle: "Our Values",
    valuesDescription:
      "These principles guide every project we deliver and every relationship we build with our clients.",
    timelineSubtitle: "Our Journey",
    timelineTitle: "Key Milestones",
    timelineDescription:
      "A look at our growth from a startup to a trusted engineering partner.",
  },
  servicesPage: {
    badge: "What We Do",
    title: "Our Services",
    subtitle:
      "Integrated engineering consultancy services tailored to every project.",
    sectionSubtitle: "Our Expertise",
    sectionTitle: "End-to-End Engineering Services",
    sectionDescription:
      "Every department brings specialized expertise and a strong commitment to quality.",
  },
  projectsPage: {
    badge: "Our Portfolio",
    title: "Our Projects",
    subtitle:
      "Explore a selection of our architectural, mechanical, and surveying projects.",
    sectionSubtitle: "Portfolio",
    sectionTitle: "Project Portfolio",
    sectionDescription:
      "Explore our architectural, mechanical, and surveying projects and their images.",
  },
  projectDetailsPage: {
    overview: "Project Overview",
    scope: "Scope of Work",
    gallery: "Project Gallery",
    technologies: "Technologies Used",
    location: "Location",
    year: "Year Completed",
    category: "Category",
  },
  teamPage: {
    badge: "Our Team",
    title: "Meet the Team",
    subtitle:
      "A multidisciplinary team of licensed engineers and project managers committed to exceptional results.",
    sectionSubtitle: "Leadership & Expertise",
    sectionTitle: "The Engineers Behind Our Success",
    sectionDescription:
      "Our team combines decades of experience with a passion for innovation and client satisfaction.",
  },
  contactPage: {
    badge: "Get in Touch",
    title: "Contact Us",
    subtitle:
      "Have a project in mind? We'd love to hear from you. Get in touch and we'll respond within one business day.",
    infoSubtitle: "Contact Information",
    infoTitle: "Let's Build Together",
    address: "Address",
    phone: "Phone",
    email: "Email",
    hours: "Working Hours",
    formTitle: "Send Us a Message",
    nameLabel: "Name",
    emailLabel: "Email",
    phoneLabel: "Phone Number",
    messageLabel: "Message",
    namePlaceholder: "Ahmed Gamal",
    emailPlaceholder: "example@email.com",
    phonePlaceholder: "+966 5X XXX XXXX",
    messagePlaceholder: "Tell us about your project...",
    successTitle: "Message sent successfully",
    closeSuccess: "Close success message",
    nameRequired: "Name is required.",
    nameMin: "Name must be at least 2 characters.",
    nameMax: "Name must be 100 characters or fewer.",
    emailRequired: "Email address is required.",
    emailInvalid: "Enter a valid email address.",
    emailMax: "Email address must be 254 characters or fewer.",
    phoneInvalid: "Enter a valid phone number.",
    phoneDigits: "Phone number must contain 7 to 15 digits.",
    messageRequired: "Message is required.",
    messageMin: "Message must be at least 10 characters.",
    messageMax: "Message must be 5,000 characters or fewer.",
    sending: "Sending...",
    sendFailed: "We couldn't send your message. Please try again later.",
    networkError:
      "Couldn't connect to the service. Check your connection and try again.",
    missingConfiguration:
      "The contact form isn't configured yet. Please contact us by phone or email.",
    emailSubject: "New website contact message - Dalel Al Emarah",
  },
  services: [
    {
      id: "architectural-engineering",
      title: "Architectural Engineering",
      shortDescription:
        "Innovative architectural designs that combine aesthetics, structural integrity, and functional efficiency.",
      description:
        "Our architectural team delivers comprehensive design solutions from concept through construction documents. We blend form, function, and sustainability to create inspiring, practical spaces.",
      features: [
        "Concept and schematic design",
        "3D modeling and BIM integration",
        "Space planning and interior coordination",
        "Building code and regulation compliance",
        "Sustainable design strategies",
      ],
      image: services[0].image,
      icon: services[0].icon,
    },
    {
      id: "civil-engineering",
      title: "Civil Engineering",
      shortDescription:
        "Robust infrastructure and structural solutions for roads, bridges, and major developments.",
      description:
        "From site development to complex structural systems, our civil engineers ensure every project is built on a solid foundation. We deliver geotechnical analysis, structural design, and infrastructure planning with precision.",
      features: [
        "Structural analysis and design",
        "Site development and earthworks",
        "Road and bridge engineering",
        "Foundation and retaining wall design",
        "Drainage and hydrology design",
      ],
      image: services[1].image,
      icon: services[1].icon,
    },
    {
      id: "electrical-engineering",
      title: "Electrical Engineering",
      shortDescription:
        "Smart power, lighting, and low-voltage systems designed for safety, efficiency, and future readiness.",
      description:
        "Our electrical team designs reliable power distribution networks, advanced lighting systems, and integrated building technologies that meet international standards and local regulations.",
      features: [
        "Power distribution network design",
        "Lighting and emergency systems",
        "Alarm and security system integration",
        "Renewable energy solutions",
        "Load calculations and panel schedules",
      ],
      image: services[2].image,
      icon: services[2].icon,
    },
    {
      id: "mechanical-engineering",
      title: "Mechanical Engineering",
      shortDescription:
        "Integrated mechanical systems for HVAC, refrigeration, ventilation, plumbing, and fire protection.",
      description:
        "We design and deliver specialized mechanical systems that improve building efficiency and occupant comfort. Our expertise includes HVAC, refrigeration, ventilation, plumbing, fire protection, and water pumping systems.",
      features: [
        "HVAC, refrigeration, and ventilation design",
        "Plumbing and water network design",
        "Fire protection and alarm systems",
        "Equipment selection and load calculations",
        "Coordination, execution, and quality control",
      ],
      image: services[3].image,
      icon: services[3].icon,
    },
    {
      id: "safety-engineering",
      title: "Safety Engineering, Fire Prevention and Protection",
      shortDescription:
        "Safety, fire prevention, and fire protection systems to safeguard buildings and occupants.",
      description:
        "We provide specialized engineering solutions for safety, fire prevention, and fire protection, including risk assessment and the design of alarms, suppression systems, and evacuation routes in compliance with civil defense requirements and approved codes.",
      features: [
        "Fire and safety risk assessment",
        "Fire alarm system design",
        "Fire suppression and sprinkler system design",
        "Evacuation plans and escape routes",
        "Civil defense and code compliance review",
      ],
      image: services[4].image,
      icon: services[4].icon,
    },
    {
      id: "project-management",
      title: "Project Management",
      shortDescription:
        "End-to-end project coordination for on-time, on-budget delivery and transparent communication.",
      description:
        "Our project managers bring discipline and clarity to complex projects. We coordinate multidisciplinary teams, manage schedules and budgets, and keep stakeholders informed at every stage.",
      features: [
        "Schedule and cost management",
        "Risk assessments and mitigation plans",
        "Stakeholder coordination",
        "Quality assurance programs",
        "Progress reporting and documentation",
      ],
      image: services[5].image,
      icon: services[5].icon,
    },
    {
      id: "construction-supervision",
      title: "Construction Supervision",
      shortDescription:
        "On-site supervision that ensures quality, safety compliance, and adherence to approved designs.",
      description:
        "Our supervision team is your eyes on the ground. We monitor construction quality, verify materials, conduct inspections, and resolve site issues to protect your investment and project schedule.",
      features: [
        "Daily site visits and inspections",
        "Quality control checklists",
        "Safety compliance monitoring",
        "Submittal and RFI reviews",
        "As-built documentation",
      ],
      image: services[6].image,
      icon: services[6].icon,
    },
    {
      id: "surveying",
      title: "Surveying",
      shortDescription:
        "Accurate surveying services to support project design, construction, and site monitoring.",
      description:
        "We provide land surveys, boundary and elevation setting, and mapping and spatial data to support project planning, design, and construction.",
      features: [
        "Topographic land surveys",
        "Site boundary, axis, and elevation setting",
        "Setting out project elements on site",
        "Mapping and spatial data preparation",
        "Surveying support during construction",
      ],
      image: services[7].image,
      icon: services[7].icon,
    },
  ],
  projects: englishProjects,
  projectCategories: [
    { key: "all", label: "All" },
    { key: "architecture", label: "Architecture" },
    { key: "mechanics", label: "Mechanical" },
    { key: "surveying", label: "Surveying" },
    { key: "civil", label: "Civil" },
    { key: "electrical", label: "Electrical" },
    { key: "safety", label: "Safety" },
    { key: "project-management", label: "Project Management" },
    { key: "construction-supervision", label: "Construction Supervision" },
  ],
  categoryLabels: {
    architecture: "Architecture",
    mechanics: "Mechanical",
    surveying: "Surveying",
    civil: "Civil",
    electrical: "Electrical",
    safety: "Safety",
    "project-management": "Project Management",
    "construction-supervision": "Construction Supervision",
  },
  teamMembers: englishTeamMembers,
  imageAlt: {
    engineeringTeam: "Engineering team working on a project",
    engineeringOffice: "Engineering office",
    projectImage: (title, index) => `${title} - image ${index + 1}`,
  },
};

export function getTranslations(language) {
  return language === "en" ? english : arabic;
}
