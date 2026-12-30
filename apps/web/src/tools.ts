// The tools. Each one has its own subdomain, such as otp.ivanlewin.com. Their pages are at
// app/[locale]/(tools)/tools/<tool>, and the proxy serves them on the subdomain. The site's other
// pages, such as /tools (the list of tools), stay on ivanlewin.com.

export const TOOLS = ["colectivos", "envios", "metar", "otp", "speedometer"] as const;
export type Tool = (typeof TOOLS)[number];

export function isTool(value: unknown): value is Tool {
  return typeof value === "string" && (TOOLS as readonly string[]).includes(value);
}

/** The paths of each tool on its subdomain, without the locale prefix. Others go to `/`. */
export const TOOL_PATHS: Record<Tool, readonly string[]> = {
  colectivos: ["/", "/about"],
  envios: ["/", "/track"],
  metar: ["/", "/reports"],
  otp: ["/"],
  speedometer: ["/"],
};

// On my machine, the dev server is at localhost:3000, and a tool at otp.localhost:3000: browsers
// send every *.localhost name to this machine.
const DEV = process.env.NODE_ENV === "development";
const PROTOCOL = DEV ? "http:" : "https:";
const SITE_HOST = DEV ? "localhost:3000" : "ivanlewin.com";

/** The URL of a page of the site: `path` has its locale prefix. */
export function siteUrl(path: string): string {
  return `${PROTOCOL}//${SITE_HOST}${path}`;
}

/** The URL of a page of `tool` on its subdomain: `path` has its locale prefix. */
export function toolUrl(tool: Tool, path: string): string {
  return `${PROTOCOL}//${tool}.${SITE_HOST}${path === "/" ? "" : path}`;
}

/** The tool that a Host header names: `otp.ivanlewin.com` and `otp.localhost:3000` are otp. */
export function toolOfHost(host: string | null): Tool | null {
  const [label, ...rest] = (host ?? "").toLowerCase().split(".");
  const parent = rest.join(".");
  const ours =
    parent === "ivanlewin.com" || parent === "localhost" || parent.startsWith("localhost:");
  return ours && isTool(label) ? label : null;
}

/**
 * The path of a tool's page on its subdomain, from its path on the site, both without the
 * locale: `/tools/colectivos/about` → `/about`. Null for a page that is not the tool's.
 */
export function pathInTool(tool: Tool, sitePath: string): string | null {
  const base = `/tools/${tool}`;
  if (sitePath === base) return "/";
  return sitePath.startsWith(`${base}/`) ? sitePath.slice(base.length) : null;
}
