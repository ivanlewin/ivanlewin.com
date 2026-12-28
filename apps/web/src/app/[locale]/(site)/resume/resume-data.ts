import type { Locale } from "@/i18n/config";
import type { Company } from "@/components/company-logo";

// The resume, in each language of the site. The web page, the PDF and the Markdown all read it.

export type Resume = {
  title: string;
  fileName: string;
  person: {
    name: string;
    role: string;
    location: string;
    github: string;
    linkedin: string;
  };
  nav: {
    download: string;
    formats: { pdf: string; markdown: string; text: string };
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
    companyUrl: string;
    logo: Company;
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

const resumes: Record<Locale, Resume> = {
  en: {
    title: "Resume",
    fileName: "ivan-lewin-resume-en.pdf",
    person: {
      ...shared.person,
      role: "Full-stack product engineer",
    },
    nav: {
      download: "Download",
      formats: { pdf: "PDF", markdown: "Markdown", text: "Plain text" },
    },
    summary:
      "I build AI-powered tools on a modern product stack, moving comfortably between product, engineering, operations, and go-to-market work.",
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
      { name: "Portuguese", level: "Conversational", score: 3 },
    ],
    experience: [
      {
        role: "Full-stack Product Engineer",
        company: "Endless",
        companyUrl: "https://endless.app/",
        logo: "endless",
        period: "Oct 2023 - Present",
        bullets: [
          "Build AI tools for creative teams across social research, content creation, media workflows, and campaign planning.",
          "Work across the Next.js/TypeScript stack, from client flows and APIs to PostgreSQL data modeling, backend architecture, and cloud infrastructure.",
          "Joined as an early engineer and regularly cover gaps across product definition, AI-assisted development workflows, and execution on a small team.",
        ],
      },
      {
        role: "Web Developer",
        company: "BRIO",
        companyUrl: "https://brio.team/",
        logo: "brio",
        period: "May 2021 - Oct 2023",
        bullets: [
          "Developed and maintained a production web platform across React, Next.js, TypeScript, Django REST Framework, Python, and PostgreSQL.",
          "Solved varied product and technical challenges across frontend, backend, internationalization, offline workflows, and customer-facing reliability.",
          "Coordinated with engineering, Customer Success, and new teammates through agile delivery, technical documentation, and onboarding.",
        ],
      },
      {
        role: "Data Analyst",
        company: "Menta Comunicación",
        companyUrl: "https://mentacomunicacion.com.ar/",
        logo: "menta",
        period: "Feb 2020 - Apr 2021",
        bullets: [
          "Built web and social media scraping tools with Selenium, Python, and JavaScript for recurring sentiment analysis workflows.",
          "Worked with REST and GraphQL APIs, Python and R libraries, and reporting pipelines for KPI analysis.",
          "Created data wrangling and visualization scripts with Tidyverse, Shiny, and other R ecosystem tools.",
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
    title: "Currículum",
    fileName: "ivan-lewin-cv-es.pdf",
    person: {
      ...shared.person,
      role: "Ingeniero de producto full-stack",
    },
    nav: {
      download: "Descargar",
      formats: { pdf: "PDF", markdown: "Markdown", text: "Texto plano" },
    },
    summary:
      "Construyo herramientas con IA sobre un stack moderno de producto, moviéndome cómodo entre producto, ingeniería, operaciones y go-to-market.",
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
      { name: "Portugués", level: "Conversacional", score: 3 },
    ],
    experience: [
      {
        role: "Ingeniero de producto full-stack",
        company: "Endless",
        companyUrl: "https://endless.app/",
        logo: "endless",
        period: "Oct 2023 - Presente",
        bullets: [
          "Construyo herramientas con IA para equipos creativos en investigación de redes sociales, creación de contenido, medios y planificación de campañas.",
          "Trabajo sobre el stack Next.js/TypeScript, desde flujos client-side y APIs hasta modelado en PostgreSQL, arquitectura backend e infraestructura cloud.",
          "Entré como uno de los primeros ingenieros y cubro necesidades de producto, desarrollo asistido por IA y ejecución diaria en un equipo chico.",
        ],
      },
      {
        role: "Desarrollador web",
        company: "BRIO",
        companyUrl: "https://brio.team/",
        logo: "brio",
        period: "May 2021 - Oct 2023",
        bullets: [
          "Desarrollé y mantuve una plataforma web en producción con React, Next.js, TypeScript, Django REST Framework, Python y PostgreSQL.",
          "Resolví desafíos variados de producto y tecnología en frontend, backend, internacionalización, flujos offline y confiabilidad para clientes.",
          "Coordiné con ingeniería, Customer Success y nuevas personas del equipo mediante entregas ágiles, documentación técnica y onboarding.",
        ],
      },
      {
        role: "Analista de datos",
        company: "Menta Comunicación",
        companyUrl: "https://mentacomunicacion.com.ar/",
        logo: "menta",
        period: "Feb 2020 - Abr 2021",
        bullets: [
          "Armé herramientas de scraping web y de redes sociales con Selenium, Python y JavaScript para flujos recurrentes de análisis de sentimiento.",
          "Trabajé con APIs REST y GraphQL, librerías de Python y R, y pipelines de reporting para análisis de KPIs.",
          "Creé scripts de data wrangling y visualización con Tidyverse, Shiny y otras herramientas del ecosistema R.",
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

export function getResume(locale: Locale): Resume {
  return resumes[locale];
}

/** The resume's files. Each key is a route segment (`/resume/pdf`) and a key of `nav.formats`. */
export const RESUME_FILES = {
  pdf: { extension: "pdf", contentType: "application/pdf" },
  markdown: { extension: "md", contentType: "text/markdown; charset=utf-8" },
  text: { extension: "txt", contentType: "text/plain; charset=utf-8" },
} as const;

export type ResumeFile = keyof typeof RESUME_FILES;

/** The file name of the resume in one format: the PDF's name with that format's extension. */
export function resumeFileName(resume: Resume, file: ResumeFile) {
  return resume.fileName.replace(/\.pdf$/u, `.${RESUME_FILES[file].extension}`);
}
