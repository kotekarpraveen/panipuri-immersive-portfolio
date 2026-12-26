# PANIPURI — The Art of One Bite

Immersive interactive portfolio website.

## Milestone 1 status

This starter establishes:
- React + Vite + TypeScript
- Tailwind CSS v4 integration
- GSAP and Framer Motion dependencies
- Five-scene content architecture
- Responsive visual shell
- Reduced-motion preference detection
- Asset and animation-layer conventions

The current scene visuals are placeholders. The cinematic assets, Canvas renderer, GSAP master timeline and interactive puri builder are intentionally scheduled for subsequent milestones.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Verify

```bash
npm run typecheck
npm run build
```

## Next milestone

Approve the five-scene storyboard and produce consistent hero reference images before generating animation sequences. Do not generate all video assets before the still-image art direction is approved.


## Photographic scene milestone

The first photographic pass replaces the abstract CSS puri illustrations with real food-preparation imagery. The scene photos are delivered responsively from Pexels' image CDN and are lazy-loaded below the first scene. Scroll-linked image movement is disabled when reduced motion is requested.

### Image credits

- Dough preparation — Klaus Nielsen, [Pexels](https://www.pexels.com/photo/chef-pulling-sheet-of-dough-on-rolling-pin-6287312/)
- Indian snack frying — Nanmua Dadi, [Pexels](https://www.pexels.com/photo/crispy-indian-snack-frying-in-hot-oil-36535279/)
- Pani puri plate — Shahbaz Ansari, [Pexels](https://www.pexels.com/photo/a-close-up-shot-of-panipuri-on-a-plate-13063312/)
- Pani puri preparation — Jahra Tasfia Reza, [Pexels](https://www.pexels.com/photo/close-up-of-delicious-indian-pani-puri-preparation-40000335/)
- Filled pani puri — Shahbaz Ansari, [Pexels](https://www.pexels.com/photo/panipuri-snack-on-ceramic-plate-close-up-photo-13041629/)

These are still photographs, not video. The final human-eating footage, frame-sequence transitions, and fully continuous cinematic hand-offs remain separate milestones and must not be represented as complete.


### QA execution note

The initial full browser matrix was cancelled by a newer push before completion. The scene-image test now scrolls each lazy-loaded image into view before asserting its natural dimensions. A fresh run is required before this branch can be considered verified.
