import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // basePath must match the GitHub repository name for GitHub Pages deployment.
  // Change this value when deploying to a different repository or organization.
  basePath: "/influencertechdata",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
