import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Open to search engines AND AI answer engines (GEO / AIO): being citable by them is the goal.
const AI_BOTS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot",
  "Meta-ExternalAgent", "Amazonbot", "DuckAssistBot", "YouBot", "cohere-ai", "MistralAI-User",
];

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_BOTS, allow: "/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
