# Animation layer

Milestone 1 deliberately creates the application foundation only.

Planned next implementation:
- `masterTimeline.ts`: owns the single GSAP master timeline.
- `scrollController.ts`: maps ScrollTrigger progress to scene progress.
- `frameSequence.ts`: preloads and draws image sequences to Canvas.
- `sceneTransitions.ts`: defines handoff points and continuity rules.

Do not create separate competing ScrollTriggers for each scene. The production experience should have one coordinated timeline and explicit scene ranges.
