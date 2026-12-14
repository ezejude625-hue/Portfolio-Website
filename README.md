# Jude Eze — Portfolio (React)

React + Vite + Tailwind rebuild of the portfolio, implementing the **Nocturne Gold** design from Stitch.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview
```

## Structure

- `tailwind.config.js` — the Stitch design tokens (colors, type scale, spacing, radii, motion), unchanged.
- `src/data/` — **edit content here**: `site.js` (contact + social links), `projects.js`, `skills.js`.
- `src/pages/` — Home, Work (with category filter), About & Contact, 404.
- `src/components/` — Header, Footer, Button, ProjectCard, ContactForm, etc.
- `public/projects/` — the five standalone demo pages, served as before.

## Before you deploy

1. Set your real LinkedIn URL (and confirm the GitHub URL) in `src/data/site.js`.
2. Contact form uses EmailJS with the IDs from the old site. To override, copy `.env.example` to `.env`.
3. `vercel.json` already rewrites all routes to `index.html` for client-side routing.
