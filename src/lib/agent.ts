/**
 * Single source of truth for everything agents consume:
 *  - Markdown versions of each page (served for `Accept: text/markdown` and at /*.md)
 *  - The read-only tools exposed via WebMCP (in the browser) and the MCP server (/mcp)
 * Pure TypeScript: no DOM, no Node APIs, so both client and server can import it.
 */
import { CERTS, EXPERIENCE, PRIMARY_AWARD, PROFILE, RESEARCH, SERVICES, STACK, WINS } from "./data";
import { FAQ, SITE } from "./site";

export const PAGES = {
  home: { path: "/", md: "/index.md", title: SITE.title },
  about: { path: "/about", md: "/about.md", title: `About | ${SITE.name}` },
  award: { path: "/awards/educationist-of-the-year-2026", md: "/awards/educationist-of-the-year-2026.md", title: `${PRIMARY_AWARD.title} | ${SITE.name}` },
  contact: { path: "/contact", md: "/contact.md", title: `Contact | ${SITE.name}` },
  terms: { path: "/terms", md: "/terms.md", title: "Terms of Service – Tatheer Automation" },
  privacy: { path: "/privacy", md: "/privacy.md", title: `Privacy Policy | ${SITE.name}` },
  "privacy-policy": { path: "/privacy-policy", md: "/privacy.md", title: "Privacy Policy – Tatheer Automation" },
} as const;
export type PageKey = keyof typeof PAGES;

export const LEGAL_UPDATED = "25 December 2026";
const u = (p: string) => `${SITE.url}${p === "/" ? "" : p}`;

/* ---------------- content blocks ---------------- */
const experienceMd = () =>
  EXPERIENCE.map((x) => `- **${x.role}**, ${x.org} (${x.when})${x.live ? " · current" : ""}: ${x.d}`).join("\n");
const servicesMd = () => SERVICES.map((s) => `- **${s.t}**: ${s.d}`).join("\n");
const stackMd = () => STACK.map(([, n, s]) => `- **${n}:** ${s.join(", ")}`).join("\n");
const awardsMd = () => WINS.map((w) => `- ${w.h} (${w.k})`).join("\n");
const certsMd = () => CERTS.map(([y, t, o]) => `- ${t}, ${o} (${y})`).join("\n");
const faqMd = () => FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n");
const contactMd = () =>
  [
    `- Email: ${PROFILE.email}`,
    `- WhatsApp: ${PROFILE.links.whatsapp}`,
    `- LinkedIn: ${PROFILE.links.linkedin}`,
    `- GitHub: ${PROFILE.links.github}`,
    `- YouTube: ${PROFILE.links.youtube}`,
    `- Facebook: ${PROFILE.links.facebook}`,
    `- Linktree: ${PROFILE.links.linktree}`,
    `- Projects: ${PROFILE.links.projects}`,
    `- Location: ${PROFILE.location} (works remotely worldwide)`,
  ].join("\n");
const navMd = () =>
  `[Home](${u("/")}) · [About](${u("/about")}) · [Educationist of the Year 2026](${u("/awards/educationist-of-the-year-2026")}) · [Contact](${u("/contact")}) · [Terms](${u("/terms")}) · [Privacy](${u("/privacy")})`;

export const ABOUT_TEXT = [
  `${SITE.name} is Educationist of the Year 2026 (Connected Pakistan Awards – CPCX 2026), a Software Engineer, and a Technology Educator based in Peshawar, Pakistan.`,
  "He is Founder & CEO of Tech4Edges®, where he leads software engineering and scalable web product development, and Managing Director of Emerging Edge School of Technology (EEST), focused on practical, industry-aligned software education.",
  "He also serves as Tech Manager at Peaks & Plans Tours and Travels and Visiting Lecturer in the Department of Computer Science at the University of Peshawar (Institute of Health Sciences), and has mentored more than 2,000 developers through Saylani Mass IT Training, NAVTTC, EncoderBytes, and the Arfa Karim Technology Incubator.",
  "He holds a BS in Computer Science from the University of Peshawar (2020–2024) and previously received the Best Teacher Appreciation Award from SMIT International in 2025.",
];

