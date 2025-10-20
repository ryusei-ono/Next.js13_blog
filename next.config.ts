import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["images.pexels.com", "images.unsplash.com"], // ← ここに許可するドメインを追加
  },
};

export default nextConfig;
