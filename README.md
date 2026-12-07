# Brightside Dental — Astro Theme

A static Astro theme recreated from the six supplied Brightside Dental Web Archives.

## Requirements

- Node.js 22 LTS (the project is configured for Astro 7.3.5)
- npm

## Run locally

```bash
npm install
npm run dev
```

Astro prints the local development URL (normally `http://localhost:4321`).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in **`dist/`**. This project uses Astro's static output and does not require a Cloudflare adapter or server runtime.

## Cloudflare Pages

Connect the Git repository to Cloudflare Pages and use:

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 22 |

Or deploy the generated `dist/` folder with Wrangler Pages.

## Pages included

- `/` — Home
- `/services/` — Services & costs
- `/team/` — Our team
- `/patients/` — New patients, insurance & payment
- `/appointments/` — Appointment request
- `/contact/` — Contact & directions

The original page-specific HTML and the captured visual assets are retained locally under `src/content-pages/` and `public/`. The shared source stylesheet and interaction script are included in the project; no external runtime assets are required for the six pages.

## Markdown blog

Markdown posts live in `src/content/blog/`. The content collection expects:

```yaml
---
title: "Post title"
description: "Short summary"
pubDate: 2026-12-01
author: "Brightside Dental Team"
draft: false
---
```

- Blog listing: `/blog/`
- Individual posts: `/blog/<markdown-filename>/`

Add `.md` files to `src/content/blog/`. Draft posts are excluded from production pages.

## Editing the site

- Change the six original page contents in `src/content-pages/*.html`.
- Shared original styles are in `public/_astro/Layout.Dc463SiI.css`.
- Original page interaction logic is in `public/scripts/clinic.js`.
- Captured illustrations and portraits are in `public/img/`.
- Optional Markdown blog styling is in `src/styles/blog.css`.

## Notes

The supplied site is a fictional dental-practice design and includes placeholder practice information. Replace the sample contact details, business hours, insurance plans, prices and appointment workflow before using it for a real clinic. The appointment and contact forms are front-end demo interactions; connect them to a booking or form backend before accepting real submissions.
