import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'webshop.montbell.jp',
      },
    ],
  },
};

export default nextConfig;
