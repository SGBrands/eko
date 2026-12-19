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
VERSION = the short commit id of the release. Then the three panel changes listed in `tcw-panel-settings.md`.
