import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  turbopack: {
    // Must be absolute path to project root (where package.json and node_modules are)
    root: path.resolve(process.cwd()),
  },
};

export default nextConfig;