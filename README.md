# MelviTech website

A multi-page, animated studio site for MelviTech. Content reflects the founders' real Upwork and Fiverr records (Dec 2026).

## Stack

| Purpose | Tool |
| --- | --- |
| Framework | **Vue 3** + **Vue Router** (single-page app, 8 routes + detail pages) |
| Build | **Vite** (code split into `vue`, `motion`, `three` and app chunks) |
| Animation | **GSAP 3** with **ScrollTrigger** (scroll animations, pinned sections) and **SplitText** (headline line/word reveals) |
| Smooth scroll | **Lenis**, synced to GSAP's ticker |
| 3D hero | **Three.js** with hand-written GLSL shaders (`src/three/HeroScene.js`) |
| Fonts | Space Grotesk Variable (headings) + Inter Variable (body), self-hosted via Fontsource |
| Theme switch | View Transitions API (circular reveal), saved in localStorage |

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the built site
```

Requires Node 18+.

## Deploy

- **Vercel** (where MelviTech is hosted now): import the repo, framework "Vite". `vercel.json` already rewrites every route to `index.html`.
- **Netlify / Cloudflare Pages**: build command `npm run build`, output `dist`. `public/_redirects` handles the routes.

## Editing content

All copy lives in **`src/data/content.js`**: services, case studies, process, testimonials, leaders, stats, form options and social links. Edit it there and every page updates.

- Social links point to the founders' Upwork and Fiverr profiles. LinkedIn is still `#`; add the URL in `socials`.
- Testimonials are verified client reviews from Upwork and Fiverr (client names withheld). Case studies are real engagements; `art` picks the illustration.
- The header logo is chosen in `src/components/BrandLogo.vue` (`VARIANT`). Logo SVGs live in `public/logos/`.
- Case-study images are generated SVG illustrations (`src/components/ProjectArt.vue`). Swap them for real screenshots whenever you like.
- Leader photos are in `public/images/`.

## Contact form

With no setup, **Send inquiry** opens the visitor's email app with the brief pre-filled to hello@melvitech.com.
To receive submissions directly, copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to a form service URL (Formspree, Getform, or your own API). The form will POST JSON to it.

## What's animated

- Preloader with counter, then the hero headline rises line by line
- 3D hero: a dotted landscape rises from flat, with a glowing core, a wire shell, a particle ring and eight satellites (one per capability) on a tilted orbit. The ground swells under the cursor and ripples on click, the camera leans toward the pointer, and the scene sinks as you scroll. It recolours for light and dark themes.
- Hero copy lifts and fades as you scroll away
- Page transitions: a gradient curtain wipes between routes, and each page's intro waits for the curtain to lift
- Full-screen menu: clip-path reveal, staggered links, a live preview panel per item
- Custom cursor with labels ("View case", "Let's talk"), magnetic buttons
- Scroll progress line under the header
- Headlines reveal on scroll; gradient lines keep one unbroken gradient
- The intro statement lights up word by word as you scroll through it
- Animated counters, and a tech marquee whose speed and direction follow your scroll
- Process section pins and scrolls sideways on desktop
- Service cards with a pointer spotlight; project cards with parallax and inset-on-hover
- Expertise list: a preview card follows the pointer and tilts with its direction
- Leader cards with 3D tilt and a colour "aura" on hover
- Footer: outlined wordmark whose letters rise into place
- Respects `prefers-reduced-motion` (animations switch off) and touch devices (no custom cursor, magnetic buttons or hover preview)

## Before launch

- Add real social links.
- Decide how the contact form should deliver (see "Contact form").
- In `index.html`, change the `og:image` path to a full URL on your final domain so link previews work everywhere.
