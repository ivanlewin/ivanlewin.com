import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ToolHost } from "@/i18n/client";
import { LOCALES, localizedPath } from "@/i18n/config";
import { toolUrl, type Tool } from "@/tools";

import { SiteHeader } from "./site-header";

/**
 * The frame of a tool's pages, on its subdomain: the site's header, with links to ivanlewin.com.
 * The pages put their own `<main>`: the map fills the window, the others scroll.
 */
export function ToolShell({ tool, children }: { tool: Tool; children: ReactNode }) {
  return (
    <ToolHost tool={tool}>
      <SiteHeader />
      {children}
    </ToolHost>
  );
}

/** A tool's pages are at its subdomain, in each language. */
export function toolMetadata(tool: Tool): Metadata {
  return {
    metadataBase: new URL(toolUrl(tool, "/")),
    alternates: {
      languages: Object.fromEntries(LOCALES.map((l) => [l, localizedPath("/", l)])),
    },
  };
}

/** The `<main>` of a tool's page that scrolls. */
export function ToolMain({ children }: { children: ReactNode }) {
  return <main className="flex flex-1 flex-col">{children}</main>;
}
