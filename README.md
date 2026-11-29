# S Tatheer Hussain — Portfolio

Personal portfolio of **S Tatheer Hussain**: Software Engineer · Educator · System Designer.

Built with **Next.js 15 (App Router) + TypeScript**, and:

| Library | Used for |
| --- | --- |
| GSAP + ScrollTrigger (`@gsap/react`) | Preloader timeline, hero character reveal, pinned horizontal journey, scrubbed manifesto, stacking cards, counters |
| Lenis | Smooth scrolling, synced to GSAP's ticker |
| Three.js + React Three Fiber | Live GLSL shader background in the hero (domain-warped noise, mouse-reactive, tinted by mode) |
| Framer Motion | Mode toggle pill, rotating headline, command palette, scroll progress bar |

## Signature features
- **Cinematic preloader**: counter 000→100, cycling titles, boot log, split-curtain reveal
- **Engineer / Educator mode switch**: the whole site re-themes (accent colour, shader colour, copy, highlighted roles)
- **Career as `git log`**: pinned horizontal scroll of commits, with `HEAD` badges on current roles
- **Stack drawn as a system architecture** (Client → Server → Data → Cloud → Ops)
- **Interactive terminal**: visitors can type `whoami`, `skills`, `experience`, `hire`…
- **⌘K / Ctrl+K command palette**, magnetic buttons, custom blend-mode cursor, velocity-skewed marquee, film grain
- Respects `prefers-reduced-motion`; fully responsive

## Your photo
Put your portrait at **`public/tatheer.jpg`** (portrait orientation, about 1200px tall).
Until then the site shows an "ST" monogram in its place.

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
