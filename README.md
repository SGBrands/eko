# eko / NOMI admin theme

The NOMI redesign of the eko admin (a Simvoly white-label). Served by GitHub Pages and loaded from **manage.useeko.com > Styling & Branding > Custom code > Custom admin markup**.

eko is the only app this repository serves. The thecontentwell.com test account closed on Dec 23, 2026; its repository (SGBrands/thecontentwell) is archived, read-only.

## What eko loads

| Today | From launch (go-live steps in `backups/2026-12-19/go-live.md`) |
| --- | --- |
| `ekobuilder-tcwlook.css`: eko's current look, for every customer | `live/nomi-base.css`, `live/nomi-design.css`, `live/nomi.js` |
| `live/nomi-preview.js`: does nothing unless a browser opted in with `#nomi-preview-on` (turn off with `#nomi-preview-off`); then it shows the redesign in that browser only | removed |

So all work is tested on live eko through the hidden preview. Customers see nothing until the panel lines change.

## Folders

| Folder or file | What it holds |
| --- | --- |
| `live/` | What eko loads. Built, never edited by hand (except `nomi-preview.js`). |
| `src/a/tokens.css` | Brand tokens: colors, gradients, type, sizes. |
| `src/components/*.css` | The redesign, by area (sidebar, tables, editor, dashboard, system-wide rules). |
| `src/a/nomi.js` | The NOMI script (source). |
| `src/a/nomi.css` | Built, readable copy of the redesign, for review. |
| `eko.css` | eko's own CSS, cleaned (same look, ~12,000 elements compared). Source of `live/nomi-base.css`. |
| `ekobuilder-tcwlook.css` | **Live on eko until launch. Don't edit.** One week after launch it moves to `backups/2027-01-01/`. |
| `ekobuilder.css` | eko's older look, commented out in the panel. Kept as a fallback. |
| `backups/<date>/` | Frozen copies and panel records, never loaded. |
| `archive/` | Retired experiments, never loaded: `first-recolor/`, `previews/`. |
| `tools/` | `build.py` (the build), `build_a.py`, `minify.py`, `clean_css.py`, audit scripts. |

## Build and publish

```
python3 tools/build.py
git add -A && git commit -m "..." && git pull --rebase && git push
```

GitHub Pages updates in about a minute. The preview loads `live/` with a cache key that changes every 10 minutes.

## Rules
- Edit `src/` for the redesign and `eko.css` for eko fixes. Never edit `live/` by hand.
- No `:has()` in the shipped CSS: it froze the editor. `build.py` refuses to finish if one slips in.
- `minify.py` only strips comments and whitespace. Never use minifiers that rewrite declarations: csso broke the builder in testing.
- Prefer a Platform skin setting over CSS whenever the panel can do it.
- No `@import` in the CSS.
- Pull before you push: more than one person commits here.
- Roll back after launch: put the `ekobuilder-tcwlook.css` line back in the panel and remove the `live/` lines.

Design system: https://claude.ai/artifact/Vn4Rxy7kYVKtSZbMxyLdRE
