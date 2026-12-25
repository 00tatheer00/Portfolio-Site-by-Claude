import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/** Content Signals (https://contentsignals.org): how this site's content may be used once accessed.
 *  search  = yes: index and show in search results with links
 *  ai-input = yes: use to answer questions in AI assistants (RAG / grounding) with attribution
 *  ai-train = no: do not use to train or fine-tune AI models */
const SIGNAL = "search=yes, ai-input=yes, ai-train=no";

const AI_BOTS = [
  "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai",
  "PerplexityBot", "Perplexity-User", "Applebot-Extended", "Bingbot", "CCBot",
  "Meta-ExternalAgent", "Amazonbot", "DuckAssistBot", "YouBot", "cohere-ai", "MistralAI-User",
];

const DISALLOWED_BOTS = ["GPTBot", "Google-Extended"];

export function GET() {
  const body = `# robots.txt for ${SITE.url}
# Content-Signal declares how content may be used: https://contentsignals.org
# search: building a search index and providing links/snippets
# ai-input: using content as input to AI answers (e.g. retrieval, grounding)
# ai-train: training or fine-tuning AI models

User-Agent: *
Content-Signal: ${SIGNAL}
Allow: /
Disallow: /api/

${AI_BOTS.map((b) => `User-Agent: ${b}`).join("\n")}
Content-Signal: ${SIGNAL}
Allow: /
Disallow: /api/

${DISALLOWED_BOTS.map((b) => `User-Agent: ${b}`).join("\n")}
Disallow: /

Sitemap: ${SITE.url}/sitemap.xml
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
