# Personal Engineering & GIS Website

A static, responsive personal portfolio and Nepal hydropower GIS explorer. Built with HTML, CSS, vanilla JavaScript and Leaflet. No paid backend or build process required.

## Customize first
Edit `config.js`:
- `name`, `initials`, `role`, `tagline`
- `email`, `phone`, `linkedin`, `github`
- `about`, `location`

Also update the page title and any biography/project copy in `index.html` to reflect only your verified professional history. Replace the three sample discipline cards with actual projects when ready.

## Run locally
Open this folder in VS Code and use the Live Server extension, or run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Deploy to Cloudflare Pages (free static hosting)
1. Create a GitHub account and a new public or private repository.
2. Upload the contents of this folder to the repository root (not the containing parent folder).
3. In Cloudflare Dashboard, go to Workers & Pages > Create > Pages > Connect to Git.
4. Select the repository.
5. Framework preset: None. Build command: leave blank. Build output directory: `/` (or `.` if the UI requires it).
6. Deploy. Cloudflare provides a `*.pages.dev` address.
7. For a custom domain, add it in the Pages project settings and follow Cloudflare's DNS instructions. Domain registration may cost money.

Alternative: use Cloudflare Pages Direct Upload and upload the folder or a ZIP through the dashboard.

## GIS dataset and limitations
- 1,712 hydropower project records from the user-provided HydroMap Nepal HAR capture.
- District, province and protected-area geometries from the captured KML.
- Project polygons are rectangles derived from `lat1`, `lat2`, `lon1`, `lon2` extents in the captured JSON. They are NOT surveyed, cadastral, licence-area or engineering boundaries.
- Not included because not present in the HAR: river network, basin/sub-basin, local-level boundaries, solar projects, GLOF events and dangerous glacial lakes.
- CSV, KML, KMZ and README source notes are in `data/`.
- Map basemap uses OpenStreetMap tiles and requires internet access. Leaflet and Google Fonts are loaded from public CDNs; the libraries are open source but external services have their own terms/availability.
- Attribute data may be incomplete or outdated. Verify with official data sources before professional, legal or engineering use.

## Privacy
Do not publish personal contact details or sensitive project documents unless you intend them to be public.
