# Mossling woodland redesign

The page follows the approved plan in order. Supplied SVG brand assets are used without changes. Site typography uses Google Fonts Baloo 2 (600, 700, 800) and Lexend (400, 500, 600).

| Section | Motion |
| --- | --- |
| Hero | Paper hills rise in sequence, sprout grows, character peeks, copy settles. Timeline ends at 1.15 seconds. |
| Meet Mossling | Wooden sign swings, character clearing turns gently into place. |
| The app | Five selectable stacked screens rise with a clipping reveal from the hill. Restrained pointer tilt. |
| Learning | Pressed-leaf cards turn into place. Soft hover lift. |
| First walk | Word board settles into scale. Correct FERN answer grows the sprout. |
| For parents | Parent panel glides sideways. Word, round and acorn numbers count up. Screen-time slider updates sprout progress. |
| Plush and world | Woodland photo uncovers; plush frame settles with a small rotation. |
| Final clearing | Character rises at the end of the trail. |
| Whole trail | SVG stroke-dashoffset scrubs through the page. Signs reveal once at top 75%. A few leaves drift and layers have 25px parallax. |

Local patterns live in src/components/ui/woodland.jsx: React Bits inspired SplitText, Magic UI inspired NumberTicker, Aceternity inspired PhoneCard, Skiper inspired StackedScreens, Hover.dev inspired GentleHover and Uiverse inspired PressedButton. These are local implementations, not installed copies of those libraries.

SplitText observes its visible heading wrapper. Hidden states are created only in JavaScript and GSAP contexts revert during cleanup. Reduced motion disables entrances, tilt, drifting, counters and parallax. The HTML includes the entire server-rendered page in noscript so content remains readable without JavaScript.

Brand kit: #/brand. Store buttons disclose that the app is coming and link to the working local word demo. No fictional store listing or data submission.

Validation: npx --no-install vite build passes. Source checks cover required assets, section order, type, forbidden gradients/em dashes and SSR fallback. Browser host was unavailable and native Chrome access was denied, so visual checks at 390, 1440 and 1920 and animation-overlap verification remain outstanding.
