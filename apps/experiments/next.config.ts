import type { NextConfig } from "next";

const config: NextConfig = {
  // Served at ivanlewin.com/experiments through a rewrite in apps/web. With the base path, pages
  // and their /_next assets all live under /experiments, so the rewrite covers both.
  basePath: "/experiments",
  reactCompiler: true,
  poweredByHeader: false,
  transpilePackages: ["@ivanlewin/ui"],
  redirects: () => [
    { source: "/", destination: "/experiments", basePath: false, permanent: false },
  ],
};

export default config;
