"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";

import { siteUrl } from "@/tools";

import { useLocale, useTool } from "./client";
import { localizedPath } from "./config";

type LinkProps = Omit<ComponentProps<typeof NextLink>, "href"> & { href: string };

/**
 * A link to a page of the site: `href` has no locale prefix; the link adds the page's own. On a
 * tool's subdomain, the link goes to ivanlewin.com.
 */
export function LocaleLink({ href, ...props }: LinkProps) {
  const locale = useLocale();
  const tool = useTool();
  const path = localizedPath(href, locale);
  return <NextLink href={tool ? siteUrl(path) : path} {...props} />;
}

/** A link to another page of this tool, on its subdomain: `/about`, without a locale prefix. */
export function ToolLink({ href, ...props }: LinkProps) {
  const locale = useLocale();
  return <NextLink href={localizedPath(href, locale)} {...props} />;
}
