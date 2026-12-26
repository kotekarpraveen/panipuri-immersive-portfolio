# PANIPURI Quality Assurance Standard

## QA ownership

These are specialist workstreams coordinated by the engineering lead. They are not claims that independent autonomous agents are running in the background.

- **Creative direction / UI:** visual hierarchy, art direction, typography, motion language and responsive design.
- **Frontend engineering:** React architecture, animation lifecycle, state, media loading and error handling.
- **Functional QA:** user journeys, builder state, buttons, navigation, keyboard behaviour and audio controls.
- **Visual QA:** capture actual browser screenshots at desktop and mobile dimensions; compare against the approved visual brief; inspect every scene and important interaction state.
- **Browser QA:** Chromium, Firefox and WebKit coverage, including mobile viewport emulation.
- **Performance and accessibility QA:** Core Web Vitals, media weight, layout shift, reduced motion, contrast, focus visibility, semantic controls and screen-reader labels.
- **Release engineering:** preview-first releases, production smoke tests, deployment evidence and rollback readiness.

## Automated checks

The GitHub Actions workflow `.github/workflows/quality-gates.yml` runs on pushes and pull requests. It performs:

1. Dependency installation from the committed lockfile.
2. TypeScript validation.
3. Production build.
4. Playwright tests on Chromium desktop, Chromium mobile, Firefox desktop and WebKit desktop.
5. Artifact capture for screenshots, traces and the HTML report.

## Manual visual sign-off checklist

Automated tests cannot decide whether the experience meets the creative brief. Before a milestone is accepted, inspect and record evidence for:

- Hero composition, sharpness, contrast and crop on phone and desktop.
- Every scene's actual media, focal point, spacing and typography.
- Transitions between scenes, not only isolated screenshots.
- Builder selections and the visible result after building a bite.
- Sound opt-in, mute behaviour and no autoplay.
- Finale footage and ending sequence.
- Reduced-motion presentation.
- Loading, failed-media fallback, console errors and failed network requests.
- No horizontal overflow, clipped controls or unsafe tap targets.
- Keyboard-only operation and visible focus.

## Release rule

A successful Vercel build is not visual approval. A milestone is **not production-approved** until build checks, automated browser checks, manual visual review and production smoke checks have evidence. Mark each item as **Verified**, **Failed**, or **Pending**. Never infer a pass from source code existing.
