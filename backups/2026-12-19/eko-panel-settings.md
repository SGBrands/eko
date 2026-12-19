# Live eko management panel, before NOMI (read Dec 19, 2026)

Panel: manage.useeko.com > Styling & Branding. Read only; nothing was changed.
Restore these values to roll eko back after the switch.

## Brand
- Brand color: #424245
- Builder navigation: Light
- AI icon: Symbol
- Logos: eko's (unchanged)

## Platform skin
- Navigation bar: font **DM Sans**; background #ffffff; text #000000; logo background #ffffff; New layout off; Icons on navigation buttons off; Quick links on
- Builder layout: Controls over the page; Edge to edge
- Builder controls: Left; Square; background #ffffff; Iconset 2; icon color Dark
- Action bar: Top; background #ffffff; text #000000
- Popup windows: background #ffffff; text #000000; Full height; input fields Light; Squared
- Add Widget: background **#f8f8f8**; icons Light; Default
- CRM & Store: Plain header
- Dashboard: Layout 3; project area background #ffffff; text #000000; icons for navigation links on; No spacing

## Custom code (Custom admin markup, 483 lines)
Loading lines at the top (exact):
```
<link rel="stylesheet" href="https://use.typekit.net/xte8chx.css">
<!--<link href="https://content.app-sources.com/s/2024311481652785/uploads/buildercss/nomi-css-0898744.css" rel="stylesheet" />-->
<!--<link href="https://sgbrands.github.io/eko/ekobuilder.css" rel="stylesheet" />-->
<link href="https://sgbrands.github.io/eko/ekobuilder-tcwlook.css" rel="stylesheet" />
```
The rest is eko's own scripts (Add widget fix, Discard changes, On page load, Tooltips, "Block" to "Section", New menu, Tools, Dev mode, settings pages, a support widget with its client token, paragraph toolbar check). It is **not** copied here because this repository is public and one block holds a client token. It stays in the panel, and the go-live only edits the loading lines above.

Note: eko's scripts have the same sections as the test account's but different contents, so the go-live rehearsal must happen on eko itself.
