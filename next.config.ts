import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  devIndicators: false,
  images: {
    formats: ["image/webp"],
    qualities: [75, 86],
    deviceSizes: [360, 480, 640, 768, 960, 1200, 1440, 1920, 2560],
  },
};

export default config;
