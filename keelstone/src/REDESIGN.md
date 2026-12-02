# Keelstone redesign

## Sections and motion
- Hero: once-per-session 1.8 second navy intro, drawing keel line, settling original parent logo and rising brand bars. Hero text, artwork and quote card build in sequence.
- Trust: animated 48h target, 4.8/5 experience target and illustrative $25,000 payment. Existing qualifications retained; no invented company history or results.
- Products: four original sub-brand marks and lockups, solid brand panels, individual upward arrivals and desktop sticky stack. Mobile panels flow vertically.
- Compare: existing keyboard-accessible product tabs and real comparison guidance; rows fill from the left.
- Why: three numbered blocks, quiet stacked card offsets and upward arrivals.
- Claims: three existing steps, scroll-drawn connecting line and sequenced step numbers. Claim preview opens the existing native dialog.
- App: phone composition containing policy mockup, original app-icons mockup and horizontal clip wipes. All images retain their aspect ratio.
- FAQ: existing policy questions and answers in native details accordions, with lateral arrivals.
- Final quote: navy section, subtle heading reveal and settling form fields. Existing ZIP validation, quote preview and shortlist save retained.
- Footer: original logo family arrives, Brand kit route, Design by Saqib Kamal credit.
- Brand kit: original family artwork, full palette, Outfit specimen, app-icons.png, policy.png, social.png and stationery.png.

## Local library patterns
`src/components/ui/BrandMotion.jsx`: SplitText (React Bits), NumberTicker (Magic UI), StickyStack (Aceternity), StackedCards (Skiper), NavUnderline (Hover.dev), PressedButton (Uiverse), and motion/react Settle.

GSAP context owns and reverts hidden animation states. SplitText observes its visible heading wrapper. Reduced motion bypasses GSAP reveals and intro, disables transitions and releases sticky panels. No CSS hides page content before JavaScript. A readable noscript fallback is included.

## Verification
Production command: npx --no-install vite build.
Browser preview host was unavailable in this session. Responsive CSS was reviewed for 390, 1440 and 1920 widths, but screenshots and live animation overlap checks could not be completed.
Original App.jsx, styles.css and index.html retained with .old suffixes. Other existing components retained.
