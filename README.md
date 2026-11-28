# eko / NOMI admin theme

CSS that styles the eko admin (a Simvoly white-label) on its way to the NOMI rebrand. Served by GitHub Pages and loaded from the management panel:
**manage.useeko.com > Styling & Branding > Custom code > Custom admin markup**.

## Files

| File | Status | URL |
| --- | --- | --- |
| `nomi.min.css` | **The file the panel loads.** Minified build of `nomi.css` (294 KB, 45 KB gzipped). | `https://sgbrands.github.io/eko/nomi.min.css` |
| `nomi.css` | **Source to edit.** NOMI colors on top of the Sept 2026 TCW-look file. Rebuild `nomi.min.css` after every change. | `https://sgbrands.github.io/eko/nomi.css` |
| `ekobuilder-tcwlook.css` | **Live today.** Stays here until eko switches to `nomi.css`, then it is removed (a copy is in `backups/`). | `https://sgbrands.github.io/eko/ekobuilder-tcwlook.css` |
| `ekobuilder.css` | Not loaded (commented out in the panel). Removed after the switch; copy in `backups/`. | |
| `backups/` | Frozen copies, never loaded: `ekobuilder-backup-2026-09-05.css`, `ekobuilder-tcwlook-backup-2026-09-05.css`, and `thecontentwellbuilder-backup-2026-09-05.css` from the old `thecontentwell` repo. | |

## Rules
- Edit `nomi.css`, then rebuild the minified file with a comment-and-whitespace-only minifier (`python3 tools/minify.py nomi.css nomi.min.css`). Do not use minifiers that rewrite declarations: csso broke the builder in testing.
- Prefer a Platform skin setting over CSS whenever the panel can do it. Every rule we don't write is faster.
- No `@import` in the CSS. Fonts come from the panel's font setting.
- Change colors and fonts only in the NOMI token block at the end of `nomi.css`.
- Test on the thecontentwell.com account before changing the eko panel link.
- To roll back: point the panel link back to `ekobuilder-tcwlook.css` (or a file in `backups/`).

Design system: https://claude.ai/artifact/Vn4Rxy7kYVKtSZbMxyLdRE
