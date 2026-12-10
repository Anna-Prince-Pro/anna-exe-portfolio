# ANNA.EXE — Developer Portfolio

Static personal engineering portfolio for **Anna Maria Prince** (`ANNA.EXE`). Zero build step, zero npm dependencies, fully Vercel-ready.

## Architecture
- `index.html` — Semantic HTML5 structure, Open Graph metadata, Google Fonts (`Space Grotesk`, `Instrument Serif`, `IBM Plex Sans`, `JetBrains Mono`), responsive navigation, and `Ctrl/⌘ K` command palette.
- `style.css` — Editorial dark carbon design system (`:root` design tokens, asymmetrical layouts, responsive breakpoints, and `prefers-reduced-motion` support).
- `data.js` — Single source of truth (`window.SITE`) for projects, verified `gem5` CSV datasets, experience, honors, lab domains/notebook entries, archive, and contact links.
- `diagrams.js` — Vanilla SVG generators for the interactive DevFlow 3-tier container architecture diagram and the `gem5` empirical latency/throughput chart + 8×8 `Mesh_XY` schematic.
- `app.js` — Modular DOM rendering, keyboard-accessible project tabs, honors category filter, interactive Lab systems graph, scroll spy, copy-email action, and command palette.

## Updating Content
Edit `data.js` to add:
- **Future internships / roles**: Append an entry to `window.SITE.experience`.
- **Awards / hackathons**: Append an entry to `window.SITE.honors` (`kind`: `"award"`, `"recognition"`, `"program"`, or `"hackathon"`).
- **Projects / Lab experiments**: Append to `window.SITE.projects` or `window.SITE.labEntries`.
- **Archive & writing**: Append to `window.SITE.archive`.

## Run Locally
```bash
python -m http.server 8000
# or
npx serve .
```
Then open `http://localhost:8000`.

## Deployment (Vercel)
Static site — Framework preset: **Other**, Build command: *none*, Output directory: `.` (root).
