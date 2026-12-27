"use client";

import { Button } from "@ivanlewin/ui/button";
import { ChevronDown, Download } from "@ivanlewin/ui/icons";
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from "@ivanlewin/ui/menu";

export type ResumeFormat = { href: string; label: string; fileName: string };

/** The resume's files: the PDF first, then Markdown and plain text. Each link downloads its file. */
export function DownloadMenu({ label, formats }: { label: string; formats: ResumeFormat[] }) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <Button className="ms-1">
            <Download />
            {label}
            <ChevronDown />
          </Button>
        }
      />
      <MenuContent>
        {formats.map((format) => (
          <MenuLinkItem
            key={format.href}
            href={format.href}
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
