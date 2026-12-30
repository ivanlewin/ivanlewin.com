"use client";

import { usePathname } from "next/navigation";
import { createContext, use, type ReactNode } from "react";

import { pathInTool, type Tool } from "@/tools";

import { stripLocale, type Locale } from "./config";
import type { Messages } from "./messages/en";

const I18nContext = createContext<{ locale: Locale; messages: Messages } | null>(null);

/** Gives the client components below it the page's locale and messages. */
export function I18nProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: Messages;
  children: ReactNode;
}) {
  return <I18nContext value={{ locale, messages }}>{children}</I18nContext>;
}

function useI18n() {
  const value = use(I18nContext);
  if (!value) throw new Error("useMessages and useLocale need an I18nProvider above them.");
  return value;
}

export function useMessages(): Messages {
  return useI18n().messages;
}

export function useLocale(): Locale {
  return useI18n().locale;
}

const ToolContext = createContext<Tool | null>(null);

/**
 * Marks the pages below it as `tool`'s, served on its subdomain. Links to the site's pages then go
 * to ivanlewin.com, and the language link stays on the subdomain.
 */
export function ToolHost({ tool, children }: { tool: Tool; children: ReactNode }) {
  return <ToolContext value={tool}>{children}</ToolContext>;
}

/** The tool whose subdomain serves this page, or null on ivanlewin.com. */
export function useTool(): Tool | null {
  return use(ToolContext);
}

/**
 * The page's path without its locale, as its links write it: `/resume`, or `/about` on a tool's
 * subdomain. There, the server knows the page by its route (`/tools/colectivos/about`) and the
 * browser by its URL (`/about`): both give the same path.
 */
export function usePagePath(): string {
  const tool = useTool();
  const path = stripLocale(usePathname());
  return (tool && pathInTool(tool, path)) || path;
}
