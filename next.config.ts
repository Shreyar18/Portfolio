import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML site to `out/`,
// which any static host (Netlify, Vercel, GitHub Pages) can serve.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
