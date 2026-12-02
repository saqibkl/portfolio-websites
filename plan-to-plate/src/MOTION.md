# Motion system

Adapted from ../pellora-skin/src/useScrollMotion.js and MOTION.md. Implementation: src/hooks/useScrollMotion.js, called once from App with the brand-route dependency.

| Element | Trigger | Motion |
| --- | --- | --- |
| Header | Load | yPercent -100, 0.5s expo.out |
| Hero H1 | Load | SplitText lines from masks, 0.6s, 0.05s stagger |
| Hero copy and actions | Load +0.15s | y 16 and opacity, 0.5s, 0.04s stagger |
| Hero image | Load | scale 1.08 to 1, 1.4s; always visible |
| Section H2 | Top 85% | Masked lines, 0.7s, 0.08s stagger |
| Cards, steps, plans, FAQ | Top 85% | ScrollTrigger.batch, y 32 and opacity, 0.7s |
| data-speed images | Scrub | --py +/-24px |
| data-count | Top 85% | Count to value, 1.2s |
| Scroll progress | Page scroll | scaleX 0 to 1 |
| Hover | Pointer | CSS translate, 0.25-0.3s |

All scroll animation uses useLayoutEffect and gsap.matchMedia. Reduced motion receives static content and native scrolling. CSS does not hide content. Lenis drives ScrollTrigger and excludes dialog content. Fonts and lazy images refresh trigger geometry. The ticker remains static with all four unique messages.
