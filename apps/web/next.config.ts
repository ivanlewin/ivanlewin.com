import type { NextConfig } from "next";

import { TOOLS } from "./src/tools";

/** Sends every path of an old subdomain to its page on this site. A map's `#` position carries over. */
function moved(host: string, paths: [source: string, destination: string][], permanent = true) {
  return paths.map(([source, destination]) => ({
    source,
    has: [{ type: "host" as const, value: host }],
    destination: `https://ivanlewin.com${destination}`,
    permanent,
  }));
}

/**
 * A tool's short address (otp.ivanlewin.com) goes to its page, in the same language:
 * otp.ivanlewin.com/es → ivanlewin.com/es/tools/otp. Not permanent, so the address can change role.
 */
function toolAlias(tool: string, extra: [source: string, destination: string][] = []) {
  const page = `/tools/${tool}`;
  return moved(
    `${tool}.ivanlewin.com`,
    [
      ...extra,
      ["/es", `/es${page}`],
      ["/es/:path+", `/es${page}/:path+`],
      ["/en", page],
      ["/en/:path+", `${page}/:path+`],
      ["/", page],
      ["/:path+", `${page}/:path+`],
    ],
    false,
  );
}

const config: NextConfig = {
  reactCompiler: true,
  // The design system ships TypeScript source, so Next compiles it with the app.
  transpilePackages: ["@ivanlewin/ui"],
  poweredByHeader: false,
  // The resume PDF reads its font from disk, so the font ships with that route's function.
  outputFileTracingIncludes: { "/[locale]/resume/pdf/[[...action]]": ["./assets/resume/**"] },
  redirects: () => [
    // The recipes had their own subdomain, then the Spanish path /recetas.
    ...moved("recetas.ivanlewin.com", [
      ["/r/:id", "/recipes/:id"],
      ["/:path*", "/recipes"],
    ]),
    { source: "/recetas", destination: "/recipes", permanent: true },
    { source: "/recetas/:path+", destination: "/recipes/:path+", permanent: true },
    { source: "/es/recetas", destination: "/es/recipes", permanent: true },
    { source: "/es/recetas/:path+", destination: "/es/recipes/:path+", permanent: true },
    // Each tool's subdomain is a short address for its page. The map's subdomain had its data
    // and its about page (in Spanish) before the map joined this site.
    ...TOOLS.filter((tool) => tool !== "colectivos").flatMap((tool) => toolAlias(tool)),
    ...toolAlias("colectivos", [
      ["/data/:file", "/colectivos/data/:file"],
      ["/acerca", "/es/tools/colectivos/about"],
    ]),
    // The map was at /colectivos, with its about page at /colectivos/acerca.
    { source: "/colectivos", destination: "/tools/colectivos", permanent: true },
    { source: "/es/colectivos", destination: "/es/tools/colectivos", permanent: true },
    { source: "/colectivos/acerca", destination: "/tools/colectivos/about", permanent: true },
    { source: "/es/colectivos/acerca", destination: "/es/tools/colectivos/about", permanent: true },
    // The resume was its own project, served at /resume/en and /resume/es.
    ...moved("resume.ivanlewin.com", [
      ["/", "/resume"],
      ["/resume/:path*", "/resume/:path*"],
      ["/:path*", "/resume"],
    ]),
    { source: "/resume/en", destination: "/resume", permanent: true },
    { source: "/resume/en/:path+", destination: "/resume/:path+", permanent: true },
    { source: "/resume/es", destination: "/es/resume", permanent: true },
    { source: "/resume/es/:path+", destination: "/es/resume/:path+", permanent: true },
    // The experiments were their own project, at experiments.ivanlewin.com, then the /experiments
    // pages of this site. They are tools now.
    ...moved("experiments.ivanlewin.com", [
      ["/", "/tools"],
      ["/experiments", "/tools"],
      ["/experiments/:path+", "/tools/:path+"],
      ["/:path+", "/tools/:path+"],
    ]),
    { source: "/experiments", destination: "/tools", permanent: true },
    { source: "/experiments/:path+", destination: "/tools/:path+", permanent: true },
    { source: "/es/experiments", destination: "/es/tools", permanent: true },
    { source: "/es/experiments/:path+", destination: "/es/tools/:path+", permanent: true },
    // The Oscars ballot was its own project, at oscars.ivanlewin.com. Share links keep their query.
    ...moved("oscars.ivanlewin.com", [
      ["/", "/oscars"],
      ["/compare", "/oscars/compare"],
      ["/:path+", "/oscars"],
    ]),
    // The reading list was its own project, at readinglist.ivanlewin.com.
    ...moved("readinglist.ivanlewin.com", [
      ["/", "/readinglist"],
      ["/:path+", "/readinglist"],
    ]),
    // METAR was a page of its own before it became a tool.
    { source: "/metar", destination: "/tools/metar", permanent: true },
    { source: "/es/metar", destination: "/es/tools/metar", permanent: true },
    // The OTP tool made only QR codes at first, under this name.
    { source: "/tools/google-auth-qr-gen", destination: "/tools/otp", permanent: true },
    { source: "/es/tools/google-auth-qr-gen", destination: "/es/tools/otp", permanent: true },
    // The Spanish word, an address I hand out.
    { source: "/curriculum", destination: "/es/resume", permanent: false },
    { source: "/curriculum/:path+", destination: "/es/resume/:path+", permanent: false },
  ],
};

export default config;
