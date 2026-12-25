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
    { value: "+15", label: "Years of experience" },
    { value: "+250", label: "Projects completed" },
    { value: "+120", label: "Clients" },
    { value: "+50", label: "Engineers and experts" },
  ],
  aboutContent: {
    story:
      "Founded in 2009 with a clear vision, Dalel Al Emarah delivers integrated engineering solutions that combine technical precision with design innovation. Starting with a small team of passionate engineers, the company has grown over more than fifteen years into a trusted partner for government entities, real estate developers, and private-sector clients across the Kingdom.",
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
        year: "2009",
        event: "Company founded in Riyadh with a team of five engineers.",
      },
      {
        year: "2013",
        event:
          "Expanded services to include electrical engineering and project management.",
      },
      {
        year: "2017",
        event: "Opened a second branch and completed our 100th major project.",
      },
      {
        year: "2021",
        event:
          "Achieved ISO 9001 certification for quality management systems.",
      },
      {
        year: "2024",
        event: "Completed more than 250 projects across the Kingdom.",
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
    workingTime: "8:00 AM – 5:00 PM",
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
      "Explore some of our leading projects in architectural, civil, and electrical engineering.",
    ctaSubtitle: "Get Started",
    ctaTitle: "Ready to start your next project?",
    ctaDescription:
      "Let's discuss how our engineering expertise can turn your vision into reality. Contact us today for a free consultation.",
    trustedSince: "A trusted partner since 2009",
  },
  aboutPage: {
    badge: "About Us",
    title: "Our Story & Values",
    subtitle:
      "Meet the team and principles that guide our work at Dalel Al Emarah.",
    storySubtitle: "Company Overview",
    storyTitle: "Over 15 Years of Engineering Excellence",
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
      "A showcase of our engineering excellence across architectural, civil, and electrical projects.",
    sectionSubtitle: "Portfolio",
    sectionTitle: "Project Portfolio",
    sectionDescription:
      "Filter projects by discipline to explore our work in each field.",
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
    namePlaceholder: "John Smith",
    emailPlaceholder: "example@email.com",
    phonePlaceholder: "+966 5X XXX XXXX",
    messagePlaceholder: "Tell us about your project...",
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
      image: services[3].image,
      icon: services[3].icon,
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
      image: services[4].image,
      icon: services[4].icon,
    },
  ],
  projects: [
    {
      id: "riyadh-tower-complex",
      title: "Riyadh Tower Complex",
      category: "architecture",
      location: "Riyadh, Saudi Arabia",
      year: 2023,
      coverImage: projects[0].coverImage,
      shortDescription:
        "A 42-story mixed-use tower with sustainable design and LEED Gold certification.",
      description:
        "Riyadh Tower Complex is a landmark in the heart of the capital. Our team led the architectural work from concept through construction documents, integrating advanced facade systems, optimized floor plates, and efficient MEP coordination.",
      scopeOfWork: [
        "Full architectural design and documentation",
        "Facade engineering and material specification",
        "BIM coordination with MEP consultants",
        "Permit submission and authority approval support",
      ],
      technologies: projects[0].technologies,
      gallery: projects[0].gallery,
      featured: true,
    },
    {
      id: "eastern-bridge-expansion",
      title: "Eastern Region Bridge Expansion",
      category: "civil",
      location: "Dammam, Saudi Arabia",
      year: 2022,
      coverImage: projects[1].coverImage,
      shortDescription:
        "Expansion and structural reinforcement of a major bridge to accommodate growing traffic.",
      description:
        "This project involved the structural assessment and expansion of a vital bridge on a major traffic corridor. Our civil engineers designed new pile foundations, deck widening, and seismic reinforcement while maintaining partial traffic flow during construction.",
      scopeOfWork: [
        "Structural assessment and load analysis",
        "Bridge widening design",
        "Foundation strengthening",
        "Construction staging plans",
      ],
      technologies: projects[1].technologies,
      gallery: projects[1].gallery,
      featured: true,
    },
    {
      id: "smart-campus-electrical",
      title: "Smart Electrical Campus Network",
      category: "electrical",
      location: "Jeddah, Saudi Arabia",
      year: 2024,
      coverImage: projects[2].coverImage,
      shortDescription:
        "Integrated smart electrical infrastructure for a 50-hectare campus expansion.",
      description:
        "We designed a comprehensive electrical distribution network for a new campus wing, including smart metering, solar integration, and centralized building management systems to optimize energy use.",
      scopeOfWork: [
        "Medium- and low-voltage network design",
        "Solar power system integration",
        "BMS and smart metering infrastructure",
        "Emergency and backup power systems",
      ],
      technologies: projects[2].technologies,
      gallery: projects[2].gallery,
      featured: true,
    },
    {
      id: "luxury-villa-estate",
      title: "Luxury Villa Estate",
      category: "architecture",
      location: "Al Khobar, Saudi Arabia",
      year: 2021,
      coverImage: projects[3].coverImage,
      shortDescription:
        "A luxury residential design blending contemporary architecture with local identity.",
      description:
        "A 2,400 m² luxury villa designed with open-plan living, internal courtyards, and high-end finishes. Our team managed the full design cycle, including landscape coordination and interior planning.",
      scopeOfWork: [
        "Architectural design and 3D visualization",
        "Interior planning coordination",
        "Landscape integration",
        "Construction supervision",
      ],
      technologies: projects[3].technologies,
      gallery: projects[3].gallery,
      featured: true,
    },
    {
      id: "industrial-warehouse-complex",
      title: "Industrial Warehouse Complex",
      category: "civil",
      location: "Jubail, Saudi Arabia",
      year: 2020,
      coverImage: projects[4].coverImage,
      shortDescription:
        "A pre-engineered steel warehouse with expansive spaces and advanced logistics infrastructure.",
      description:
        "Design and supervision of a 45,000 m² logistics center featuring pre-engineered metal buildings, heavy-duty concrete floors, and extensive drainage networks in Jubail Industrial City.",
      scopeOfWork: [
        "Steel structure design",
        "Foundation and slab engineering",
        "Site grading and drainage",
        "Construction supervision",
      ],
      technologies: projects[4].technologies,
      gallery: projects[4].gallery,
      featured: true,
    },
    {
      id: "hospital-power-upgrade",
      title: "Hospital Electrical Upgrade",
      category: "electrical",
      location: "Madinah, Saudi Arabia",
      year: 2019,
      coverImage: projects[5].coverImage,
      shortDescription:
        "A critical electrical infrastructure upgrade for a 300-bed hospital.",
      description:
        "A critical electrical upgrade including new main switchgear, backup UPS systems, generator synchronization, and medical isolated power circuits compliant with healthcare facility standards.",
      scopeOfWork: [
        "Main switchgear replacement",
        "UPS and generator synchronization",
        "Medical isolated power circuits",
        "Healthcare facility code compliance",
      ],
      technologies: projects[5].technologies,
      gallery: projects[5].gallery,
      featured: false,
    },
  ],
  projectCategories: [
    { key: "all", label: "All" },
    { key: "architecture", label: "Architecture" },
    { key: "civil", label: "Civil" },
    { key: "electrical", label: "Electrical" },
  ],
  categoryLabels: {
    architecture: "Architecture",
    civil: "Civil",
    electrical: "Electrical",
  },
  teamMembers: [
    {
      id: "abdulrahman-al-alfaqiri",
      name: "Eng. Abdulrahman Al-Alfaqiri",
      position: "General Manager & Principal Engineer",
      bio: "More than 15 years leading major infrastructure and commercial projects in the Kingdom. Licensed specialist in structural engineering and project management.",
      photo: teamMembers[0].photo,
    },
    {
      id: "abdullah-al-zahri",
      name: "Eng. Abdullah Al-Zahri",
      position: "Head of Electrical Engineering",
      bio: "Award-winning electrical engineer specializing in sustainable commercial and mixed-use projects. LEED AP certified.",
      photo: teamMembers[1].photo,
    },
    {
      id: "omar-khalil",
      name: "Eng. Omar Khalil",
      position: "Senior Civil Engineer",
      bio: "Expert in bridge engineering, structural reinforcement, and heavy infrastructure. Previously led major government transportation projects.",
      photo: teamMembers[2].photo,
    },
    {
      id: "fatima-al-otaibi",
      name: "Eng. Fatima Al-Otaibi",
      position: "Head of Electrical Engineering",
      bio: "Specialist in smart building systems, renewable energy integration, and electrical design for healthcare facilities. More than 15 years of field experience.",
      photo: teamMembers[3].photo,
    },
    {
      id: "khalid-mansour",
      name: "Eng. Khalid Mansour",
      position: "Project Manager",
      bio: "PMP-certified project manager with a strong record of delivering multidisciplinary projects on time and within budget.",
      photo: teamMembers[4].photo,
    },
    {
      id: "layla-abdullah",
      name: "Eng. Layla Abdullah",
      position: "Construction Supervision Manager",
      bio: "Oversees quality control and safety compliance across all active projects. Former site engineer with deep expertise in local construction practices.",
      photo: teamMembers[5].photo,
    },
  ],
  imageAlt: {
    engineeringTeam: "Engineering team working on a project",
    engineeringOffice: "Engineering office",
    projectImage: (title, index) => `${title} - image ${index + 1}`,
  },
};

export function getTranslations(language) {
  return language === "en" ? english : arabic;
}
