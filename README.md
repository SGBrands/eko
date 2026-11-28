# eko / NOMI admin theme

CSS that styles the eko admin (a Simvoly white-label) on its way to the NOMI rebrand. Served by GitHub Pages and loaded from the management panel:
**manage.useeko.com > Styling & Branding > Custom code > Custom admin markup**.

## Files

| File | Status | URL |
| --- | --- | --- |
| `nomi.css` | **New NOMI theme.** Step 1: NOMI colors and fonts on top of the Sept 2026 TCW-look file. | `https://sgbrands.github.io/eko/nomi.css` |
| `ekobuilder-tcwlook.css` | **Live today.** Stays here until eko switches to `nomi.css`, then it is removed (a copy is in `backups/`). | `https://sgbrands.github.io/eko/ekobuilder-tcwlook.css` |
| `ekobuilder.css` | Not loaded (commented out in the panel). Removed after the switch; copy in `backups/`. | |
| `backups/` | Frozen copies, never loaded: `ekobuilder-backup-2026-09-05.css`, `ekobuilder-tcwlook-backup-2026-09-05.css`, and `thecontentwellbuilder-backup-2026-09-05.css` from the old `thecontentwell` repo. | |

## Rules
- Change colors and fonts only in the NOMI token block at the end of `nomi.css`.
- Test on the thecontentwell.com account before changing the eko panel link.
- To roll back: point the panel link back to `ekobuilder-tcwlook.css` (or a file in `backups/`).

Design system: https://claude.ai/artifact/Vn4Rxy7kYVKtSZbMxyLdRE
