# alectronic-hire

Static portfolio and CV site served at hire.alec.today via GitHub Pages.

## Stack
- Vanilla HTML, CSS and JS, no build step locally. Self-hosted Bricolage Grotesque and Atkinson Hyperlegible fonts (licence in `assets/fonts/OFL.txt`).
- Client-side MVC: `js/content.js` (`window.CONTENT`: data at the top, templates below it), `js/app.js` (render, status, pay, basket ticks, Before and After, image zoom, print), `js/cookie.js` (CookieConsent library plus config; the settings button is in the footer). `index.html` and `404.html` are thin shells.

## Job-seeking status
- `const status` near the top of `js/content.js` is the only value to edit: `'off'`, `'amber'` or `'green'`. It sets the light, its label, the hero sentence and the first line of the pay section, on the home page and the 404 page.
- The wording for each value is in `statuses`. No other copy, metadata, structured data or image may say whether Alec is looking.

## Layout
- `index.html`, `404.html`: shells with `<body data-page="...">`. Only metadata is hardcoded. `404.html` uses root-relative paths because it is served at any depth.
- Home page order: `hero`, `next` (the basket, a sticky side column on wide screens), then `MAIN_SECTIONS` in `app.js`. A new section needs its key adding there.
- Old links still work: `#timeline` and `#skills` are empty anchors inside the history and CV sections.
- `js/`, `css/style.css`, `assets/` (fonts, logo, project and tech images), `scripts/prerender.js`.
- `.github/workflows/deploy.yml` (deploy) and `lighthouse.yml` (Lighthouse CI on push and PRs).
- `CNAME`, `sitemap.xml`, `robots.txt`, `manifest.json`, `.well-known/security.txt`.

## Commands
- Preview locally: `python3 -m http.server` in the repo root, then open `localhost:8000`.
- There is no test suite or local build. CI on push to `main` runs: `npm install puppeteer`, `node scripts/prerender.js` (overwrites `index.html` in CI only), terser and clean-css minify, asset versioning, sitemap date bump, Lighthouse, Pages deploy.
- Do not run the prerender or minify steps in the working tree and commit the result.

## Gotchas
- Prerender and runtime both run `app.js`. `renderPage` inserts the whole page once, only if `#main-content` is missing. Every other setup function must only fill or replace, never append.
- Pay figures: elements marked `data-pay` are emptied by `scripts/prerender.js` and filled by `app.js`, and carry `data-nosnippet`. This keeps the figures out of the prerendered HTML and search snippets. They are still public in `content.js`. Update `compensation.updated` whenever they change.
- Published pay is target pay, must-haves, notice and the now and next table (`compensation.comparison`). The "now" side may only repeat benefits Deliveroo itself publishes, such as on its careers site or in current UK engineering job adverts, plus notice. Each one needs its source URL and the date checked in `compensation`. If a benefit is not published, leave it out.
- Never add current or past salary, total pay, bonus, personal pension contributions, equity grants, any other personal term or internal performance figures, in copy, data, comments or this file. Staff pay and benefits that are not public are confidential.
- `css/style.css` line 1 is the minified CookieConsent CSS. The site's own styles start on line 2.
- CookieConsent 3.0.1 has `onFirstConsent`, `onConsent` and `onChange`. It ignores any other callback name, including `onAccept`.
- 404 page picks from the `not_found_data` array in `content.js`.
- CI stamps the CSS link and the three JS links with `?v=<commit>`. The `sed` in `deploy.yml` matches those exact paths, with or without a leading slash, so a new CSS or JS file would go out unstamped. JS, CSS and images are cached for up to an hour at the CDN, HTML is not. Check the plain URL live, as `?v=` bypasses the cache.
- `assets/og-image.jpg` is a static 1200x630 picture of the design. Keep pay and job-seeking status out of it.
- Company and tech logos belong to their owners and are used unaltered. Monzo and Octopus Energy need the ownership line under the footer (`marks`).
- Images: crops must exclude third-party addresses, location names, status bars and internal URLs. Inspect each changed image before pushing; text scans cannot see them.
- This repo is public and history is permanent: never commit personal data, credentials or unredacted screenshots.

- Icons: `assets/icons.svg` holds only the Phosphor duotone symbols in use (MIT, `assets/icons-LICENSE.txt`), shared with the date site. Use them through `icon(name)` in `content.js`.
- `guide` in `content.js` lists every section with its anchor. Add new sections there too.

## Conventions
- Personal project: work on `main`, no branches or PRs.
- Content changes go in `content.js`, not the HTML files.
- British English, no em or en dashes in site copy.
