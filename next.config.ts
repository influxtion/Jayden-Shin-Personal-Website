import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: { formats: ["image/webp"] },
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: false },
      { source: "/experience", destination: "/#work", permanent: false },
      { source: "/leadership", destination: "/#leadership", permanent: false },
      { source: "/other", destination: "/#about", permanent: false },
    ];
  },
};

export default nextConfig;
