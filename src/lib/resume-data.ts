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
    name: "Ivan Lewin",
    initials: "IL",
    location: "Buenos Aires, Argentina",
    github: "github.com/ivanlewin",
    linkedin: "linkedin.com/in/ivanlewin",
  },
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "Django REST",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "i18n",
    "Offline-first",
    "Documentation",
    "Customer Success",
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
      "Full-stack engineer building dependable SaaS interfaces, API-backed workflows, and operational tooling. Strongest around React, Next.js, TypeScript, Python, and the connective work between product, support, documentation, and onboarding.",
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
        role: "Web Developer",
        company: "Brio Team",
        period: "May 2021 - Present",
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
        name: "Internationalization",
        description:
          "Helped move a live product toward multi-language support, touching UI structure, copy workflows, and translation-ready implementation details.",
        tags: ["i18n", "React", "Product"],
      },
      {
        name: "Offline workflows",
        description:
          "Contributed to offline-mode support for users operating in the field, balancing data availability, state, and reliability constraints.",
        tags: ["Reliability", "UX", "SaaS"],
      },
      {
        name: "Platform modernization",
        description:
          "Carried out dependency and front-end updates with attention to regression risk, maintainability, and day-to-day developer experience.",
        tags: ["Next.js", "TypeScript", "DX"],
      },
      {
        name: "Knowledge systems",
        description:
          "Maintained technical docs and onboarding material so product knowledge stays available across engineering, support, and customers.",
        tags: ["Docs", "Support", "Onboarding"],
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
      "Ingeniero full-stack enfocado en interfaces SaaS confiables, flujos respaldados por APIs y herramientas operativas. Trabajo especialmente bien con React, Next.js, TypeScript, Python y el puente entre producto, soporte, documentación y onboarding.",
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
        role: "Desarrollador web",
        company: "Brio Team",
        period: "May 2021 - Presente",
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
        name: "Internacionalización",
        description:
          "Ayudé a preparar un producto en producción para soporte multidioma, tocando estructura de UI, flujos de copy e implementación lista para traducciones.",
        tags: ["i18n", "React", "Producto"],
      },
      {
        name: "Flujos offline",
        description:
          "Contribuí al soporte offline para usuarios que trabajan en campo, equilibrando disponibilidad de datos, estado y restricciones de confiabilidad.",
        tags: ["Confiabilidad", "UX", "SaaS"],
      },
      {
        name: "Modernización",
        description:
          "Realicé actualizaciones de dependencias y front-end cuidando regresiones, mantenibilidad y experiencia diaria de desarrollo.",
        tags: ["Next.js", "TypeScript", "DX"],
      },
      {
        name: "Sistemas de conocimiento",
        description:
          "Mantengo documentación técnica y material de onboarding para que el conocimiento de producto esté disponible entre ingeniería, soporte y clientes.",
        tags: ["Docs", "Soporte", "Onboarding"],
      },
    ],
    education: [],
    courses: [],
  },
};

export function getResume(language: string | undefined): Resume {
  return language === "es" ? resumes.es : resumes.en;
}
