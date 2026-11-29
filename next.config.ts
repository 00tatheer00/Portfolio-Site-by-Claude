import type { NextConfig } from "next";

/**
 * Two ways to host:
 *  - Hostinger Node.js app (or any Node host): `npm run build` + `npm start`  (server mode, headers below apply)
 *  - Plain static hosting (public_html / FTP):  `npm run build:static` -> upload the contents of ./out
 *    (headers/redirects then come from public/.htaccess)
 */
const isStatic = process.env.STATIC_EXPORT === "1";

const security = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  ...(isStatic ? { output: "export" as const } : {}),
  trailingSlash: false,
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  images: { unoptimized: true }, // pre-optimised files in /public (tatheer.webp); no image server needed
  experimental: { optimizePackageImports: ["framer-motion", "gsap"] },
  ...(isStatic
    ? {}
    : {
        async headers() {
          return [
            { source: "/:path*", headers: security },
            { source: "/:file(tatheer.jpg|tatheer.webp|icon-192.png|icon-512.png)", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
          ];
        },
        async redirects() {
          return [{ source: "/:path*", has: [{ type: "host", value: "www.tatheerii.com" }], destination: "https://tatheerii.com/:path*", permanent: true }];
        },
      }),
};

export default nextConfig;
