import { TOOLS } from "@/lib/agent";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/** MCP Server Card (SEP-1649): lets agents discover the MCP server before connecting. */
export function GET() {
  const endpoint = `${SITE.url}/mcp`;
  const card = {
    name: "tatheerii-portfolio",
    title: `${SITE.name}: portfolio & enquiries`,
    version: "1.0.0",
    description: `Read-only MCP server for ${SITE.name}, software engineer and educator in Peshawar, Pakistan: profile, services, experience, skills, FAQ, and a tool that prepares (never sends) an enquiry.`,
    websiteUrl: SITE.url,
    iconUrl: `${SITE.url}/icon.png`,
    protocolVersion: "2025-06-18",
    endpoint,
    transport: { type: "streamable-http", url: endpoint },
    remotes: [{ type: "streamable-http", url: endpoint }],
    authentication: { required: false, schemes: [] },
    capabilities: { tools: { listChanged: false }, resources: false, prompts: false, logging: false },
    tools: TOOLS.map((t) => ({ name: t.name, title: t.title, description: t.description })),
    documentation: `${SITE.url}/llms.txt`,
    contact: { url: `${SITE.url}/contact` },
  };
  return new Response(JSON.stringify(card, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" },
  });
}
