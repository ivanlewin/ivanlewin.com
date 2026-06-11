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
      "Full-stack product engineer building AI-powered SaaS tools on a modern product stack. Comfortable moving between product, engineering, operations, and go-to-market work.",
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
          "Build AI tools for creative teams across social research, content creation, media workflows, and campaign planning.",
          "Work across the Next.js/TypeScript stack, from client flows and APIs to PostgreSQL data modeling, backend architecture, and cloud infrastructure.",
          "Joined as an early engineer and regularly cover gaps across product definition, AI-assisted development workflows, and execution on a small team.",
        ],
      },
      {
        role: "Web Developer",
        company: "Brio Team",
        period: "May 2021 - Oct 2023",
        bullets: [
          "Developed and maintained a production web platform across React, Next.js, TypeScript, Django REST Framework, Python, and PostgreSQL.",
          "Led major front-end dependency upgrades and modernization work, reducing framework drift while keeping customer-facing workflows stable.",
          "Internationalized the application and helped ship offline-mode support for field-heavy usage where connectivity is unreliable.",
          "Wrote technical documentation, supported Customer Success, and guided new teammates through onboarding.",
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
          "Build product surfaces for AI chat, multi-model media workflows, and canvas-based collaboration.",
        tags: ["AI", "Next.js", "Product"],
      },
      {
        name: "Cross-functional execution",
        description:
          "Turn ambiguous product, operations, and go-to-market needs into shipped software and measurable systems.",
        tags: ["Product", "Operations", "SaaS"],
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
      "Ingeniero de producto full-stack enfocado en herramientas SaaS con IA sobre un stack moderno de producto. Me muevo cómodo entre producto, ingeniería, operaciones y go-to-market.",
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
          "Construyo herramientas con IA para equipos creativos en investigación de redes sociales, creación de contenido, medios y planificación de campañas.",
          "Trabajo sobre el stack Next.js/TypeScript, desde flujos client-side y APIs hasta modelado en PostgreSQL, arquitectura backend e infraestructura cloud.",
          "Entré como uno de los primeros ingenieros y cubro necesidades de producto, desarrollo asistido por IA y ejecución diaria en un equipo chico.",
        ],
      },
      {
        role: "Desarrollador web",
        company: "Brio Team",
        period: "May 2021 - Oct 2023",
        bullets: [
          "Desarrollé y mantuve una plataforma web en producción con React, Next.js, TypeScript, Django REST Framework, Python y PostgreSQL.",
          "Llevé adelante actualizaciones importantes de dependencias front-end y modernización, reduciendo deuda sin desestabilizar flujos usados por clientes.",
          "Internacionalicé partes de la aplicación y ayudé a lanzar soporte offline para uso en campo con conectividad poco confiable.",
          "Escribí documentación técnica, colaboré con Customer Success y acompañé el onboarding de nuevas personas del equipo.",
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
          "Construyo superficies para chat con IA, flujos multi-modelo y colaboración en canvas.",
        tags: ["IA", "Next.js", "Producto"],
      },
      {
        name: "Ejecución entre áreas",
        description:
          "Convierto necesidades de producto, operaciones y go-to-market en software lanzado y sistemas medibles.",
        tags: ["Producto", "Operaciones", "SaaS"],
      },
    ],
    education: [],
    courses: [],
  },
};

export function getResume(language: string | undefined): Resume {
  return language === "es" ? resumes.es : resumes.en;
}