export const TERMS: { h: string; p: string }[] = [
  { h: "Who we are", p: `This website (${SITE.url}) is the personal and professional site of ${SITE.name}, an independent software engineer and educator based in Peshawar, Pakistan. "We", "I" and "me" refer to ${SITE.name}.` },
  { h: "Using this website", p: "You may browse, read and share links to this website for personal and business purposes. Do not attempt to disrupt the site, probe it for vulnerabilities without permission, or use it for anything unlawful." },
  { h: "Content and intellectual property", p: `Text, images, design and code on this site belong to ${SITE.name} unless stated otherwise. You may quote short excerpts with a link back. Automated use is governed by the Content-Signal line in /robots.txt: search indexing and answering questions with attribution are welcome; using the content to train AI models is not permitted without written permission.` },
  { h: "Services and quotes", p: "Information on this site describes the services offered but is not a binding offer. Projects, training engagements and talks are agreed separately in writing, including scope, timeline and fees." },
  { h: "Third-party links", p: "The site links to services such as WhatsApp, LinkedIn and GitHub. Those services have their own terms and privacy policies, and I am not responsible for their content." },
  { h: "No warranty", p: "The site is provided as is. I try to keep it accurate and available but do not guarantee that it is error-free or always online. To the extent the law allows, I am not liable for losses arising from use of the site." },
  { h: "Changes and contact", p: `These terms may be updated; the date above shows the latest version. Questions: ${PROFILE.email}.` },
];

export const PRIVACY: { h: string; p: string }[] = [
  { h: "Summary", p: "This site does not use cookies, does not run advertising or third-party analytics, and does not store the messages you write in the contact form on any server." },
  { h: "The contact form", p: "When you press “Send on WhatsApp” or “Send by email”, your browser opens WhatsApp or your email app with your message pre-filled. Nothing is sent until you send it yourself, and the message then goes directly to me through that service." },
  { h: "What I do with your message", p: "I use your name, contact details and message only to reply to you and discuss the work you asked about. I do not sell or share it, and I delete it on request." },
  { h: "Server logs", p: "Like most websites, the hosting provider (Vercel) keeps standard technical logs such as IP address, browser type and the pages requested, for security and reliability." },
  { h: "Your rights and contact", p: `To ask what I hold about you, or to have it deleted, email ${PROFILE.email}.` },
];

/* ---------------- Markdown pages ---------------- */
export function pageMarkdown(page: PageKey): string {
  const head = (title: string, summary: string) => `# ${title}\n\n> ${summary}\n\n${navMd()}\n`;
  switch (page) {
    case "home":
      return [
        head(SITE.name, SITE.longDescription),
        "## Services\n\n" + servicesMd(),
        "## Experience\n\n" + experienceMd(),
        "## Skills\n\n" + stackMd(),
        "## Awards and recognition\n\n" + awardsMd(),
        "## Certifications\n\n" + certsMd() + "\n- BS Computer Science, University of Peshawar (2020–2024)",
        "## Research interests\n\n" + RESEARCH.map((r) => `- ${r}`).join("\n"),
        "## Frequently asked questions\n\n" + faqMd(),
        "## Contact\n\n" + contactMd(),
      ].join("\n\n") + "\n";
    case "about":
      return [head(`About ${SITE.name}`, ABOUT_TEXT[0]), ...ABOUT_TEXT.slice(1), "## Experience\n\n" + experienceMd(), "## Awards\n\n" + awardsMd()].join("\n\n") + "\n";
    case "award":
      return [
        head(`${PRIMARY_AWARD.title} — ${PRIMARY_AWARD.event}`, PRIMARY_AWARD.summary),
        `- **Award Title:** ${PRIMARY_AWARD.title}\n- **Awarding Organization:** ${PRIMARY_AWARD.event} (${PRIMARY_AWARD.organization})\n- **Year:** ${PRIMARY_AWARD.year}\n- **Recipient:** ${PRIMARY_AWARD.recipient}${PRIMARY_AWARD.verificationUrl ? `\n- **Verification:** ${PRIMARY_AWARD.verificationUrl}` : ""}`,
        "## About the Recipient\n\n" + ABOUT_TEXT.join("\n\n"),
      ].join("\n\n") + "\n";
    case "contact":
      return [
        head(`Contact ${SITE.name}`, "Hire Tatheer for web development, technical training or a talk. Replies usually within 24 hours."),
        "## Ways to reach me\n\n" + contactMd(),
        "## What I can help with\n\n" + servicesMd(),
      ].join("\n\n") + "\n";
    case "terms":
      return [head("Terms of Use", `Terms for using ${SITE.url}. Last updated ${LEGAL_UPDATED}.`), ...TERMS.map((t) => `## ${t.h}\n\n${t.p}`)].join("\n\n") + "\n";
    case "privacy":
      return [head("Privacy Policy", `How ${SITE.url} handles your information. Last updated ${LEGAL_UPDATED}.`), ...PRIVACY.map((t) => `## ${t.h}\n\n${t.p}`)].join("\n\n") + "\n";
    case "privacy-policy":
      return [head("Privacy Policy – Tatheer Automation", `Privacy Policy for Tatheer Automation (${SITE.url}/privacy-policy).`), ...PRIVACY.map((t) => `## ${t.h}\n\n${t.p}`)].join("\n\n") + "\n";
  }
}

