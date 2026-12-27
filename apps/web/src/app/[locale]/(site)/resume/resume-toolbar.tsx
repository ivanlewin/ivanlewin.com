import { localizedPath, type Locale } from "@/i18n/config";
import { LocaleLink } from "@/i18n/link";
import { Breadcrumbs } from "@ivanlewin/ui/breadcrumbs";
import { buttonVariants } from "@ivanlewin/ui/button";
import { Download } from "@ivanlewin/ui/icons";

import { PrintButton } from "./print-button";
import type { Resume } from "./resume-data";

// The row above the resume: the way back home, print, and the PDF. Printed, it is hidden.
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
        <a
          href={localizedPath("/resume/pdf", locale)}
          className={buttonVariants({ className: "ms-1" })}
        >
          <Download />
          {resume.nav.download}
        </a>
      </div>
    </div>
  );
}
