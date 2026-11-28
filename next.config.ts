import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    // Serve real photos as AVIF (smallest) or WebP, falling back automatically.
    formats: ["image/avif", "image/webp"],
    // Widths generated for responsive images (phones first).
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600],
  },
  partialPrefetching: true,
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
