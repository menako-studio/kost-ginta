import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for SSG hosting
  output: "export",

  // Optimize images (required for static export)
  images: {
    unoptimized: true,
    qualities: [75, 90],
  },

  // Trailing slash for static host compatibility
  trailingSlash: true,

  // Fix Turbopack workspace root resolution for paths with special characters
  experimental: {},
};

export default nextConfig;
