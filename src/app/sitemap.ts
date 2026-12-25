import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-25");
  return [
    { url: `${SITE.url}/`, lastModified, changeFrequency: "monthly", priority: 1, images: [`${SITE.url}/tatheer.webp`] },
    { url: `${SITE.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    {
      url: `${SITE.url}/awards/educationist-of-the-year-2026`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.9,
      images: [
        `${SITE.url}/awards/educationist-of-the-year-2026-stage.jpg`,
        `${SITE.url}/awards/educationist-of-the-year-2026.jpg`,
      ],
    },
    { url: `${SITE.url}/contact`, lastModified, changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE.url}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
