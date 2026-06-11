export type ResumeLanguage = "en" | "es";

export type Resume = {
  language: ResumeLanguage;
  localeLabel: string;
  fileName: string;
  person: {
    name: string;
    initials: string;
    role: string;
    location: string;
    github: string;
    linkedin: string;
  };
  nav: {
    download: string;
    switchLanguage: string;
    print: string;
  };
  summary: string;
  sectionLabels: {
    contact: string;
    stack: string;
    languages: string;
    experience: string;
    projects: string;
    education: string;
    courses: string;
  };
  contactLabels: {
    location: string;
    github: string;
    linkedin: string;
  };
  skills: string[];
  languages: Array<{
    name: string;
    level: string;
    score: number;
  }>;
  experience: Array<{
    role: string;
    company: string;
    period: string;
    bullets: string[];
  }>;
  projects: Array<{
    name: string;
    description: string;
    tags: string[];
  }>;
  education: Array<{
    period: string;
    title: string;
    detail: string;
  }>;
  courses: Array<{
    period: string;
    title: string;
    detail: string;
  }>;
};

const shared = {
  person: {
    name: "Iván Lewin",
    initials: "IL",
    location: "Buenos Aires, Argentina",
    github: "github.com/ivanlewin",
    linkedin: "linkedin.com/in/ivanlewin",
  },
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "AI products",
    "Product analytics",
    "Python",
    "Node.js",
    "PostgreSQL",
    "Cloud infrastructure",
    "Docker",
    "Marketing analytics",
  ],
};

