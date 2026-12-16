# vmDev Web

![CI](https://github.com/Tiggreee/vmDevWeb/actions/workflows/ci.yml/badge.svg)

Portfolio of Victor Salgado (vmDev), full stack developer.

Live site: https://www.vmdev.lat/

## Stack
- Frontend: HTML, CSS and vanilla JavaScript, no build step
- Hosting: GitHub Pages, no server side

## Features
- English and Spanish on one page, plus a hardware write-up in English
- Client-side models of a stock invariant and of SAML assertion checks
- Contact form that drafts the message in the visitor's mail app
- Search metadata: canonical URLs, sitemap, structured data and social card

## Project structure
- `index.html`, `styles.css`, `main.js`: the page
- `testing/`: hardware write-up
- `404.html`: not-found page
- `assets/`: fonts and images
- `docs/LICENCIAS-TERCEROS.md`: third-party licences and asset provenance (the MIT licence covers the code, not every asset)

## Local development
```bash
python -m http.server 5173
npm install
npm run check
```

## Quality
CI (`.github/workflows/ci.yml`) runs the syntax check on every push and pull request to `main`.
