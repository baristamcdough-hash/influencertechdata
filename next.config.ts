import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/influencertechdata",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
