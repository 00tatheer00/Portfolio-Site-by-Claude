import { NextResponse, type NextRequest } from "next/server";

/** Content negotiation: agents that send `Accept: text/markdown` get the Markdown version of a page
 *  (far fewer tokens than HTML). Browsers are unaffected. */
const MD: Record<string, string> = {
  "/": "/index.md",
  "/about": "/about.md",
  "/awards/educationist-of-the-year-2026": "/awards/educationist-of-the-year-2026.md",
  "/contact": "/contact.md",
  "/terms": "/terms.md",
  "/privacy": "/privacy.md",
};

export function middleware(req: NextRequest) {
  const accept = req.headers.get("accept") ?? "";
  const target = MD[req.nextUrl.pathname];
  const next = () => {
    const res = NextResponse.next();
    res.headers.set("Vary", "Accept");
    return res;
  };
  if (!target || !/text\/markdown/i.test(accept)) return next();
  // Prefer Markdown unless the client ranks HTML strictly higher.
  const q = (type: RegExp) => {
    const part = accept.split(",").find((p) => type.test(p));
    if (!part) return -1;
    const m = /;\s*q=([\d.]+)/.exec(part);
    return m ? parseFloat(m[1]) : 1;
  };
  if (q(/text\/html/i) > q(/text\/markdown/i)) return next();
  const res = NextResponse.rewrite(new URL(target, req.url));
  res.headers.set("Vary", "Accept");
  return res;
}

export const config = { matcher: ["/", "/about", "/awards/educationist-of-the-year-2026", "/contact", "/terms", "/privacy"] };
