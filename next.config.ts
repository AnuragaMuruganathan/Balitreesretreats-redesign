import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export to out/ — host on any static server, as before.
  output: "export",
  // /about/ -> out/about/index.html, so plain hosts serve clean URLs.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