export function markdownResponse(page: PageKey) {
  return new Response(pageMarkdown(page), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: `<${u(PAGES[page].path)}>; rel="canonical"; type="text/html"`,
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "noindex",
    },
  });
}

/* ---------------- Tools (WebMCP + MCP server) ---------------- */
type JsonSchema = { type: "object"; properties: Record<string, unknown>; required?: string[]; additionalProperties?: boolean };
export type AgentTool = { name: string; title: string; description: string; inputSchema: JsonSchema; run: (args: Record<string, unknown>) => string };

const NEEDS = ["Web project", "Training / bootcamp", "University / talk", "Something else"];

export const TOOLS: AgentTool[] = [
  {
    name: "get_profile", title: "Get profile",
    description: `Summary of ${SITE.name}: who he is, current roles, location, and links to every page.`,
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => pageMarkdown("about"),
  },
  {
    name: "list_services", title: "List services",
    description: "Services Tatheer offers (software engineering, system design, teaching & curriculum, tech leadership) with descriptions.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => servicesMd(),
  },
  {
    name: "list_experience", title: "List experience",
    description: "Work history. Optionally filter to engineering roles ('build'), teaching roles ('teach'), or only current roles.",
    inputSchema: {
      type: "object",
      properties: {
        kind: { type: "string", enum: ["all", "build", "teach"], description: "Which roles to include (default all)." },
        current_only: { type: "boolean", description: "Only roles that are ongoing." },
      },
      additionalProperties: false,
    },
    run: (a) => {
      const kind = (a.kind as string) || "all";
      const list = EXPERIENCE.filter((x) => (kind === "all" || x.t === kind || (kind === "teach" && x.t === "edu")) && (!a.current_only || x.live));
      return list.map((x) => `- **${x.role}**, ${x.org} (${x.when}): ${x.d}`).join("\n") || "No matching roles.";
    },
  },
  {
    name: "get_skills", title: "Get skills",
    description: "Technical skills grouped by layer (client, server, data, cloud, ops), plus certifications.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => `${stackMd()}\n\n**Certifications**\n${certsMd()}`,
  },
  {
    name: "search_faq", title: "Search FAQ",
    description: "Answer common questions about Tatheer (services, availability, technologies, teaching, awards). Returns matching FAQ entries.",
    inputSchema: { type: "object", properties: { query: { type: "string", description: "Keywords, e.g. 'freelance' or 'Laravel'. Empty returns all." } }, additionalProperties: false },
    run: (a) => {
      const q = String(a.query ?? "").toLowerCase().split(/\s+/).filter(Boolean);
      const hits = FAQ.filter((f) => !q.length || q.some((w) => (f.q + " " + f.a).toLowerCase().includes(w)));
      return (hits.length ? hits : FAQ).map((f) => `**${f.q}**\n${f.a}`).join("\n\n");
    },
  },
  {
    name: "contact_tatheer", title: "Prepare a message to Tatheer",
    description: "Prepare an enquiry for Tatheer. Returns ready-to-open WhatsApp and email links with the message pre-filled. Nothing is sent automatically: the user must open a link and press send.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Sender's name." },
        need: { type: "string", enum: NEEDS, description: "Type of enquiry." },
        budget: { type: "string", description: "Optional budget in USD, e.g. '$500–2k'." },
        message: { type: "string", description: "What the sender needs." },
      },
      required: ["name", "message"],
      additionalProperties: false,
    },
    run: (a) => {
      const need = NEEDS.includes(String(a.need)) ? String(a.need) : NEEDS[3];
      const text = `Hi Tatheer! I'm ${String(a.name).trim()}.\nI'm interested in: ${need}\nBudget: ${String(a.budget || "Not sure")}\n\n${String(a.message).trim()}\n\n(sent via an AI assistant from tatheeri.com)`;
      const wa = `${PROFILE.links.whatsapp}?text=${encodeURIComponent(text)}`;
      const mail = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`${need}: ${String(a.name).trim()}`)}&body=${encodeURIComponent(text)}`;
      return `Message prepared (not sent). Ask the user to open one of these and press send:\n\n- WhatsApp: ${wa}\n- Email: ${mail}`;
    },
  },
];

export const findTool = (name: string) => TOOLS.find((t) => t.name === name);
