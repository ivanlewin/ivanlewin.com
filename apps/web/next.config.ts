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
    {
      source: "/curriculum",
      destination: "https://ivanlewin.com/resume/es",
      statusCode: 307,
    },
    {
      source: "/curriculum/:path+",
      destination: "https://ivanlewin.com/resume/es/:path+",
      statusCode: 307,
    },
  ],
  // Other projects served under this domain. The proxy (src/proxy.ts) skips these paths.
  rewrites: () => [
    { source: "/experiments", destination: "https://experiments.ivanlewin.com/experiments" },
    {
      source: "/experiments/:path+",
      destination: "https://experiments.ivanlewin.com/experiments/:path+",
    },
    { source: "/resume", destination: "https://resume.ivanlewin.com/resume" },
    { source: "/resume/:path+", destination: "https://resume.ivanlewin.com/resume/:path+" },
  ],
};

export default config;
