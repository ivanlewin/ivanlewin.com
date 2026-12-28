import { localizedPath, type Locale } from "@/i18n/config";
import { Button } from "@ivanlewin/ui/button";
import { ChevronDown, Download } from "@ivanlewin/ui/icons";
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from "@ivanlewin/ui/menu";

import { RESUME_FILES, resumeFileName, type Resume, type ResumeFile } from "./resume-data";

/**
 * The row above the resume: a "Download" button that opens the resume's formats. Each one saves
 * its file. Printed, the row is hidden.
 */
export function ResumeToolbar({ locale, resume }: { locale: Locale; resume: Resume }) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-4 print:hidden">
      <Menu>
        <MenuTrigger
          render={
            <Button>
              <Download />
              {resume.nav.download}
              <ChevronDown />
            </Button>
          }
        />
        <MenuContent>
          {(Object.keys(RESUME_FILES) as ResumeFile[]).map((file) => (
            <MenuLinkItem
              key={file}
              href={`${localizedPath(`/resume/${file}`, locale)}/download`}
              download={resumeFileName(resume, file)}
              closeOnClick
            >
              {resume.nav.formats[file]}
            </MenuLinkItem>
          ))}
        </MenuContent>
      </Menu>
    </div>
  );
}
