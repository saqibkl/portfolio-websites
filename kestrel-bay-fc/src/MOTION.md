# Kestrel Bay motion

GSAP and ScrollTrigger are wired through useScrollMotion in App. Initial hiding happens only in layout effects. Reduced motion skips all choreography and parallax. Contexts revert on route changes and preference changes. Scroll reveals start at top 75% and run once.

- Intro: navy crest scale, club line, orange wipe, hero eyebrow, headline words, copy, link, scoreboard, flipping countdown cells, header last. Completes in 2.2 seconds.
- Fixtures: heading words rise, eyebrow and board labels fade, stadium columns flip down with 0.1 second offsets.
- Squad: heading rise, filter fade, shirt cards deal upward with rotation, including filtered results.
- Kit: image panel scales from 0.92 behind a wipe; image itself settles from 1.08; builder preview and fields stagger.
- Tickets: ticket stubs wipe in from alternating sides with rotation and stagger.
- Club: each grid block wipes open, photographs wipe and settle, subtle 20px parallax travel.
- Shop: scarf banner slides in; products stagger upward; images wipe and settle.
- Guide: SVG pitch outlines draw through stroke dash offsets, gates pop in, steps and FAQ rows rise.
- Final CTA: scarf bands cross the section, heading words punch upward, supporting text and button enter.
- Brand page: heading words, palette, crest and gallery reveal.

Images keep their existing object-fit rules. Hero and image frames clip overscan; sections retain overflow-x: clip. Existing basket, navigation, builder, squad filters, ticker pause, magnetic buttons and tilt interactions remain.

Validation: production Vite build and existing route/asset verification pass. Browser viewport and interaction checks were not available in this session.