export const resumes: Record<ResumeLanguage, Resume> = {
  en: {
    language: "en",
    localeLabel: "English",
    fileName: "ivan-lewin-resume-en.pdf",
    person: {
      ...shared.person,
      role: "Full-stack product engineer",
    },
    nav: {
      download: "Download PDF",
      switchLanguage: "Spanish",
      print: "Print",
    },
    summary:
      "Full-stack product engineer building AI-powered SaaS tools, API-backed workflows, and operational systems. Strongest around React, Next.js, TypeScript, PostgreSQL, analytics, cloud infrastructure, and the connective work between product, engineering, and go-to-market.",
    sectionLabels: {
      contact: "Contact",
      stack: "Stack",
      languages: "Languages",
      experience: "Experience",
      projects: "Selected impact",
      education: "Education",
      courses: "Courses",
    },
    contactLabels: {
      location: "Location",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    skills: shared.skills,
    languages: [
      { name: "Spanish", level: "Native", score: 5 },
      { name: "English", level: "Professional", score: 4 },
      { name: "Portuguese", level: "Basic", score: 2 },
    ],
    experience: [
      {
        role: "Full-stack Product Engineer",
        company: "Endless",
        period: "Oct 2023 - Present",
        bullets: [
          "Build AI-powered tools for creative teams working across social research, content creation, media workflows, and campaign planning.",
          "Work across a Next.js and TypeScript product stack, contributing to client experiences, server-side flows, APIs, PostgreSQL data modeling, and cloud infrastructure.",
          "Collaborate closely with engineering, product, and operations on product decisions, business model work, goal-setting, and the systems needed to support them.",
          "Own analytics and growth instrumentation across product analytics, marketing pixels, Google Tag Manager, Meta, LinkedIn Ads, and PostHog so product and marketing work stays measurable.",
          "Joined as an early engineer and contribute across backend architecture, product definition, AI-assisted development workflows, and day-to-day execution on a small team.",
        ],
      },
      {
        role: "Web Developer",
        company: "Brio Team",
        period: "May 2021 - Oct 2023",
        bullets: [
          "Develop and maintain a production web platform across React, Next.js, TypeScript, Django REST Framework, Python, and PostgreSQL.",
          "Led major front-end dependency upgrades and modernization work, reducing framework drift while keeping customer-facing workflows stable.",
          "Internationalized the application and helped ship offline-mode support for field-heavy usage where connectivity is unreliable.",
          "Write internal and customer-facing technical documentation, support Customer Success, and guide new teammates through onboarding.",
        ],
      },
      {
        role: "Data Analyst",
        company: "Menta Comunicación",
        period: "Feb 2020 - Apr 2021",
        bullets: [
          "Built web and social scraping tools with Selenium, Python, and JavaScript for recurring analysis workflows.",
          "Worked with REST and GraphQL APIs, Python and R libraries, and reporting pipelines for KPI analysis.",
          "Created data wrangling and visualization assets with Tidyverse, Shiny, and other R ecosystem tools.",
        ],
      },
    ],
    projects: [
      {
        name: "AI creative platform",
        description:
          "Build product surfaces for teams creating and researching content with AI chat, multi-model media workflows, and canvas-based collaboration.",
        tags: ["AI", "Next.js", "Product"],
      },
      {
        name: "Cross-functional execution",
        description:
          "Work with engineering, product, operations, and go-to-market stakeholders to turn ambiguous needs into shipped product and measurable systems.",
        tags: ["Product", "Operations", "SaaS"],
      },
      {
        name: "Analytics instrumentation",
        description:
          "Maintain product and marketing measurement across PostHog, Google Tag Manager, Meta, LinkedIn Ads, and related tracking workflows.",
        tags: ["Analytics", "Growth", "GTM"],
      },
      {
        name: "Platform modernization",
        description:
          "Carry out full-stack updates with attention to regression risk, maintainability, and day-to-day developer experience.",
        tags: ["TypeScript", "Cloud", "DX"],
      },
    ],
    education: [],
    courses: [],
  },
  es: {
    language: "es",
    localeLabel: "Español",
    fileName: "ivan-lewin-cv-es.pdf",
    person: {
      ...shared.person,
      role: "Ingeniero de producto full-stack",
    },
    nav: {
      download: "Descargar PDF",
      switchLanguage: "English",
      print: "Imprimir",
    },
    summary:
      "Ingeniero de producto full-stack enfocado en herramientas SaaS con IA, flujos respaldados por APIs y sistemas operativos. Trabajo especialmente bien con React, Next.js, TypeScript, PostgreSQL, analytics, infraestructura cloud y el puente entre producto, ingeniería y go-to-market.",
    sectionLabels: {
      contact: "Contacto",
      stack: "Stack",
      languages: "Idiomas",
      experience: "Experiencia",
      projects: "Impacto seleccionado",
      education: "Educación",
      courses: "Cursos",
    },
    contactLabels: {
      location: "Ubicación",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    skills: shared.skills,
    languages: [
      { name: "Español", level: "Nativo", score: 5 },
      { name: "Inglés", level: "Profesional", score: 4 },
      { name: "Portugués", level: "Básico", score: 2 },
    ],
    experience: [
      {
        role: "Ingeniero de producto full-stack",
        company: "Endless",
        period: "Oct 2023 - Presente",
        bullets: [
          "Construyo herramientas con IA para equipos creativos que trabajan en investigación de redes sociales, creación de contenido, medios y planificación de campañas.",
          "Trabajo sobre un stack de Next.js y TypeScript, contribuyendo en experiencias client-side, flujos server-side, APIs, modelado de datos en PostgreSQL e infraestructura cloud.",
          "Colaboro de cerca con ingeniería, producto y operaciones en decisiones de producto, modelo de negocio, definición de objetivos y los sistemas necesarios para sostenerlos.",
          "Me ocupo de la instrumentación de analytics y growth con product analytics, píxeles de marketing, Google Tag Manager, Meta, LinkedIn Ads y PostHog para medir producto y marketing.",
          "Entré como uno de los primeros ingenieros y colaboro en arquitectura backend, definición de producto, flujos de desarrollo asistidos por IA y ejecución diaria en un equipo chico.",
        ],
      },
      {
        role: "Desarrollador web",
        company: "Brio Team",
        period: "May 2021 - Oct 2023",
        bullets: [
          "Desarrollo y mantengo una plataforma web en producción con React, Next.js, TypeScript, Django REST Framework, Python y PostgreSQL.",
          "Llevé adelante actualizaciones importantes de dependencias front-end y modernización, reduciendo deuda sin desestabilizar flujos usados por clientes.",
          "Internacionalicé partes de la aplicación y ayudé a lanzar soporte offline para uso en campo con conectividad poco confiable.",
          "Escribo documentación técnica interna y externa, colaboro con Customer Success y acompaño el onboarding de nuevas personas del equipo.",
        ],
      },
      {
        role: "Analista de datos",
        company: "Menta Comunicación",
        period: "Feb 2020 - Abr 2021",
        bullets: [
          "Armé herramientas de scraping web y social con Selenium, Python y JavaScript para flujos recurrentes de análisis.",
          "Trabajé con APIs REST y GraphQL, librerías de Python y R, y pipelines de reporting para análisis de KPIs.",
          "Creé recursos de data wrangling y visualización con Tidyverse, Shiny y otras herramientas del ecosistema R.",
        ],
      },
    ],
    projects: [
      {
        name: "Plataforma creativa con IA",
        description:
          "Construyo superficies de producto para equipos que crean e investigan contenido con chat con IA, flujos multi-modelo y colaboración en canvas.",
        tags: ["IA", "Next.js", "Producto"],
      },
      {
        name: "Ejecución entre áreas",
        description:
          "Trabajo con ingeniería, producto, operaciones y go-to-market para convertir necesidades ambiguas en producto lanzado y sistemas medibles.",
        tags: ["Producto", "Operaciones", "SaaS"],
      },
      {
        name: "Instrumentación de analytics",
        description:
          "Mantengo medición de producto y marketing con PostHog, Google Tag Manager, Meta, LinkedIn Ads y flujos relacionados de tracking.",
        tags: ["Analytics", "Growth", "GTM"],
      },
      {
        name: "Modernización",
        description:
          "Realizo actualizaciones full-stack cuidando regresiones, mantenibilidad y experiencia diaria de desarrollo.",
        tags: ["TypeScript", "Cloud", "DX"],
      },
    ],
    education: [],
    courses: [],
  },
};

export function getResume(language: string | undefined): Resume {
  return language === "es" ? resumes.es : resumes.en;
}
