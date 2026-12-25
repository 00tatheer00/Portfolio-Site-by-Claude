import type { NextConfig } from "next";

/**
 * Runs as a Next.js Node.js/serverless app on Vercel: `npm run build` + `npm start`.
 * A server is required for the agent features: Markdown content negotiation (src/middleware.ts),
 * the MCP endpoint (/mcp) and the response headers below.
 */
const isStatic = false;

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
  images: { formats: ["image/avif", "image/webp"] }, // serve responsive AVIF/WebP via Vercel Image Optimization
  experimental: { optimizePackageImports: ["framer-motion", "gsap"] },
  ...(isStatic
    ? {}
    : {
        async headers() {
          return [
            { source: "/:path*", headers: security },
            // Advertise agent resources on the homepage (RFC 8288)
            {
              source: "/",
              headers: [
                { key: "Link", value: '</llms.txt>; rel="describedby"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json", </sitemap.xml>; rel="sitemap"; type="application/xml"' },
                { key: "Vary", value: "Accept" },
              ],
            },
            ...["about", "awards/educationist-of-the-year-2026", "contact", "terms", "privacy"].map((p) => ({
              source: `/${p}`,
              headers: [{ key: "Link", value: `</${p}.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain"` }, { key: "Vary", value: "Accept" }],
            })),
            { source: "/:file(tatheer.jpg|tatheer.webp|icon-192.png|icon-512.png)", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
          ];
        },
        async redirects() {
          return [{ source: "/:path*", has: [{ type: "host", value: "www.tatheeri.com" }], destination: "https://tatheeri.com/:path*", permanent: true }];
        },
      }),
};

export default nextConfig;
