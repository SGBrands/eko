# eko / NOMI admin theme

CSS and a small script that style the eko admin (a Simvoly white-label) on its way to the NOMI rebrand. Served by GitHub Pages and loaded from the management panel:
**manage.useeko.com > Styling & Branding > Custom code > Custom admin markup**.

## Direction (Nov 28, 2026)
eko's own CSS stays the base. NOMI is a thin layer on top: a black icon rail on the left, a white top bar, cream page background, and each page restyled to match the approved mockups, one page at a time.

## Files

| File | Status |
| --- | --- |
| `ekobuilder-tcwlook.css` | **Live on eko today.** Don't edit; it is replaced by `eko.min.css` when the panel link changes. |
| `eko.css` | **eko's CSS, cleaned.** Same look, verified in the browser (identical computed styles on Dashboard, Contacts and the builder, about 12,000 elements). Removed: 51 declarations that a later rule with the same selector always overrides, 22 empty rules, 1 duplicate, and commented-out code. Section headings kept. Edit this file from now on. |
| `eko.min.css` | Minified `eko.css`: what the panel should load. 45 KB gzipped (was 51 KB). |
| `src/shell.css` | NOMI layer: black icon rail, white top bar, cream background, shared pill buttons. |
| `src/page-*.css` | NOMI layer, one file per page (`page-builder.css` first). |
| `preview/` | Test copies used in a browser tab only. Not loaded by any account. `preview/v2/` is the current shell + pages. |
| `nomi.css`, `nomi.min.css` | Earlier full-recolor attempt. Loaded only by the thecontentwell.com test account. Retired once the v2 layer is on that account. |
| `ekobuilder.css` | Not loaded (commented out in the panel). |
| `backups/` | Frozen copies, never loaded. |
| `tools/` | `clean_css.py` (safe cleanup), `minify.py` (comments and whitespace only). |

## Rules
- Edit `eko.css` for eko fixes and `src/` for NOMI design. Rebuild minified files with `python3 tools/minify.py in.css out.min.css`. Never use minifiers that rewrite declarations: csso broke the builder in testing.
- Prefer a Platform skin setting over CSS whenever the panel can do it.
- No `@import` in the CSS.
- Test on the thecontentwell.com account before changing the eko panel link.
- To roll back: point the panel link back to `ekobuilder-tcwlook.css` (or a file in `backups/`).

Design system: https://claude.ai/artifact/Vn4Rxy7kYVKtSZbMxyLdRE
