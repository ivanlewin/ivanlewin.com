import { NextResponse, type NextRequest } from "next/server";

import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  isLocale,
  localizedPath,
  negotiateLocale,
  stripLocale,
  type Locale,
} from "@/i18n/config";
import { TOOL_PATHS, isTool, pathInTool, toolOfHost, toolUrl, type Tool } from "@/tools";

// Locale routing. English has no prefix: the proxy rewrites `/tools` to the `[locale]` route
// `/en/tools`, and redirects a typed `/en/tools` to `/tools`. On `/` only, a visitor's saved choice
// (cookie) or browser language can send them to `/es`, as Next's old built-in i18n did.
//
// Tool routing. Each tool has its own subdomain: the proxy rewrites `otp.ivanlewin.com/es` to the
// route `/es/tools/otp`. On ivanlewin.com, a tool's path (`/tools/otp`, and the old `/colectivos`)
// redirects to its subdomain.

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split("/")[1];
  const locale = isLocale(first) ? first : DEFAULT_LOCALE;
  const path = stripLocale(pathname);
  const tool = toolOfHost(request.headers.get("host"));

  if (first === DEFAULT_LOCALE) {
    const rest = pathname.slice(DEFAULT_LOCALE.length + 1) || "/";
    return NextResponse.redirect(new URL(`${rest}${search}`, request.url));
  }

  if (tool) {
    // The about page of the map had a Spanish name.
    const known = tool === "colectivos" && path === "/acerca" ? "/about" : path;
    if (known !== path || !TOOL_PATHS[tool].includes(path)) {
      const to = TOOL_PATHS[tool].includes(known) ? known : "/";
      return NextResponse.redirect(new URL(`${localizedPath(to, locale)}${search}`, request.url));
    }
    const preferred = path === "/" && !isLocale(first) ? preferredLocale(request) : null;
    if (preferred) {
      return NextResponse.redirect(
        new URL(`${localizedPath("/", preferred)}${search}`, request.url),
      );
    }
    const route = path === "/" ? `/tools/${tool}` : `/tools/${tool}${path}`;
    return NextResponse.rewrite(new URL(`/${locale}${route}${search}`, request.url));
  }

  const moved = toolOfSitePath(path);
  if (moved) {
    return NextResponse.redirect(
      `${toolUrl(moved.tool, localizedPath(moved.path, locale))}${search}`,
      308,
    );
  }

  if (isLocale(first)) return NextResponse.next();

  const preferred = pathname === "/" ? preferredLocale(request) : null;
  if (preferred) {
    return NextResponse.redirect(new URL(`${localizedPath("/", preferred)}${search}`, request.url));
  }

  return NextResponse.rewrite(new URL(`/${DEFAULT_LOCALE}${pathname}${search}`, request.url));
}

/** The visitor's saved or browser language, when it is not the default one. */
function preferredLocale(request: NextRequest): Locale | null {
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const preferred = isLocale(cookie)
    ? cookie
    : negotiateLocale(request.headers.get("accept-language"));
  return preferred && preferred !== DEFAULT_LOCALE ? preferred : null;
}

/** The tool page of a path on ivanlewin.com (without its locale): `/tools/otp` or `/colectivos`. */
function toolOfSitePath(path: string): { tool: Tool; path: string } | null {
  // The map was at /colectivos, and its about page at /colectivos/acerca.
  if (path === "/colectivos") return { tool: "colectivos", path: "/" };
  if (path === "/colectivos/acerca") return { tool: "colectivos", path: "/about" };
  const name = path.split("/")[2];
  if (!path.startsWith("/tools/") || !isTool(name)) return null;
  return { tool: name, path: pathInTool(name, path) ?? "/" };
}

export const config = {
  // Not API routes, Next's own files, or files with an extension.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
