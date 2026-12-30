import type { NextConfig } from "next";

/** Sends every path of an old subdomain to its page on this site. A map's `#` position carries over. */
function moved(host: string, paths: [source: string, destination: string][]) {
  return paths.map(([source, destination]) => ({
    source,
    has: [{ type: "host" as const, value: host }],
    destination: `https://ivanlewin.com${destination}`,
    permanent: true,
  }));
}

const config: NextConfig = {
  reactCompiler: true,
  // The design system ships TypeScript source, so Next compiles it with the app.
  transpilePackages: ["@ivanlewin/ui"],
  poweredByHeader: false,
  // Every host (ivanlewin.com and the tools' subdomains) loads the scripts, styles and fonts from
  // ivanlewin.com, so the browser caches them once for all. A browser caches a file by its full
  // URL, host included: without this, the first visit to each subdomain loads them all again.
  // Only in production: a preview deployment has its own files.
  assetPrefix: process.env.VERCEL_ENV === "production" ? "https://ivanlewin.com" : undefined,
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
    // The map's data was at colectivos.ivanlewin.com/data before the map joined this site. The
    // tools' own paths, and their old paths on ivanlewin.com, are in the proxy (src/proxy.ts).
    {
      source: "/data/:file",
      has: [{ type: "host", value: "colectivos.ivanlewin.com" }],
      destination: "/colectivos/data/:file",
      permanent: true,
    },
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
    // pages of this site. They are tools now, and the proxy sends /tools/<tool> to its subdomain.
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
    // METAR was a page of its own before it became a tool. The proxy sends /tools/metar on.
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
