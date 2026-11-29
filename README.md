# S Tatheer Hussain — Portfolio

Personal portfolio of **S Tatheer Hussain**: Software Engineer · Educator · System Designer.

Built with **Next.js 15 (App Router) + TypeScript**, and:

| Library | Used for |
| --- | --- |
| GSAP + ScrollTrigger (`@gsap/react`) | Preloader timeline, hero character reveal, pinned horizontal journey, scrubbed manifesto, stacking cards, counters |
| Lenis | Smooth scrolling, synced to GSAP's ticker |
| Three.js + React Three Fiber | Live GLSL shader background in the hero (domain-warped noise, mouse-reactive, tinted by mode) |
| Framer Motion | Mode toggle pill, rotating headline, command palette, scroll progress bar |

## Design: Version 2 (current, on `main`)
- **Palette:** warm bone `#F3EFE7`, deep ink `#0E0E11`, electric ultramarine `#2B36F5`, lilac `#C3BFFF`, spark orange `#FF6A3D`
- **Type:** Bricolage Grotesque (condensed display), Geist, Geist Mono
- **Loader:** giant TATHEER letters, 0→100%, cycling roles, ultramarine wipe
- **Hero:** live 3D liquid sphere (custom GLSL, reacts to the mouse), full-width name, tilted photo card, floating stat chips
- **Page background shifts light ↔ dark** as you scroll between sections
- Statement with colour pills · services rows that flood blue on hover · filterable, expandable journey list · bento grid of impact & awards · velocity marquee of the stack · sticky education card · scroll-lit research list · sticky-reveal blue footer with copy-email

## Version 1 design
The original dark editorial design (lime/orange, serif) lives on the **`v1-design`** branch.
To bring it back: `git checkout v1-design`, or deploy that branch on Vercel.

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
