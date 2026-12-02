# Obsidia redesign

The redesign follows the supplied v01 plan. Original implementation files remain in place; overwritten entry files are backed up with `.old` suffixes.

## Sections and motion
- Hero: 1.7 second first-session curtain, teal sweep, original SVG facet opacity sequence, image wipe and staggered hero build.
- Spec band: velocity-responsive horizontal specification loop.
- Services: staggered lateral spec rows and growing measurement ticks.
- Packages: polygon cut reveals and restrained pointer-driven 3D tilt.
- Before / after: one automatic range sweep to 72%; keyboard-operable manual range thereafter.
- Process: drawing horizontal light line and sequential stage reveals. Vertical track on mobile.
- Studio: independent light-bar photo wipes and offset card settlement.
- Numbers: scroll-triggered count-up, with real treatment warranty and application data.
- Brand world: staggered image gallery settlement, all six supplied mockups.
- Aftercare: vertical image reveal and staggered care disclosures.
- Booking: fields line up from the right, existing treatments and local storage booking retained.
- Footer: original logo, brand kit route and Design by Saqib Kamal.

Local patterns in components/ui/index.jsx: Card3D (Aceternity), SplitText and ScrollVelocity (React Bits), NumberTicker (Magic UI), StackedCards (Skiper), NavUnderline and ShuffleText (Hover.dev), PressedButton (Uiverse). No external component library source is fetched at runtime.

GSAP contexts own hidden states and clean up on route changes. SplitText observes its visible wrapper. Reduced-motion disables entrance effects, marquee, counting, tilt, shuffle and smooth scrolling. The Vite static shell preserves readable content without the client bundle.

Validation: production Vite build passed. Browser preview host unavailable in this environment, so viewport screenshots and in-animation visual checks remain unverified. CSS has dedicated mobile stacking, clipped section overflow and desktop 100svh minimums. No deployment performed.
