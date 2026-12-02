# Motion system (GSAP + ScrollTrigger + SplitText + Lenis)

All motion lives in `src/useScrollMotion.js`; call `useScrollMotion()` once in `App`. CSS only holds hover states.

| What | Trigger | Animation | Timing |
|---|---|---|---|
| Nav | load | yPercent -100 to 0 | 0.5s expo.out |
| Hero h1 | load | lines slide up from masks (SplitText `mask: 'lines'`) | 0.6s, stagger 0.07, expo.out |
| Hero eyebrow, lead, chips, CTA | load, +0.15s | y 16 + opacity | 0.5s, stagger 0.04, expo.out |
| Hero image | load | scale 1.08 to 1 (always visible, no cover) | 1.4s power3.out |
| Section h2 | top 85% | lines up from masks | 0.7s, stagger 0.08, expo.out |
| Cards, tiles, steps, FAQ, blocks | top 85%, `ScrollTrigger.batch` | y 32 + opacity | 0.7s, stagger 0.08, power3.out |
| `[data-speed]` images | scrub | CSS var `--py` from -24px to 24px (sign from data-speed) | scroll-linked |
| `[data-count]` | top 85% | count 0 to value | 1.2s power3.out |
| `.progress` | scrub | scaleX 0 to 1 over page | scroll-linked |
| Review `.track` | ticker | constant drift, faster with scroll velocity, pauses on hover/focus | continuous |
| Hover | hover | cards `translate: 0 -4px` 0.3s; tile img scale 1.03 0.4s; button arrow 4px 0.25s | |

Hero is fully readable by about 0.75s.

## Rules
- `useLayoutEffect` sets from-states before first paint. If JS fails, nothing is hidden.
- Everything sits inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`, so reduced motion gets a static page and native scroll.
- Hover uses the CSS `translate` property and GSAP uses `transform`, so they never fight. Parallax uses `translate: 0 var(--py)` for the same reason.
- Lenis drives ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker`).
- Re-measure (`ScrollTrigger.refresh`) after fonts and lazy images load.

## Copy to another site
1. `npm i gsap lenis`, copy `useScrollMotion.js` and the motion block at the end of `style.css`.
2. Adjust the `CARDS` selector and hero selectors (`.hero h1`, `.hero .lead`, `.hero-img`, `.hero-cta`).
3. Add `data-speed="0.04"` (or negative) to images that should parallax, and `data-count` / `data-dec` to numbers.

## Plainsight adaptation

The hook takes the current route as its dependency and reverts the previous route before setting up the next one. Hero selectors use `main h1`, `header`, `.hero .lead`, `.hero-cta` and `.hero-visual`. Hero line timing is 0.55s with 0.05s stagger to keep even longer wrapped headlines quick. The local CARDS selector covers Plainsight cards, steps, plans, stories, photos, dashboard, FAQs and footer columns. Hover stays in CSS `translate`; photo parallax uses `--py`. Counters use `data-count` and `data-dec`.

Plainsight retains a manual testimonial carousel, so the unused marquee branch was removed. Internal `#/` routes use the React hash router; section anchors use Lenis. Image listeners and font refresh are guarded/cleaned up on route changes. CSS has no legacy reveal classes or entrance keyframes.
