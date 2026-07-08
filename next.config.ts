import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a fully static site into ./out — Cloudflare Pages serves it directly,
  // no server runtime or adapter needed.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
