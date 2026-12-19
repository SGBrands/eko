# eko go-live lines (Jan 1, 2027)

In manage.useeko.com > Styling & Branding > Custom code > Custom admin markup, replace
```
<link href="https://sgbrands.github.io/eko/ekobuilder-tcwlook.css" rel="stylesheet" />
```
with
```
<!-- NOMI redesign, live Jan 1 2027. Roll back: delete the 4 lines below and uncomment the tcwlook line -->
<link rel="stylesheet" href="https://sgbrands.github.io/eko/live/nomi-base.css?v=VERSION" />
<link rel="stylesheet" href="https://sgbrands.github.io/eko/live/nomi-design.css?v=VERSION" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Spline+Sans+Mono:wght@400;500;600&display=swap" />
<script src="https://sgbrands.github.io/eko/live/nomi.js?v=VERSION" defer></script>
<!--<link href="https://sgbrands.github.io/eko/ekobuilder-tcwlook.css" rel="stylesheet" />-->
```
VERSION = the short commit id of the release. Also comment out eko's Adobe Fonts line (`use.typekit.net/xte8chx.css`): it loads a second Archivo that overrides NOMI's regular and bold weights. The test account never loaded it.

Then the three panel changes listed in `tcw-panel-settings.md`.

## Hidden preview (Dec 19 to Jan 1)
Right under the `ekobuilder-tcwlook.css` line, eko's markup has:
```
<script src="https://sgbrands.github.io/eko/live/nomi-preview.js"></script>
```
It does nothing unless a browser turned preview on (`#nomi-preview-on`). On Jan 1, delete this line together with the tcwlook line and add the live/ lines above.
