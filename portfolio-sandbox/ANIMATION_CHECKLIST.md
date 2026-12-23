# Animation checklist
Status: glass-layout refresh implemented and smoke-tested in Chromium across all six pages. Section worlds use distinct palettes and atmospheric backgrounds; reduced-motion and reduced-transparency preferences are respected.
| # | Animation | File | Test |
|---|---|---|---|
| 1 | Skeleton shimmer | css `.sk`, `.about-skeleton`; js/main.js | Verified (About content loads and project cards render) |
| 2 | Venom button | css `.venom` | Verified (hover interaction) |
| 3 | Image accordion | css `.acc`, skills.html | Verified (mouse/keyboard buttons and active panel) |
| 4 | Share bloom | js/main.js, css `.bloom` | Verified (opens website-link share options) |
| 5 | Eclipse theme switch | css `#th`, js/main.js | Verified (switches and persists) |
| 6 | Walkthrough zoom | js/main.js, css `.walk` | Verified (zooms through project cards) |
| 7 | Scroll progress | js/animations.js | Verified (tracks scroll position) |
| 8 | Magnetic hover | js/animations.js | Verified (desktop CTAs and project cards) |
| 9 | Staggered text reveal | js/animations.js | Verified (word spans reveal on entry) |
| 10 | Interactive terminal | js/terminal.js (index.html) | Verified (`help` command) |
| 11 | Particle background | js/animations.js | Verified (canvas adapts to viewport and section accent) |
Poetry page: five supplied poems are transcribed as selectable text on antique-paper sheets with a handwriting font.
Homepage cinematic arrival (css/cinematic.css, js/animations.js): original light shards converge on an illustrated focal character before the staggered name and CTAs reveal; pointer parallax and reduced-motion support included.
