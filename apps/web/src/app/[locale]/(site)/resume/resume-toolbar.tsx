import { localizedPath, type Locale } from "@/i18n/config";

import { DownloadMenu } from "./download-menu";
import { resumeFileName, type Resume } from "./resume-data";

// The row above the resume: the files. Printed, it is hidden.
export function ResumeToolbar({ locale, resume }: { locale: Locale; resume: Resume }) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-4 print:hidden">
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
            },
            {
              label: resume.nav.formats.text,
              href: localizedPath("/resume/text", locale),
              fileName: resumeFileName(resume, "txt"),
            },
          ]}
        />
      </div>
    </div>
  );
}
