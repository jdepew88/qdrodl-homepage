# QDROdl Homepage — Vectr-inspired rebuild

Standalone prototype of a new qdrodl.app homepage, inspired by the design
aesthetic of [vectrfl.com](https://www.vectrfl.com/): light ice-blue palette,
clay-style isometric scene, and a pinned scroll-driven story of the QDRO
lifecycle.

Built on the same stack as the production QDROdl repo so it can be ported by
copying `app/page.tsx` and `components/home/` across.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS 3
- GSAP + ScrollTrigger, Lenis smooth scrolling
- 2.5D SVG/CSS isometric scene (no WebGL)

## Run

```bash
npm install
npm run dev
```

Serves at http://127.0.0.1:3100

## Build phases

1. Scaffold + hero (done)
2. Isometric SVG world (house, plan-admin office, signing table, courthouse)
3. Pinned 6-step scroll choreography of the QDRO journey
4. Supporting sections (features, pricing, FAQ, CTA)
5. Polish: reduced motion, mobile, performance
