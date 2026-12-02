# Plan To Plate redesign

The active page is in `components/Redesign.jsx`, with styles in `redesign.css`. Original components and stylesheet files remain available. Replaced App, index and BrandKit sources have `.old` copies.

## Sections and motion

1. Hero: logo settles, photograph wipes in and seven paper day cards slide into their row. Intro finishes within 1.1 seconds. Three meals rotate between weekday slots every 3.8 seconds. A visible pause button stops the loop.
2. Ingredient band: thin continuous marquee, paused on hover and disabled for reduced motion.
3. How it works: pick, plan, cook steps rise in sequence with supplied mockups.
4. Planner: days fill in sequence, followed by the shopping list ticks. Select any day and change its dinner. Add it to My week for the saved list and download.
5. Recipes: index cards deal from the side with a small rotation. Filters, recipe details and add-to-week controls remain active. Pointer movement gently tilts cards.
6. Cupboard swaps: cards turn into view, then flip individually on click or keyboard activation.
7. Benefits and kitchen notes: cooking photograph reveals vertically, benefit checks appear in sequence.
8. Pricing: three plans, with only the middle card dark. Price counts up when visible; monthly/yearly toggle updates the number. Third card is household setup, without an invented paid tier.
9. FAQ: rows slide in separately; native details controls expand answers.
10. Closing: supplied mockups settle into a card stack. Footer retains the brand kit route and Design by Saqib Kamal.

## Local library pattern recreations

`components/ui/patterns.jsx` contains React Bits-style SplitText, Magic UI-style NumberTicker and Marquee, Aceternity-style Card3D, Skiper-style StackedCards, Hover.dev-style NavUnderline, and Uiverse-style PressedButton. These are original local implementations of the requested interaction patterns, not copied library distributions.

GSAP and ScrollTrigger own entrance animations, scoped through gsap.context with cleanup. Motion/react handles live meal transitions, swap interactions and the stacked-card viewport state. Visible wrappers own SplitText and whileInView observation. Content is visible before JavaScript; entrance hiding happens inside the scoped animation setup. Reduced motion skips entrances, continuous movement, flips and tilt.

## Verification

- `npx --no-install vite build`: passed.
- New source: checked for em dashes, replacement characters and gradient declarations; none found.
- Responsive rules: 390px stacked layout, desktop sections at least 100svh, 1600px maximum container and larger typography from 1700px upward. Every section clips horizontal overflow.
- CTA ink uses #151515 against approved Paprika for readable small text. Olive and muted body text were checked against Cream.
- Browser QA at 390/1440/1920 and animation overlap checks remain unverified: browser host unavailable and native Chrome access denied by the environment.
- Motion 11.18.2 and its dependency packages were recovered from the installed dawnkeep sibling checkout after the registry install was blocked. package.json and package-lock.json declare the dependency for normal future installs.
