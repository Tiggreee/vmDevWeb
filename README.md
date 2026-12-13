# vmDev Web

![CI](https://github.com/Tiggreee/vmDevWeb/actions/workflows/ci.yml/badge.svg)

Portfolio of Victor Salgado (vmDev), full stack developer.

Live site: https://www.vmdev.lat/

## Stack
- Frontend: HTML, CSS and vanilla JavaScript, no build step
- Contact: one serverless function (`api/contact.js`), PostgreSQL, email notice

## Features
- English and Spanish on one page, plus a hardware write-up in English
- Client-side models of a stock invariant and of SAML assertion checks
- Contact form with spam honeypot; if the API does not answer, it opens the visitor's mail app
- Search metadata: canonical URLs, sitemap, structured data and social card

## Project structure
- `index.html`, `styles.css`, `main.js`: the page
- `testing/`: hardware write-up
- `api/`: contact function and health check ([details](api/README.md))
- `test/`: validation tests for the contact function
- `assets/`: fonts and images

## Local development
```bash
python -m http.server 5173
npm install
npm run check
npm test
```

## Quality
CI (`.github/workflows/ci.yml`) runs the syntax checks on every push and pull request to `main`, and the API tests on push.
