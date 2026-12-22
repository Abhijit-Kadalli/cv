# Abhijit Kadalli — CV

Personal site for Abhijit Kadalli: Neuro AI / BCI and machine learning R&D.

Live site: https://abhijit-kadalli.github.io/cv/

## Stack

- Next.js App Router with static export
- TypeScript
- GitHub Pages (`main` branch, `/docs`)

The app is built with `basePath: '/cv'` so asset URLs resolve on the project Pages site.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000/cv

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

`npm run build` writes the static export to `out/` and copies it to `docs/` for GitHub Pages.

## Content

Factual copy lives in `lib/content.ts`. Keep dates, metrics, roles, and links aligned with the current resume.
