import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: false,
    remotePatterns: [],
  },
  // Prevent Turbopack from inferring a parent directory as the workspace root
  // when multiple lockfiles exist higher in the filesystem.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
