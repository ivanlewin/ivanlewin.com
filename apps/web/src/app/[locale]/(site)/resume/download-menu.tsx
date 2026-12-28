import { Button } from "@ivanlewin/ui/button";
import { ChevronDown, Download } from "@ivanlewin/ui/icons";
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from "@ivanlewin/ui/menu";

import type { Resume } from "./resume-data";

export type ResumeFormat = { label: string; href: string; fileName: string };

/** A "Download" button that opens the resume's formats. Each one saves its file. */
export function DownloadMenu({ nav, formats }: { nav: Resume["nav"]; formats: ResumeFormat[] }) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <Button>
            <Download />
            {nav.download}
            <ChevronDown />
          </Button>
        }
      />
      <MenuContent>
        {formats.map((format) => (
          <MenuLinkItem
            key={format.href}
            href={`${format.href}/download`}
            download={format.fileName}
            closeOnClick
          >
            {format.label}
          </MenuLinkItem>
        ))}
      </MenuContent>
    </Menu>
  );
}
