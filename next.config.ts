import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/program-details", destination: "/program", permanent: true },
      { source: "/advisory-team", destination: "/about#team", permanent: true },
      { source: "/class", destination: "/impact", permanent: true }
      // Before launch: add any other URLs from the Wix sitemap.xml here.
    ];
  }
};

export default nextConfig;
