"use client";
import { useEffect } from "react";
import { TOOLS } from "@/lib/agent";

/**
 * WebMCP: expose the site's read-only tools to in-browser AI agents via navigator.modelContext.
 * Feature-detected, so browsers without WebMCP are unaffected. The same tools are served to
 * remote agents by the MCP server at /mcp.
 */
type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean };
type ModelContext = {
  registerTool?: (tool: { name: string; title?: string; description: string; inputSchema: object; annotations?: object; execute: (args: Record<string, unknown>) => Promise<ToolResult> }) => unknown;
  unregisterTool?: (name: string) => void;
};

export default function WebMCP() {
  useEffect(() => {
    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!mc?.registerTool) return;
    const registered: string[] = [];
    for (const t of TOOLS) {
      try {
        mc.registerTool({
          name: t.name,
          title: t.title,
          description: t.description,
          inputSchema: t.inputSchema,
          annotations: { readOnlyHint: true },
          execute: async (args) => {
            try { return { content: [{ type: "text", text: t.run(args ?? {}) }] }; }
            catch (e) { return { content: [{ type: "text", text: `Error: ${(e as Error).message}` }], isError: true }; }
          },
        });
        registered.push(t.name);
      } catch { /* already registered (e.g. fast refresh) */ }
    }
    return () => { registered.forEach((n) => { try { mc.unregisterTool?.(n); } catch {} }); };
  }, []);
  return null;
}
