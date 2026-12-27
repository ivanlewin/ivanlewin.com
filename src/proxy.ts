import { NextResponse, type NextRequest } from "next/server";

import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  isLocale,
  localizedPath,
  negotiateLocale,
} from "@/i18n/config";

// Locale routing. English has no prefix: the proxy rewrites `/tools` to the `[locale]` route
// `/en/tools`, and redirects a typed `/en/tools` to `/tools`. On `/` only, a visitor's saved choice
// (cookie) or browser language can send them to `/es`, as Next's old built-in i18n did.

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (first === DEFAULT_LOCALE) {
    const rest = pathname.slice(DEFAULT_LOCALE.length + 1) || "/";
    return NextResponse.redirect(new URL(`${rest}${search}`, request.url));
  }
  if (isLocale(first)) return NextResponse.next();

  if (pathname === "/") {
    const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
    const preferred = isLocale(cookie)
      ? cookie
      : negotiateLocale(request.headers.get("accept-language"));
    if (preferred && preferred !== DEFAULT_LOCALE) {
      return NextResponse.redirect(
        new URL(`${localizedPath("/", preferred)}${search}`, request.url),
      );
    }
  }

  return NextResponse.rewrite(new URL(`/${DEFAULT_LOCALE}${pathname}${search}`, request.url));
}

export const config = {
  // Not API routes, Next's own files, files with an extension, or the paths that next.config.ts
  // rewrites or redirects to other sites.
  matcher: ["/((?!api|_next|experiments|resume|curriculum|.*\\..*).*)"],
};
