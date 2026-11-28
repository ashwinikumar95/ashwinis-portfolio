import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Default next/image optimizer needs a server; static hosts cannot use it.
    unoptimized: true,
  },
  // cacheComponents / partialPrefetching enable PPR, which Next.js rejects
  // during `output: "export"` ("PPR cannot be enabled in export mode").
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
