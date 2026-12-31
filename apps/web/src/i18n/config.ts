import type { Metadata } from "next";

export const LOCALES = ["en", "es"] as const;
export type Locale = (typeof LOCALES)[number];

/** Served without a prefix: `/tools` is English, `/es/tools` is Spanish. */
export const DEFAULT_LOCALE: Locale = "en";

/** Set when a visitor picks a language, so that `/` keeps their choice. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** The path of `pathname` in `locale`. `pathname` has no locale prefix. */
export function localizedPath(pathname: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return pathname;
  return pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
}

/**
 * A page's canonical URL and its URL in each language, for `alternates` in its metadata. Each page
 * sets its own: a layout's `alternates` would give every page under it the layout's links.
 * `pathname` has no locale prefix.
 */
export function pageAlternates(
  pathname: string,
  locale: Locale,
): NonNullable<Metadata["alternates"]> {
  return {
    canonical: localizedPath(pathname, locale),
    languages: {
      ...Object.fromEntries(LOCALES.map((l) => [l, localizedPath(pathname, l)])),
      "x-default": localizedPath(pathname, DEFAULT_LOCALE),
    },
  };
}

/** Removes the locale prefix: `/es/tools` → `/tools`. */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  if (!isLocale(first)) return pathname;
  return `/${rest.join("/")}`;
}

/**
 * The best supported locale for an `Accept-Language` header, by its q-values. A tag matches on
 * its language (`es-AR` → `es`).
 */
export function negotiateLocale(header: string | null): Locale | null {
  if (!header) return null;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag = "", ...params] = part.trim().split(";");
      const q = params.find((param) => param.trim().startsWith("q="));
      return { language: tag.toLowerCase().split("-")[0], q: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter((entry) => entry.language && entry.q > 0)
    .toSorted((a, b) => b.q - a.q);
  return ranked.map((entry) => entry.language).find((language) => isLocale(language)) ?? null;
}
