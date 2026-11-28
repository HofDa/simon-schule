# Trias Schule

Bilingual landing page for Trias Schule (DE/IT), built with Astro and deployed as a static site to GitHub Pages.

## Local development

Use Node.js 24 LTS (`.nvmrc`) so local development matches GitHub Actions.

```sh
npm ci
npm run dev
```

The live page has no inquiry form (removed in November 2026 at Trias's request). Every "Projekt anfragen" link leads to Simon Brugger's direct line in the contact section: a `tel:` link and a prepared `mailto:` whose subject carries the topic chosen on the page. `PUBLIC_INQUIRY_ENDPOINT` (Formspree) is only read by the older, unpublished page variants and can stay empty.

## Build

```sh
npm run build
npm run test:seo
npm run preview
```

## Deployment

The Actions workflow defaults to `https://hofda.github.io/simon-schule/`. If the site moves to `trias-schule.it`, connect the domain in GitHub Pages settings and DNS, and set the repository Actions variable `SITE_URL` to `https://trias-schule.it`. The workflow then defaults to `BASE_PATH=/`. Set `BASE_PATH` explicitly for deployments under a subdirectory.

The workflow runs Astro diagnostics and the layout tests before building, then checks the generated SEO metadata with the same `SITE_URL` and `BASE_PATH`.
