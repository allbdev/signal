import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Signal is a fully static blog: every page is prerendered from Markdown at
  // build time, so we use the classic static model (generateStaticParams +
  // dynamicParams = false) instead of Cache Components.
  cacheComponents: false,
  experimental: {
    // Branded 404 for URLs that match no route (outside the [lang] layout).
    globalNotFound: true,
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
