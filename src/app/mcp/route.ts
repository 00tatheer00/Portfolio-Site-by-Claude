/**
 * Minimal, stateless MCP server (Streamable HTTP transport, JSON responses).
 * Read-only tools from src/lib/agent.ts; no auth, no side effects.
 * Endpoint: POST https://tatheerii.com/mcp  (JSON-RPC 2.0)
 */
import { TOOLS, findTool } from "@/lib/agent";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

const SERVER_INFO = { name: "tatheerii-portfolio", title: `${SITE.name} portfolio`, version: "1.0.0" };
const SUPPORTED = ["2025-06-18", "2025-03-26", "2024-11-05"];

type Rpc = { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: Record<string, unknown> };
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
};
const json = (body: unknown, status = 200) =>
  new Response(body === null ? null : JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...CORS } });
const ok = (id: Rpc["id"], result: unknown) => ({ jsonrpc: "2.0", id, result });
const err = (id: Rpc["id"], code: number, message: string) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

function handle(msg: Rpc) {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return err(msg?.id, -32600, "Invalid Request");
  const isNotification = msg.id === undefined;
  switch (msg.method) {
    case "initialize": {
      const asked = String(msg.params?.protocolVersion ?? "");
      return ok(msg.id, {
        protocolVersion: SUPPORTED.includes(asked) ? asked : SUPPORTED[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: `Read-only information about ${SITE.name} (software engineer & educator, Peshawar). Use contact_tatheer to prepare an enquiry; it never sends anything by itself.`,
      });
    }
    case "ping":
      return ok(msg.id, {});
    case "tools/list":
      return ok(msg.id, {
        tools: TOOLS.map((t) => ({ name: t.name, title: t.title, description: t.description, inputSchema: t.inputSchema, annotations: { readOnlyHint: true, openWorldHint: false } })),
      });
    case "tools/call": {
      const tool = findTool(String(msg.params?.name ?? ""));
      if (!tool) return err(msg.id, -32602, `Unknown tool: ${msg.params?.name}`);
      const args = (msg.params?.arguments as Record<string, unknown>) ?? {};
      for (const r of tool.inputSchema.required ?? []) {
        if (args[r] === undefined || args[r] === "") return ok(msg.id, { content: [{ type: "text", text: `Missing required argument: ${r}` }], isError: true });
      }
      try {
        return ok(msg.id, { content: [{ type: "text", text: tool.run(args) }], isError: false });
      } catch (e) {
        return ok(msg.id, { content: [{ type: "text", text: `Tool error: ${(e as Error).message}` }], isError: true });
      }
    }
    default:
      if (isNotification) return null; // e.g. notifications/initialized
      return err(msg.id, -32601, `Method not found: ${msg.method}`);
  }
}

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return json(err(null, -32700, "Parse error"), 400); }
  if (Array.isArray(body)) {
    const out = body.map((m) => handle(m as Rpc)).filter(Boolean);
    return out.length ? json(out) : new Response(null, { status: 202, headers: CORS });
  }
  const res = handle(body as Rpc);
  return res ? json(res) : new Response(null, { status: 202, headers: CORS });
}

// No server-initiated stream: GET is not offered (per the Streamable HTTP spec, 405).
export const GET = () => new Response("This MCP endpoint accepts POST (JSON-RPC 2.0). See /.well-known/mcp/server-card.json", { status: 405, headers: { Allow: "POST, OPTIONS", ...CORS } });
export const OPTIONS = () => new Response(null, { status: 204, headers: CORS });
