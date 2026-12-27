import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/**
 * Explicit per-page last-modified timestamps (ISO 8601) from actual content/route updates.
 * Update only the entry for a route when its visible content or structured data changes.
 */
const LAST_MODIFIED = {
  home: "2026-12-25T16:11:00+05:00",
  about: "2026-12-25T17:20:00+05:00",
  award: "2026-12-25T17:20:00+05:00",
  contact: "2026-12-25T17:20:00+05:00",
  terms: "2026-12-27T13:25:00+05:00",
  privacy: "2026-12-25T13:06:13+05:00",
  privacyPolicy: "2026-12-27T13:25:00+05:00",
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE.url}/`,
      lastModified: new Date(LAST_MODIFIED.home),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE.url}/tatheer.webp`],
    },
    {
      url: `${SITE.url}/about`,
      lastModified: new Date(LAST_MODIFIED.about),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE.url}/awards/educationist-of-the-year-2026`,
      lastModified: new Date(LAST_MODIFIED.award),
      changeFrequency: "yearly",
      priority: 0.9,
      images: [
        `${SITE.url}/awards/educationist-of-the-year-2026-stage.jpg`,
        `${SITE.url}/awards/educationist-of-the-year-2026.jpg`,
      ],
    },
    {
      url: `${SITE.url}/contact`,
      lastModified: new Date(LAST_MODIFIED.contact),
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/terms`,
      lastModified: new Date(LAST_MODIFIED.terms),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE.url}/privacy`,
      lastModified: new Date(LAST_MODIFIED.privacy),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE.url}/privacy-policy`,
      lastModified: new Date(LAST_MODIFIED.privacyPolicy),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
