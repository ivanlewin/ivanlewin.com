import { localizedPath, type Locale } from "@/i18n/config";
import { LocaleLink } from "@/i18n/link";
import { Breadcrumbs } from "@ivanlewin/ui/breadcrumbs";

import { DownloadMenu } from "./download-menu";
import { resumeFileName, type Resume } from "./resume-data";
import { renderResumeMarkdown } from "./resume-markdown";
import { renderResumeText } from "./resume-text";

// The row above the resume: the way back home and the files. Printed, it is hidden.
export function ResumeToolbar({
  locale,
  home,
  resume,
}: {
  locale: Locale;
  home: string;
  resume: Resume;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
      <Breadcrumbs
        items={[{ href: "/", label: home }]}
        current={resume.title}
        renderLink={({ href, label, className }) => (
          <LocaleLink href={href} className={className}>
            {label}
          </LocaleLink>
        )}
      />
      <div className="flex items-center gap-1">
        <DownloadMenu
          nav={resume.nav}
          formats={[
            {
              label: resume.nav.formats.pdf,
              href: localizedPath("/resume/pdf", locale),
              fileName: resumeFileName(resume, "pdf"),
            },
            {
              label: resume.nav.formats.markdown,
              href: localizedPath("/resume/markdown", locale),
              fileName: resumeFileName(resume, "md"),
              text: renderResumeMarkdown(resume),
            },
            {
              label: resume.nav.formats.text,
              href: localizedPath("/resume/text", locale),
              fileName: resumeFileName(resume, "txt"),
              text: renderResumeText(resume, locale),
            },
          ]}
        />
      </div>
    </div>
  );
}
