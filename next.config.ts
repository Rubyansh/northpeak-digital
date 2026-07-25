import type { NextConfig } from "next";
import path from "path";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  distDir: "dist",
  basePath: isProd ? "/northpeak-digital" : "",
  assetPrefix: isProd ? "/northpeak-digital" : "",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  outputFileTracingRoot: path.resolve(__dirname),
};

export default nextConfig;
