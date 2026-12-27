"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";

import { useLocale } from "./client";
import { localizedPath } from "./config";

/** A link to a page of this site: `href` has no locale prefix; the link adds the page's own. */
export function LocaleLink({
  href,
  ...props
}: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  const locale = useLocale();
  return <NextLink href={localizedPath(href, locale)} {...props} />;
}
