import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the whole site becomes plain HTML/CSS/JS in ./out,
  // which runs on free hosting such as Cloudflare Pages or Netlify.
  output: "export",
  turbopack: {
    // Pin the root to this project so Next ignores the parent folder's lockfile.
    root: process.cwd(),
  },
};

export default nextConfig;
