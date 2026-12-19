# Test account (thecontentwell.com) management panel, with NOMI (read Dec 19, 2026)

Panel: manage.thecontentwell.com > Styling & Branding. Read only; nothing was changed.
This is the setup the NOMI redesign was built and checked on. The test account closes before Dec 23, 2026.

## Brand
- Brand color: #000000
- Builder navigation: Light
- AI icon: Symbol
- Logos: TCW

## Platform skin (differences from live eko in bold)
- Navigation bar: font **Archivo**; background #ffffff; text #000000; logo background #ffffff; New layout off; Icons on navigation buttons off; Quick links on
- Builder layout: Controls over the page; Edge to edge
- Builder controls: Left; Square; background #ffffff; Iconset 2; icon color Dark
- Action bar: Top; background #ffffff; text #000000
- Popup windows: background #ffffff; text #000000; Full height; input fields Light; Squared
- Add Widget: background **#ffffff**; icons Light; Default
- CRM & Store: Plain header
- Dashboard: Layout 3; project area background #ffffff; text #000000; icons for navigation links on; No spacing

## Custom code (Custom admin markup, 525 lines)
NOMI loading lines (exact, lines 3 to 7):
```
<!-- NOMI palette A, plum and violet (2026-11-28). To roll back: delete the 5 lines below ... -->
<link rel="stylesheet" href="https://sgbrands.github.io/eko/eko.min.css?v=e187ec5" />
<link rel="stylesheet" href="https://sgbrands.github.io/eko/src/a/nomi.min.css?v=e187ec5" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Spline+Sans+Mono:wght@400;500;600&display=swap" />
<script src="https://sgbrands.github.io/eko/src/a/nomi.js?v=e187ec5" defer></script>
```
The rest is TCW's own scripts (same sections as eko's, TCW contents), kept out of this public repository for the same reason as eko's.

## What eko needs from this for Jan 1, 2027
1. Replace the `ekobuilder-tcwlook.css` line with the `live/` files (see `go-live.md`).
2. Panel: Navigation bar font DM Sans → Archivo; Brand color #424245 → #000000; Add Widget background #f8f8f8 → #ffffff.
