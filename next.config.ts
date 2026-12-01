import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-headers";

const nextConfig: NextConfig = {
  // Signal is a fully static blog: every page is prerendered from Markdown at
  // build time, so we use the classic static model (generateStaticParams +
  // dynamicParams = false) instead of Cache Components.
  cacheComponents: false,
  experimental: {
    // Branded 404 for URLs that match no route (outside the [lang] layout).
    globalNotFound: true,
  },
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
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
