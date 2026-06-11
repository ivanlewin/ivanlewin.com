import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/resume",
  redirects: async () => {
    return [
      {
        source: "/",
        destination: "/resume",
        permanent: false,
        basePath: false,
      },
    ];
  },
};

export default nextConfig;
