"use client";

import { useEffect, useState } from "react";

import { Button } from "@ivanlewin/ui/button";
import { Check, ChevronDown, Copy, Download, Eye } from "@ivanlewin/ui/icons";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuLinkItem,
  MenuTrigger,
} from "@ivanlewin/ui/menu";

import type { Resume } from "./resume-data";

export type ResumeFormat = {
  label: string;
  href: string;
  fileName: string;
  /** The file's text, for formats that can go to the clipboard. The PDF has none. */
  text?: string;
};

// One square icon action in a row. Each has a full label ("View PDF"), as arrow keys move through
// them one by one.
const ACTION = "size-8 justify-center px-0 text-muted-foreground data-highlighted:text-foreground";
const COPIED_FOR_MS = 2000;

/**
 * The resume's files: one row per format, with its actions at the end: view it in a new tab,
 * download it, and copy it (text formats only). Copy keeps the menu open to show that it worked.
 */
export function DownloadMenu({ nav, formats }: { nav: Resume["nav"]; formats: ResumeFormat[] }) {
  const { actions } = nav;
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (copied === null) return;
    const timer = setTimeout(() => setCopied(null), COPIED_FOR_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy(format: ResumeFormat) {
    if (format.text === undefined) return;
    try {
      await navigator.clipboard.writeText(format.text);
      setCopied(format.href);
    } catch {
      // The browser can refuse the clipboard; the view and download actions still work.
    }
  }

  return (
    <Menu>
      <MenuTrigger
        render={
          <Button>
            <Download />
            {nav.export}
            <ChevronDown />
          </Button>
        }
      />
      <MenuContent className="min-w-64">
        {formats.map((format) => {
          const isCopied = copied === format.href;
          return (
            <MenuGroup key={format.href} className="flex items-center gap-0.5">
              <MenuGroupLabel className="flex-1">{format.label}</MenuGroupLabel>
              <MenuLinkItem
                href={format.href}
                target="_blank"
                rel="noopener"
                closeOnClick
                aria-label={`${actions.view} ${format.label}`}
                title={actions.view}
                className={ACTION}
              >
                <Eye />
              </MenuLinkItem>
              <MenuLinkItem
                href={`${format.href}/download`}
                download={format.fileName}
                closeOnClick
                aria-label={`${actions.download} ${format.label}`}
                title={actions.download}
                className={ACTION}
              >
                <Download />
              </MenuLinkItem>
              {format.text === undefined ? (
                // Keeps the columns lined up.
                <span aria-hidden className="size-8" />
              ) : (
                <MenuItem
                  closeOnClick={false}
                  onClick={() => void copy(format)}
                  aria-label={`${isCopied ? actions.copied : actions.copy} ${format.label}`}
                  title={isCopied ? actions.copied : actions.copy}
                  className={ACTION}
                >
                  {isCopied ? <Check className="text-foreground" /> : <Copy />}
                </MenuItem>
              )}
            </MenuGroup>
          );
        })}
      </MenuContent>
    </Menu>
  );
}
