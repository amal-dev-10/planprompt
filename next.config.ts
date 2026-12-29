import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Research PDFs are read from disk by the download route, so ship them with it.
  outputFileTracingIncludes: {
    "/research/*/download": ["./content/research/**/*"],
  },
  // The live site's research lived at /insights; keep those links working.
  async redirects() {
    return [
      { source: "/insights", destination: "/research", permanent: true },
      { source: "/insights/:slug", destination: "/research/:slug", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
