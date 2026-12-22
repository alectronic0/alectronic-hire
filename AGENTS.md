# alectronic-hire

Static portfolio and CV site served at hire.alec.today via GitHub Pages.

## Stack
- Vanilla HTML, CSS and JS, no build step locally. Self-hosted Archivo font. Native `<dialog>` for the pay dialog, with a `#pay` deep link.
- Client-side MVC: `js/content.js` (`window.CONTENT`, all copy and HTML templates), `js/app.js` (render, CV menu, pay dialog and chart), `js/cookie.js` (CookieConsent library plus config; `app.js` injects the settings button). `index.html` and `404.html` are thin shells.

## Layout
- `index.html`, `404.html`: shells with `<main id="main-content" data-page="...">`. No hardcoded copy.
- `js/`, `css/style.css`, `assets/` (fonts, logo, project and tech images), `scripts/prerender.js`.
- `.github/workflows/deploy.yml` (deploy) and `lighthouse.yml` (Lighthouse CI on push and PRs).
- `CNAME`, `sitemap.xml`, `robots.txt`, `manifest.json`, `.well-known/security.txt`.

## Commands
- Preview locally: `python3 -m http.server` in the repo root, then open `localhost:8000`.
- There is no test suite or local build. CI on push to `main` runs: `npm install puppeteer`, `node scripts/prerender.js` (overwrites `index.html` in CI only), terser and clean-css minify, asset versioning, sitemap date bump, Lighthouse, Pages deploy.
- Do not run the prerender or minify steps in the working tree and commit the result.

## Gotchas
- Footer template lives in `content.js` under the key `'footer'` as a template-literal HTML string.
- Prerender and runtime both run `app.js`, so every insert must be guarded (check before inserting).
- `compensation` in `content.js` is data, not HTML; the pay dialog is built on first open, which keeps pay figures out of the prerendered HTML and search snippets. Update its `updated` field whenever figures change. The figures are still public in `content.js`.
- 404 page picks from the `not_found_data` array in `content.js`.
- CI stamps CSS and JS links with `?v=<commit>`. JS, CSS and images are cached for up to an hour at the CDN, HTML is not. Check the plain URL live, as `?v=` bypasses the cache.
- `.shots` images use their width and height attributes, so the `.before-after` 4:3 rule is scoped to `:not(.shots)`.
- Images: crops must exclude third-party addresses, location names, status bars and internal URLs. Inspect each changed image before pushing; text scans cannot see them.
- This repo is public and history is permanent: never commit personal data, credentials or unredacted screenshots.

## Conventions
- Personal project: work on `main`, no branches or PRs.
- Content changes go in `content.js`, not the HTML files.
- British English, no em or en dashes in site copy.
