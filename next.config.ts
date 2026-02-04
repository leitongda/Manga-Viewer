import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
    remotePatterns: [],
  },
  // 支持静态导出
  output: 'standalone',
};

export default nextConfig;
