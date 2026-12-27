"use client";

import { Download, Languages, Monitor, Moon, Printer, Sun } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import type { Resume } from "@/lib/resume-data";

type ResumePageProps = {
  resume: Resume;
};

type ThemeMode = "system" | "light" | "dark";
type ResolvedTheme = "light" | "dark";

export function ResumePage({ resume }: ResumePageProps) {
  const alternateLanguage = resume.language === "en" ? "es" : "en";
  const [themeMode, setThemeMode] = useState<ThemeMode>("system");
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>("light");
  const resolvedTheme = themeMode === "system" ? systemTheme : themeMode;
  const nextThemeMode = getNextThemeMode(themeMode);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemTheme = () =>
      setSystemTheme(mediaQuery.matches ? "dark" : "light");
    const storedTheme = window.localStorage.getItem("resume-theme");

    updateSystemTheme();

    if (isThemeMode(storedTheme)) {
      setThemeMode(storedTheme);
    }

    mediaQuery.addEventListener("change", updateSystemTheme);

    return () => mediaQuery.removeEventListener("change", updateSystemTheme);
  }, []);

  function toggleTheme() {
    setThemeMode(nextThemeMode);
    window.localStorage.setItem("resume-theme", nextThemeMode);
  }

  return (
    <main
      className="page-shell"
      data-theme={resolvedTheme}
      data-theme-mode={themeMode}
    >
      <header className="topbar">
        <Link className="brand-lockup" href={`/${resume.language}`}>
          <span className="mark">{resume.person.initials}</span>
          <span className="brand-text">
            <strong>{resume.person.name}</strong>
            <span>{resume.title}</span>
          </span>
        </Link>

        <nav className="actions" aria-label="Resume actions">
          <button
            className="icon-button"
            onClick={toggleTheme}
            title={`Theme: ${themeMode}. Switch to ${nextThemeMode} mode`}
            aria-label={`Theme: ${themeMode}. Switch to ${nextThemeMode} mode`}
          >
            <ThemeIcon themeMode={themeMode} />
          </button>
          <Link
            className="icon-button"
            href={`/${alternateLanguage}`}
            title={resume.nav.switchLanguage}
          >
            <Languages size={16} aria-hidden="true" />
          </Link>
          <button
            className="icon-button"
            onClick={() => window.print()}
            title={resume.nav.print}
          >
            <Printer size={16} aria-hidden="true" />
          </button>
          <a
            className="text-button primary"
            href={`/resume/${resume.language}/pdf`}
          >
            <Download size={15} aria-hidden="true" />
            <span>{resume.nav.download}</span>
          </a>
        </nav>
      </header>

      <div className="resume-wrap">
        <aside className="sidebar">
          <section className="identity">
            <div className="name-block">
              <p className="mono-label">{resume.person.location}</p>
              <h1>{resume.person.name}</h1>
              <p className="role">{resume.person.role}</p>
            </div>
            <p className="summary">{resume.summary}</p>
          </section>

          <section className="meta-grid" aria-labelledby="contact-title">
            <h2 className="section-title" id="contact-title">
              {resume.sectionLabels.contact}
            </h2>
            <div className="meta-list">
              <MetaItem
                label={resume.contactLabels.location}
                value={resume.person.location}
              />
              <MetaItem
                label={resume.contactLabels.github}
                value={resume.person.github}
                href={`https://${resume.person.github}`}
              />
              <MetaItem
                label={resume.contactLabels.linkedin}
                value={resume.person.linkedin}
                href={`https://${resume.person.linkedin}`}
              />
            </div>
          </section>

          <section className="section" aria-labelledby="stack-title">
            <h2 className="section-title" id="stack-title">
              {resume.sectionLabels.stack}
            </h2>
            <div className="skill-cloud">
              {resume.skills.map((skill) => (
                <span className="skill-chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="section" aria-labelledby="language-title">
            <h2 className="section-title" id="language-title">
              {resume.sectionLabels.languages}
            </h2>
            <div className="language-list">
              {resume.languages.map((language) => (
                <div className="language-row" key={language.name}>
                  <div className="language-top">
                    <span>{language.name}</span>
                    <span>{language.level}</span>
                  </div>
                  <div className="dots" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, index) => (
                      <span
                        className={
                          index < language.score ? "dot filled" : "dot"
                        }
                        key={index}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </aside>

        <div className="main-column">
          <section className="section" aria-labelledby="experience-title">
            <h2 className="section-title" id="experience-title">
              {resume.sectionLabels.experience}
            </h2>
            <div className="experience-list">
              {resume.experience.map((job) => (
                <article
                  className="experience-item"
                  key={`${job.company}-${job.role}`}
                >
                  <p className="date-range">{job.period}</p>
                  <div className="item-body">
                    <div className="item-title">
                      <h3>{job.role}</h3>
                      <a href={job.companyUrl} target="_blank" rel="noreferrer">
                        {job.company}
                      </a>
                    </div>
                    <ul className="bullets">
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section" aria-labelledby="projects-title">
            <h2 className="section-title" id="projects-title">
              {resume.sectionLabels.projects}
            </h2>
            <div className="project-grid">
              {resume.projects.map((project) => (
                <article className="project-card" key={project.name}>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <CompactSection
            title={resume.sectionLabels.education}
            items={resume.education}
          />
          <CompactSection
            title={resume.sectionLabels.courses}
            items={resume.courses}
          />
        </div>
      </div>
    </main>
  );
}

function getNextThemeMode(themeMode: ThemeMode): ThemeMode {
  if (themeMode === "system") {
    return "light";
  }

  if (themeMode === "light") {
    return "dark";
  }

  return "system";
}

function isThemeMode(value: string | null): value is ThemeMode {
  return value === "system" || value === "light" || value === "dark";
}

function ThemeIcon({ themeMode }: { themeMode: ThemeMode }) {
  if (themeMode === "system") {
    return <Monitor size={16} aria-hidden="true" />;
  }

  if (themeMode === "light") {
    return <Sun size={16} aria-hidden="true" />;
  }

  return <Moon size={16} aria-hidden="true" />;
}

function MetaItem({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="meta-item">
      <span>{label}</span>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer">
          {value}
        </a>
      ) : (
        <strong>{value}</strong>
      )}
    </div>
  );
}

function CompactSection({
  title,
  items,
}: {
  title: string;
  items: Array<{ period: string; title: string; detail: string }>;
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="section" aria-labelledby={`${title}-title`}>
      <h2 className="section-title" id={`${title}-title`}>
        {title}
      </h2>
      <div className="compact-list">
        {items.map((item) => (
          <article
            className="compact-item"
            key={`${item.period}-${item.title}`}
          >
            <p className="date-range">{item.period}</p>
            <div className="item-body">
              <strong>{item.title}</strong>
              <p>{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
