import { localizedPath, type Locale } from "@/i18n/config";
import { LocaleLink } from "@/i18n/link";
import { Breadcrumbs } from "@ivanlewin/ui/breadcrumbs";

import { DownloadMenu } from "./download-menu";
import { PrintButton } from "./print-button";
import { resumeFileName, type Resume } from "./resume-data";

// The row above the resume: the way back home, print, and the files. Printed, it is hidden.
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
        <PrintButton label={resume.nav.print} />
        <DownloadMenu
          label={resume.nav.download}
          formats={[
            {
              href: localizedPath("/resume/pdf", locale),
              label: resume.nav.formats.pdf,
              fileName: resumeFileName(resume, "pdf"),
            },
            {
              href: localizedPath("/resume/markdown", locale),
              label: resume.nav.formats.markdown,
              fileName: resumeFileName(resume, "md"),
            },
            {
              href: localizedPath("/resume/text", locale),
              label: resume.nav.formats.text,
              fileName: resumeFileName(resume, "txt"),
            },
          ]}
        />
      </div>
    </div>
  );
}
