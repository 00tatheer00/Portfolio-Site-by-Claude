import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, lastModified: new Date("2026-11-29"), changeFrequency: "monthly", priority: 1, images: [`${SITE.url}/tatheer.jpg`] },
    { url: `${SITE.url}/about`, lastModified: new Date("2026-11-29"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/contact`, lastModified: new Date("2026-11-29"), changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE.url}/terms`, lastModified: new Date("2026-11-29"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE.url}/privacy`, lastModified: new Date("2026-11-29"), changeFrequency: "yearly", priority: 0.3 },
  ];
}
