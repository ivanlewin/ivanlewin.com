import type { Locale } from "@/i18n/config";

import type { Resume } from "./resume-data";

// The resume as plain text: headings in capitals, a blank line between blocks, and no markup, so it
// pastes clean into a plain form field.
export function renderResumeText(resume: Resume, locale: Locale): string {
  const heading = (title: string) => title.toLocaleUpperCase(locale);
  const { person, sectionLabels: labels, contactLabels: contact } = resume;

  const blocks = [
    [heading(person.name), person.role, "", resume.summary].join("\n"),
    [
      heading(labels.contact),
      `${contact.location}: ${person.location}`,
      `${contact.github}: https://${person.github}`,
      `${contact.linkedin}: https://${person.linkedin}`,
    ].join("\n"),
    [heading(labels.stack), resume.skills.join(", ")].join("\n"),
    [
      heading(labels.languages),
      ...resume.languages.map((language) => `${language.name}: ${language.level}`),
    ].join("\n"),
    [
      heading(labels.experience),
      ...resume.experience.map((job) =>
        [
          "",
          `${job.role}, ${job.company}`,
          job.period,
          ...job.bullets.map((bullet) => `- ${bullet}`),
        ].join("\n"),
      ),
    ].join("\n"),
    [
      heading(labels.projects),
      ...resume.projects.map((project) =>
        ["", project.name, project.description, project.tags.join(", ")].join("\n"),
      ),
    ].join("\n"),
    ...[[labels.education, resume.education] as const, [labels.courses, resume.courses] as const]
      .filter(([, items]) => items.length > 0)
      .map(([title, items]) =>
        [
          heading(title),
          ...items.map((item) => `${item.title} (${item.period}): ${item.detail}`),
        ].join("\n"),
      ),
  ];

  return `${blocks.join("\n\n")}\n`;
}
