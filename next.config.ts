import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Use webpack mode (not Turbopack) for next-pwa compatibility
  turbopack: undefined,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {},
};

// Only wrap with PWA in production
const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

module.exports = withPWA(nextConfig);
