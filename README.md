# Narayan Shrestha — Portfolio website

A static, no-build website for Cloudflare Pages.

## Deploy
Upload/commit the contents of this folder to the root of the GitHub repository connected to Cloudflare Pages. Keep the existing `data/`, `layers/`, `images/`, `cv/`, `resources/`, and `projects/` directories in place; they are not included in this redesign package.

## Main files
- `index.html` — page structure and navigation
- `styles.css` — main responsive design system
- `theme.css` — dark/light theme overrides
- `config.js` — name, role, contact details and site profile settings
- `content.js` — project/resource catalog, map layers and About Me content
- `app.js` — Leaflet map and hydropower data explorer
- `site.js` — project/resource libraries, dialogs and navigation
- `extras.js` — theme switch, profile rendering and map tools
- `viewer.html` — lightweight PDF preview

## Notes
- Fonts: Manrope, DM Sans and DM Mono from Google Fonts, with system fallbacks.
- Map and optional spatial-file parsing libraries are loaded from public CDNs.
- The site works without a build step and is designed for Cloudflare Pages.
- Keep file and folder names case-sensitive.
- Before publishing, verify that all existing data and project folders are still present in the repository.
