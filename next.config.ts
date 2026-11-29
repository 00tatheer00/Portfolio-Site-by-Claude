import type { NextConfig } from "next";

/**
 * Static export for Hostinger (or any plain web host).
 * `npm run build` writes the complete site to ./out. Upload the CONTENTS of ./out to public_html.
 * Headers, caching, HTTPS and www→apex redirects live in public/.htaccess (copied into ./out).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true }, // pre-optimised files in /public (tatheer.webp)
  experimental: { optimizePackageImports: ["framer-motion", "gsap"] },
};

export default nextConfig;
