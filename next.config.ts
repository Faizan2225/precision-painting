import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }],
  },
  // Fence Painting and Railing Painting were merged into one service page.
  async redirects() {
    return ["fence-painting", "railing-painting"].map((slug) => ({
      source: `/services/${slug}`,
      destination: "/services/fence-railing-painting",
      permanent: true,
    }));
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
