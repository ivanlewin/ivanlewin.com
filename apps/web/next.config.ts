import type { NextConfig } from "next";

const config: NextConfig = {
  reactCompiler: true,
  // The design system ships TypeScript source, so Next compiles it with the app.
  transpilePackages: ["@ivanlewin/ui"],
  poweredByHeader: false,
  redirects: () => [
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
