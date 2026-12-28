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
  // The resume PDF reads its font from disk, so the font ships with that route's function.
  outputFileTracingIncludes: { "/[locale]/resume/pdf/[[...action]]": ["./assets/resume/**"] },
  redirects: () => [
    // The recipes and the bus map had their own subdomains before they joined this site.
    ...moved("recetas.ivanlewin.com", [
      ["/r/:id", "/recetas/:id"],
      ["/:path*", "/recetas"],
    ]),
    ...moved("colectivos.ivanlewin.com", [
      ["/acerca", "/colectivos/acerca"],
      ["/data/:file", "/colectivos/data/:file"],
      ["/:path*", "/colectivos"],
    ]),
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
    // The METAR page was its own project, at metar.ivanlewin.com.
    ...moved("metar.ivanlewin.com", [
      ["/", "/tools/metar"],
      ["/:path+", "/tools/metar"],
    ]),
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
