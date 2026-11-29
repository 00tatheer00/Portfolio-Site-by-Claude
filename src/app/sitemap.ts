import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, lastModified: new Date("2026-11-29"), changeFrequency: "monthly", priority: 1, images: [`${SITE.url}/tatheer.jpg`] },
  ];
}
