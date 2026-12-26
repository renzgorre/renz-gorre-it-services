import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is one fixed page, so it is built as plain files (in out/) for Cloudflare to serve
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
