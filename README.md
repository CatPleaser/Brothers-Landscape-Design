# Brothers Landscape & Design — San Diego Landscaping & Masonry

Production-ready static website + serverless API.
[![Live Site](https://img.shields.io/badge/live-brotherslandscapedesign.com-blue?style=flat)](https://brotherslandscapedesign.com)

## Architecture

- **Frontend**: Pure HTML5/CSS3/JS (no build step). Deployed to **GitHub Pages** (free, CDN).
- **Backend API**: Express.js serverless functions deployed to **Vercel** (free tier).
- **Data**: JSON flat-files for quotes/bookings (development). Can swap to Postgres via `config/dev.json`.

## Quick Deploy

### Option A: One-Click (Vercel + GitHub)

1. **Create a GitHub repo** and push this code.
2. **Import into Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Choose your GitHub repo
   - Root directory: leave blank (monorepo: `api/` folder auto-detected)
   - Vercel will detect `api/index.js` and deploy as serverless functions
   - Set environment variables:
     - `ADMIN_USER` (for API basic auth)
     - `ADMIN_PASS`
   - Deploy
3. **Enable GitHub Pages** (static frontend):
   - Repository → Settings → Pages
   - Source: `Deploy from a branch`
   - Branch: `main` / `/(root)` / `index.html`
   - Save
   - GitHub Pages URL: `https://<username>.github.io/brothers-landscape-design/`

> **Note**: For a custom domain (brotherslandscapedesign.com), update:
> - Vercel project settings → Domains (add domain, point to Vercel)
> - GitHub Pages → Custom domain (optional, or use CNAME redirect)

### Option B: Local Development

```bash
npm install
npm run install-all   # sets up images, DB, seeds, sitemap
npm start             # http://localhost:3000
```

## Project Structure

```
.
├── index.html, services.html, about.html, contact.html, projects.html, privacy.html
├── src/
│   ├── css/main.css        # Design system, variables, responsive
│   └── js/main.js          # Content loader, navigation, multi-step quote form, gallery filter
├── data/
│   ├── content.json        # All copy strings (edit here only)
│   ├── meta.json           # SEO titles, descriptions, OG tags, structured data
│   ├── sitemap.json        # Sitemap structure
│   ├── schemas/            # JSON schemas (AJV validation)
│   └── db/                 # JSON flat-file DB (dev only)
├── scaffold/               # Component templates
├── design/                 # palette.json, typography.txt, wireframes.json
├── assets/
│   ├── images/             # Source + optimized WebP
│   └── images/raw/         # Original high-res photos
├── public/
│   └── sitemap.xml         # Auto-generated
├── scripts/
│   ├── map-images.js       # Map user photos to expected slots
│   ├── optimize-images.js  # Generate responsive WebP via sharp
│   ├── generate-sitemap.js # Builds public/sitemap.xml
│   ├── db-init.js          # Initialize JSON DB
│   └── seed-demo.js        # Load demo quotes/bookings
└── api/
    └── index.js            # Vercel serverless functions (quotes, bookings)
```

## Image Pipeline

Place your original photos in `assets/images/raw/` following the naming pattern:
- `hero-bg-1.jpg`, `hero-bg-2.jpg`, `hero-bg-3.jpg`
- `service-masonry.jpg`, `service-sodding.jpg`, `service-seeding.jpg`, `service-new-construction.jpg`, `service-renovation.jpg`
- `project-001.jpg` … `project-006.jpg`
- `services-hero.jpg`, `projects-hero.jpg`, `about-hero.jpg`, `contact-hero.jpg`, `page-hero-bg.jpg`
- `og-home.jpg`, `og-services.jpg`, `og-projects.jpg`, `og-about.jpg`, `og-contact.jpg`
- `team-placeholder.jpg`
- `logo.svg`, `logo-white.svg`

Then run:
```bash
npm run optimize-images  # Generates assets/images/optimized/*.webp (sm/md/lg + original)
```

All HTML already references WebP from `assets/images/optimized/`.

## Content Changes

All text lives in `data/content.json`. Edit JSON and redeploy — no need to touch HTML.

## Admin API (Vercel)

After deployment, set environment variables in Vercel dashboard:
- `ADMIN_USER`
- `ADMIN_PASS`

Endpoints (authenticated, mounted at `/api`):
- `POST /api/quotes` — public quote form
- `GET /api/quotes` — list (auth)
- `PATCH /api/quotes/:id` — update status/notes (auth)
- `GET/POST/PATCH /api/bookings` — similar

## License

MIT — see `LICENSE` file (add if needed).

---

**Built by Kilo Code** · [brotherslandscapedesign.com](https://brotherslandscapedesign.com)
