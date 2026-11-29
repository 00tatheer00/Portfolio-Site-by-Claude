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
To bring it back: `git checkout v1-design`, or deploy that branch on Vercel.

## Speed, SEO, GEO, AIO & CRO
- **Speed:** 4-second CSS-only loader that never waits on JavaScript; hero never waits on JavaScript; three.js is only downloaded on desktops with a real GPU (phones get a CSS sphere); off-screen animations pause; WebP photo; zero layout shift. Lighthouse (local): desktop performance 100, mobile 85–89, SEO 100.
- **SEO:** title/description/canonical/Open Graph/Twitter cards, generated share image (`src/app/opengraph-image.jpg`), favicon + app icons, `sitemap.xml`, `robots.txt`, web manifest, semantic headings, security headers and redirects via `.htaccess`.
- **Structured data (JSON-LD):** Person, ProfilePage, WebSite, ProfessionalService (with Peshawar geo), FAQPage.
- **GEO / AIO (AI search):** `robots.txt` explicitly welcomes GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others; `/llms.txt` gives AI assistants a clean fact sheet; FAQ answers are always in the HTML; geo meta tags for Peshawar.
- **CRO:** Hire me / WhatsApp buttons in the hero, "Trusted by" row, FAQ, contact form that sends a ready-made message to WhatsApp or email (no backend needed), floating WhatsApp button.

## Deploy to Hostinger (tatheerii.com)
The site is exported as plain static files (`output: "export"`), so it runs on any Hostinger plan. No Node.js is needed.

**Automatic (recommended):** every push to `main` builds the site and uploads it over FTP via `.github/workflows/deploy-hostinger.yml`.
1. Hostinger hPanel → **Files → FTP Accounts**: note the FTP host, username and password.
2. GitHub repo → **Settings → Secrets and variables → Actions** → add `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.
3. GitHub → **Actions → Deploy to Hostinger → Run workflow** (or just push).

**Manual:** `npm run build`, then upload everything *inside* `out/` (including the hidden `.htaccess`) into `public_html` with hPanel's File Manager.

**After it's live:** hPanel → Security → SSL: make sure SSL is active for `tatheerii.com`, then add the site to Google Search Console and Bing Webmaster Tools and submit `https://tatheerii.com/sitemap.xml`.

`public/.htaccess` handles HTTPS + www → apex redirects, security headers, gzip/brotli, caching and the 404 page.

## Your photo
Your portrait lives at **`public/tatheer.jpg`**. Replace that file to change it.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy
Import this repo on [vercel.com](https://vercel.com) and click Deploy. No config needed.

## Edit content
All text lives in `src/lib/data.ts` (experience, skills, awards, certifications, research interests, links).
