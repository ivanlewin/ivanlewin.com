import type { Resume } from "@/lib/resume-data";

export function renderResumeMarkdown(resume: Resume): string {
  const sections = [
    renderHeader(resume),
    renderContact(resume),
    renderSkills(resume),
    renderLanguages(resume),
    renderExperience(resume),
    renderProjects(resume),
    renderCompactSection(resume.sectionLabels.education, resume.education),
    renderCompactSection(resume.sectionLabels.courses, resume.courses),
  ].filter(Boolean);

  return `${sections.join("\n\n")}\n`;
}

function renderHeader(resume: Resume) {
  return [
    `# ${resume.person.name}`,
    "",
    `**${resume.person.role}**`,
    "",
    resume.summary,
  ].join("\n");
}

function renderContact(resume: Resume) {
  return [
    `## ${resume.sectionLabels.contact}`,
    "",
    `- ${resume.contactLabels.location}: ${resume.person.location}`,
    `- ${resume.contactLabels.github}: [${resume.person.github}](https://${resume.person.github})`,
    `- ${resume.contactLabels.linkedin}: [${resume.person.linkedin}](https://${resume.person.linkedin})`,
  ].join("\n");
}

function renderSkills(resume: Resume) {
  return [`## ${resume.sectionLabels.stack}`, "", resume.skills.join(", ")].join(
    "\n",
  );
}

function renderLanguages(resume: Resume) {
  return [
    `## ${resume.sectionLabels.languages}`,
    "",
    ...resume.languages.map(
      (language) =>
        `- ${language.name}: ${language.level} (${language.score}/5)`,
    ),
  ].join("\n");
}

function renderExperience(resume: Resume) {
  return [
    `## ${resume.sectionLabels.experience}`,
    "",
    ...resume.experience.map((job) =>
      [
        `### ${job.role}`,
        "",
        `- Company: ${job.company}`,
        `- Period: ${job.period}`,
        ...job.bullets.map((bullet) => `- ${bullet}`),
      ].join("\n"),
    ),
  ].join("\n\n");
}

function renderProjects(resume: Resume) {
  return [
    `## ${resume.sectionLabels.projects}`,
    "",
    ...resume.projects.map((project) =>
      [
        `### ${project.name}`,
        "",
        project.description,
        "",
        `Tags: ${project.tags.join(", ")}`,
      ].join("\n"),
    ),
  ].join("\n\n");
}

function renderCompactSection(
  title: string,
  items: Array<{ period: string; title: string; detail: string }>,
) {
  if (items.length === 0) {
    return "";
  }

  return [
    `## ${title}`,
    "",
    ...items.map((item) =>
      [
        `### ${item.title}`,
        "",
        `- Period: ${item.period}`,
        `- Detail: ${item.detail}`,
      ].join("\n"),
    ),
  ].join("\n\n");
}
