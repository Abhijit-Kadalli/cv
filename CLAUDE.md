# CLAUDE.md

This file provides guidance when working with code in this repository.

## Project Overview

Personal CV site for Abhijit Kadalli, hosted on GitHub Pages at https://abhijit-kadalli.github.io/cv/.

## Architecture

- Next.js App Router with `output: 'export'`
- `basePath: '/cv'` in `next.config.ts`
- GitHub Pages serves the `docs/` folder from `main`
- Content is centralized in `lib/content.ts`
- Styling is in `app/globals.css`

## Path Handling

All routes and assets must remain compatible with the `/cv/` Pages subpath. Do not remove `basePath`.

## Deployment

1. `npm run build` produces `out/` and copies it to `docs/`
2. Commit `docs/` with source changes
3. Merging to `main` publishes https://abhijit-kadalli.github.io/cv/

## Content Rules

Use the current resume as the source of truth for summary, experience, education, skills, recognition, and contact links. Do not invent metrics, dates, roles, or publications.
