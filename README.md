# S Tatheer Hussain — Portfolio

Personal portfolio of **S Tatheer Hussain**: Software Engineer · Educator · System Designer.

Built with **Next.js 15 (App Router) + TypeScript**, and:

| Library | Used for |
| --- | --- |
| GSAP + ScrollTrigger (`@gsap/react`) | Loader timeline, hero letter reveal, parallax, headline line reveals, light/dark section switching, counters |
| Lenis | Smooth scrolling, synced to GSAP's ticker |
| Three.js + React Three Fiber | 3D liquid sphere in the hero (custom simplex-noise GLSL shader, mouse-reactive) |
| Framer Motion | Expanding service rows, filterable journey list, copy-email toast |

## Design: Version 2 (current, on `main`)
- **Palette:** warm bone `#F3EFE7`, deep ink `#0E0E11`, electric ultramarine `#2B36F5`, lilac `#C3BFFF`, spark orange `#FF6A3D`
- **Type:** Bricolage Grotesque (condensed display), Geist, Geist Mono
- **Loader:** giant TATHEER letters, 0→100%, cycling roles, ultramarine wipe
- **Hero:** live 3D liquid sphere (custom GLSL, reacts to the mouse), full-width name, tilted photo card, floating stat chips
- **Page background fades light ↔ dark** as you scroll between sections (registered CSS colour properties, so every element blends in sync)
- Statement with colour pills · services rows that flood blue on hover · filterable, expandable journey list · bento grid of impact & awards · velocity marquee of the stack · sticky education card · scroll-lit research list · sticky-reveal blue footer with copy-email

## Version 1 design
The original dark editorial design (lime/orange, serif) lives on the **`v1-design`** branch.
To bring it back: `git checkout v1-design` (that branch is the older server version, not yet set up for Hostinger).

## Speed, SEO, GEO, AIO & CRO
- **Speed:** 4-second CSS-only loader that never waits on JavaScript; hero never waits on JavaScript; three.js is only downloaded on desktops with a real GPU (phones get a CSS sphere); off-screen animations pause; WebP photo; zero layout shift. Lighthouse (local): desktop performance 100, mobile 85–89, SEO 100.
- **SEO:** title/description/canonical/Open Graph/Twitter cards, generated share image (`src/app/opengraph-image.jpg`), favicon + app icons, `sitemap.xml`, `robots.txt`, web manifest, semantic headings, security headers and www → apex redirect.
- **Structured data (JSON-LD):** Person, ProfilePage, WebSite, ProfessionalService (with Peshawar geo), FAQPage.
- **GEO / AIO (AI search):** `robots.txt` explicitly welcomes GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others; `/llms.txt` gives AI assistants a clean fact sheet; FAQ answers are always in the HTML; geo meta tags for Peshawar.
- **CRO:** Hire me / WhatsApp buttons in the hero, "Trusted by" row, FAQ, contact form that sends a ready-made message to WhatsApp or email (no backend needed), floating WhatsApp button.

## Deploy to Hostinger (tatheerii.com)
The site runs as a **Hostinger Node.js app** (hPanel → Websites → Node.js app). A server is required for the agent features below.
- Connect this GitHub repo (auto-deploys on every push), **or** upload a ZIP of the source code (`package.json` at its root, no `node_modules`/`.next`).
- Framework: **Next.js** · Node **20 or 22** · Build: `npm run build` · Start: `npm start`.
- After it's live: make sure SSL is active, then submit `https://tatheerii.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Agent-ready
| What | Where |
| --- | --- |
| Content Signals | `/robots.txt` → `Content-Signal: search=yes, ai-input=yes, ai-train=no` |
| Organization / LocalBusiness schema | JSON-LD in `src/app/layout.tsx` |
| About, Contact, Terms, Privacy | `/about`, `/contact`, `/terms`, `/privacy` (linked in the footer) |
| llms.txt | `/llms.txt` (title, summary, sections of Markdown links) |
| Markdown for agents | `Accept: text/markdown` on any page (`src/middleware.ts`), or `/index.md`, `/about.md`, … |
| Link header | Homepage advertises llms.txt, Markdown, MCP card and sitemap (`next.config.ts`) |
| WebMCP | `src/components/WebMCP.tsx` registers tools via `navigator.modelContext`; the contact form carries `toolname`/`tooldescription` |
| MCP server | `POST /mcp` (Streamable HTTP, read-only), card at `/.well-known/mcp/server-card.json` |

All agent text and tools come from `src/lib/agent.ts`, which builds on `src/lib/data.ts`, so editing the data updates the site, Markdown, MCP and WebMCP together.

## Your photo
Your portrait lives at **`public/tatheer.jpg`**. Replace that file to change it.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Edit content
All text lives in `src/lib/data.ts` (experience, skills, awards, certifications, research interests, links).
