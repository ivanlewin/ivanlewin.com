import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { isLocale, localizedPath } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { textLinkClass } from "@ivanlewin/ui/text-link";

import { getResume, type Resume } from "./resume-data";
import { ResumeToolbar } from "./resume-toolbar";

// The resume as a page of the site. The same data makes the PDF (pdf/route.tsx), the Markdown
// (markdown/route.ts) and the plain text (text/route.ts). Printed, the page drops the site's chrome and fits the paper.

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/resume">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const resume = getResume(locale);
  return {
    title: resume.title,
    description: `${resume.person.role}. ${resume.summary}`,
    // The same resume as files, for readers that are not people.
    alternates: {
      types: {
        "application/pdf": localizedPath("/resume/pdf", locale),
        "text/markdown": localizedPath("/resume/markdown", locale),
        "text/plain": localizedPath("/resume/text", locale),
      },
    },
  };
}

export default async function ResumePage({ params }: PageProps<"/[locale]/resume">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  const resume = getResume(locale);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 pt-6 pb-16 print:max-w-none print:gap-6 print:p-0">
      <ResumeToolbar locale={locale} home={messages.nav.home} resume={resume} />

      <header className="flex flex-col gap-2">
        <p className="text-sm text-muted-foreground">{resume.person.location}</p>
        <h1 className="text-4xl font-semibold text-balance text-ink sm:text-5xl">
          {resume.person.name}
        </h1>
        <p className="text-lg text-ink-muted">{resume.person.role}</p>
        <p className="mt-2 max-w-prose text-pretty text-muted-foreground">{resume.summary}</p>
      </header>

      <div className="grid gap-10 md:grid-cols-[13rem_1fr] md:gap-14 print:grid-cols-[11rem_1fr] print:gap-8">
        <aside className="flex flex-col gap-8">
          <Section title={resume.sectionLabels.contact}>
            <dl className="flex flex-col gap-3 text-sm">
              <Meta label={resume.contactLabels.location}>{resume.person.location}</Meta>
              <Meta label={resume.contactLabels.github}>
                <ExternalLink href={`https://${resume.person.github}`}>
                  {resume.person.github}
                </ExternalLink>
              </Meta>
              <Meta label={resume.contactLabels.linkedin}>
                <ExternalLink href={`https://${resume.person.linkedin}`}>
                  {resume.person.linkedin}
                </ExternalLink>
              </Meta>
            </dl>
          </Section>
          <Section title={resume.sectionLabels.stack}>
            <ul className="flex flex-col gap-1 text-sm">
              {resume.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Section>
          <Section title={resume.sectionLabels.languages}>
            <ul className="flex flex-col gap-3 text-sm">
              {resume.languages.map((language) => (
                <li key={language.name} className="flex flex-col gap-1.5">
                  <span className="flex justify-between gap-2">
                    {language.name}
                    <span className="text-muted-foreground">{language.level}</span>
                  </span>
                  <span aria-hidden className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((step) => (
                      <span
                        key={step}
                        className={`h-1 flex-1 rounded-xs ${step <= language.score ? "bg-foreground" : "bg-muted"}`}
                      />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </Section>
        </aside>

        <div className="flex flex-col gap-10 print:gap-6">
          <Section title={resume.sectionLabels.experience}>
            <ol className="flex flex-col gap-8 print:gap-5">
              {resume.experience.map((job) => (
                <li
                  key={`${job.company}-${job.role}`}
                  className="flex flex-col gap-2 break-inside-avoid"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <h3 className="font-medium">
                      {job.role}, <ExternalLink href={job.companyUrl}>{job.company}</ExternalLink>
                    </h3>
                    <p className="text-sm text-muted-foreground tabular-nums">{job.period}</p>
                  </div>
                  <ul className="flex flex-col gap-1.5 text-sm text-pretty text-muted-foreground">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="ms-4 list-disc ps-1">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Section>
          <Section title={resume.sectionLabels.projects}>
            <ul className="grid gap-4 sm:grid-cols-2">
              {resume.projects.map((project) => (
                <li
                  key={project.name}
                  className="flex flex-col gap-1.5 rounded-xl p-5 surface-tile print:p-0 print:shadow-none"
                >
                  <h3 className="font-medium">{project.name}</h3>
                  <p className="text-sm text-pretty text-muted-foreground">{project.description}</p>
                  <p className="mt-auto pt-2 text-sm text-muted-foreground">
                    {project.tags.join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          </Section>
          <Timeline title={resume.sectionLabels.education} items={resume.education} />
          <Timeline title={resume.sectionLabels.courses} items={resume.courses} />
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </section>
  );
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-muted-foreground">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
      {children}
    </a>
  );
}

function Timeline({ title, items }: { title: string; items: Resume["education"] }) {
  if (items.length === 0) return null;
  return (
    <Section title={title}>
      <ol className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={`${item.period}-${item.title}`} className="flex flex-col gap-0.5 text-sm">
            <span className="font-medium">{item.title}</span>
            <span className="text-muted-foreground">
              {item.period} · {item.detail}
            </span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
