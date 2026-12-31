import type { NextConfig } from "next";

const config: NextConfig = {
  reactCompiler: true,
  // The design system ships TypeScript source, so Next compiles it with the app.
  transpilePackages: ["@ivanlewin/ui"],
  poweredByHeader: false,
  // The resume PDF reads its font from disk, so the font ships with that route's function.
  outputFileTracingIncludes: { "/[locale]/about/pdf/[[...action]]": ["./assets/resume/**"] },
  // Security headers on every response, redirects included. The CSP does not restrict scripts:
  // it blocks plugins, <base> changes, framing and form posts to other sites.
  headers: () => [
    {
      source: "/:path*",
      headers: [
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        {
          key: "Content-Security-Policy",
          value:
            "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests",
        },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-XSS-Protection", value: "0" },
      ],
    },
  ],
  redirects: () => [
    // The short domain and the www names go to the same path on ivanlewin.com. The app sends
    // these redirects, not Vercel's domain settings, so they carry the headers above.
    ...["ivanlew.in", "www.ivanlew.in", "www.ivanlewin.com"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://ivanlewin.com/:path*",
      permanent: true,
    })),
    // The about page was at /resume, and before that at /resume/en and /resume/es. The
    // locale paths come first, so the general /resume/:path+ does not catch them.
    { source: "/resume/en", destination: "/about", permanent: true },
    { source: "/resume/en/:path+", destination: "/about/:path+", permanent: true },
    { source: "/resume/es", destination: "/es/about", permanent: true },
    { source: "/resume/es/:path+", destination: "/es/about/:path+", permanent: true },
    { source: "/resume", destination: "/about", permanent: true },
    { source: "/resume/:path+", destination: "/about/:path+", permanent: true },
    { source: "/es/resume", destination: "/es/about", permanent: true },
    { source: "/es/resume/:path+", destination: "/es/about/:path+", permanent: true },
    // The recipes were at the Spanish path /recetas.
    { source: "/recetas", destination: "/recipes", permanent: true },
    { source: "/recetas/:path+", destination: "/recipes/:path+", permanent: true },
    { source: "/es/recetas", destination: "/es/recipes", permanent: true },
    { source: "/es/recetas/:path+", destination: "/es/recipes/:path+", permanent: true },
    // The map was at /colectivos, with its about page at /colectivos/acerca.
    { source: "/colectivos", destination: "/tools/colectivos", permanent: true },
    { source: "/es/colectivos", destination: "/es/tools/colectivos", permanent: true },
    { source: "/colectivos/acerca", destination: "/tools/colectivos/about", permanent: true },
    { source: "/es/colectivos/acerca", destination: "/es/tools/colectivos/about", permanent: true },
    // The experiments were the /experiments pages of this site. They are tools now.
    { source: "/experiments", destination: "/tools", permanent: true },
    { source: "/experiments/:path+", destination: "/tools/:path+", permanent: true },
    { source: "/es/experiments", destination: "/es/tools", permanent: true },
    { source: "/es/experiments/:path+", destination: "/es/tools/:path+", permanent: true },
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
