# Brothers Landscape & Design

Production-ready website for a San Diego landscaping and masonry company.

## Quick Start

```bash
# Install dependencies
npm install

# One-step setup (generates placeholders if no real images, maps images, optimizes, init DB, seed, sitemap)
npm run install-all

# Or manual steps:
# 1. Place your real photos in assets/images/raw/ (see scripts/map-images.js for mapping)
# 2. npm run map-images     # copy/rename to expected filenames
# 3. npm run optimize-images # generate WebP
# 4. npm run init-db        # create data/db/
# 5. npm run seed-demo      # optional demo data
# 6. npm run build:sitemap  # generate public/sitemap.xml

# Start development server
npm start
# → http://localhost:3000
```

## Admin API

Set credentials via environment variables:

```bash
export ADMIN_USER=admin ADMIN_PASS=secret
```

Endpoints:
- `POST /api/quotes` — public quote form submission
- `GET /api/quotes` — list all (auth required)
- `PATCH /api/quotes/:id` — update status/notes (auth required)
- `GET/POST /api/bookings` — similar auth required

## Project Structure

```
src/css/main.css       — design system, responsive styles
src/js/main.js          — content injection, navigation, form, gallery filter
data/content.json       — all copy strings (edit here to change text)
data/meta.json          — SEO meta tags, Open Graph, structured data
data/schemas/           — AJV JSON schemas for API validation
scaffold/components/    — HTML component templates
design/                 — palette.json, typography.txt, wireframes.json
assets/images/          — source images (raw/) + optimized WebP
public/sitemap.xml      — auto-generated sitemap
```

## Design System

- **Fonts**: Cormorant Garamond (display) + DM Sans (body)
- **Colors**: Forest Canopy (#2C4A2E), Harvest Gold (#8B6914), Linen Cream (#F7F4EF), etc.
- **Accessibility**: WCAG 2.1 AA compliant (skip link, landmarks, contrast, focus-visible, reduced motion).

## Notes

- Real images should be placed in `assets/images/raw/` with names matching "Street View 360*.jpg" pattern, then run `npm run map-images` to assign them to slots.
- Database uses JSON flat files in `data/db/` for development. For production, configure Postgres in `config/dev.json`.
