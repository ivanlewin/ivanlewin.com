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
    email: string;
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
    email: string;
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
    email: "ivanlewin.trabajo@gmail.com",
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
      email: "Email",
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
        company: "Smart Safety",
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
        company: "Menta Comunicacion",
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
    education: [
      {
        period: "2023 - Present",
        title: "Universidad de Buenos Aires, Bachelor's in Systems Analysis",
        detail: "Licenciatura en Analisis de Sistemas, FIUBA.",
      },
      {
        period: "2013 - 2017",
        title: "Colegio Nacional de Buenos Aires, High School",
        detail: "Bachiller.",
      },
    ],
    courses: [
      { period: "2023", title: "Epic React, Kent C. Dodds", detail: "Advanced React architecture and patterns." },
      { period: "2021", title: "Just JavaScript, Dan Abramov", detail: "JavaScript mental models and fundamentals." },
      { period: "2021", title: "The Frontend Developer Career Path, Scrimba", detail: "Frontend foundations and applied UI work." },
      { period: "2020", title: "CS50's Introduction to Computer Science, HarvardX", detail: "Computer science fundamentals." },
    ],
  },
  es: {
    language: "es",
    localeLabel: "Espanol",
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
      "Ingeniero full-stack enfocado en interfaces SaaS confiables, flujos respaldados por APIs y herramientas operativas. Trabajo especialmente bien con React, Next.js, TypeScript, Python y el puente entre producto, soporte, documentacion y onboarding.",
    sectionLabels: {
      contact: "Contacto",
      stack: "Stack",
      languages: "Idiomas",
      experience: "Experiencia",
      projects: "Impacto seleccionado",
      education: "Educacion",
      courses: "Cursos",
    },
    contactLabels: {
      location: "Ubicacion",
      email: "Email",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    skills: shared.skills,
    languages: [
      { name: "Espanol", level: "Nativo", score: 5 },
      { name: "Ingles", level: "Profesional", score: 4 },
      { name: "Portugues", level: "Basico", score: 2 },
    ],
    experience: [
      {
        role: "Desarrollador web",
        company: "Smart Safety",
        period: "May 2021 - Presente",
        bullets: [
          "Desarrollo y mantengo una plataforma web en produccion con React, Next.js, TypeScript, Django REST Framework, Python y PostgreSQL.",
          "Lleve adelante actualizaciones importantes de dependencias front-end y modernizacion, reduciendo deuda sin desestabilizar flujos usados por clientes.",
          "Internacionalice partes de la aplicacion y ayude a lanzar soporte offline para uso en campo con conectividad poco confiable.",
          "Escribo documentacion tecnica interna y externa, colaboro con Customer Success y acompano el onboarding de nuevas personas del equipo.",
        ],
      },
      {
        role: "Analista de datos",
        company: "Menta Comunicacion",
        period: "Feb 2020 - Abr 2021",
        bullets: [
          "Arme herramientas de scraping web y social con Selenium, Python y JavaScript para flujos recurrentes de analisis.",
          "Trabaje con APIs REST y GraphQL, librerias de Python y R, y pipelines de reporting para analisis de KPIs.",
          "Cree recursos de data wrangling y visualizacion con Tidyverse, Shiny y otras herramientas del ecosistema R.",
        ],
      },
    ],
    projects: [
      {
        name: "Internacionalizacion",
        description:
          "Ayude a preparar un producto en produccion para soporte multi-idioma, tocando estructura de UI, flujos de copy e implementacion lista para traducciones.",
        tags: ["i18n", "React", "Producto"],
      },
      {
        name: "Flujos offline",
        description:
          "Contribui al soporte offline para usuarios que trabajan en campo, equilibrando disponibilidad de datos, estado y restricciones de confiabilidad.",
        tags: ["Confiabilidad", "UX", "SaaS"],
      },
      {
        name: "Modernizacion",
        description:
          "Realice actualizaciones de dependencias y front-end cuidando regresiones, mantenibilidad y experiencia diaria de desarrollo.",
        tags: ["Next.js", "TypeScript", "DX"],
      },
      {
        name: "Sistemas de conocimiento",
        description:
          "Mantengo documentacion tecnica y material de onboarding para que el conocimiento de producto este disponible entre ingenieria, soporte y clientes.",
        tags: ["Docs", "Soporte", "Onboarding"],
      },
    ],
    education: [
      {
        period: "2023 - Presente",
        title: "Universidad de Buenos Aires, Licenciatura en Analisis de Sistemas",
        detail: "FIUBA.",
      },
      {
        period: "2013 - 2017",
        title: "Colegio Nacional de Buenos Aires, Bachiller",
        detail: "Educacion secundaria.",
      },
    ],
    courses: [
      { period: "2023", title: "Epic React, Kent C. Dodds", detail: "Arquitectura y patrones avanzados de React." },
      { period: "2021", title: "Just JavaScript, Dan Abramov", detail: "Modelos mentales y fundamentos de JavaScript." },
      { period: "2021", title: "The Frontend Developer Career Path, Scrimba", detail: "Fundamentos frontend y trabajo aplicado de UI." },
      { period: "2020", title: "CS50's Introduction to Computer Science, HarvardX", detail: "Fundamentos de ciencias de la computacion." },
    ],
  },
};

export function getResume(language: string | undefined): Resume {
  return language === "es" ? resumes.es : resumes.en;
}
