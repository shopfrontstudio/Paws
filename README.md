# Paws B Present

Marketing website for Paws B Present, a dog training business in Maryborough & Central Victoria, Australia.

## Stack

- React + TypeScript + Vite
- Tailwind CSS v4 (claymorphism design system in `src/index.css`)
- Framer Motion (scroll reveals, page transitions, tactile hover/press interactions)
- React Router

## Development

```
npm install
npm run dev
```

The app is configured with a `/Paws/` base path for GitHub Pages, so the
local dev server serves it at `http://localhost:<port>/Paws/` rather than
the root.

## Deployment

Pushes to `main` build and deploy automatically to GitHub Pages via
`.github/workflows/deploy.yml`. One-time setup: in the repo's **Settings →
Pages**, set "Source" to **GitHub Actions**.

Live at: https://shopfrontstudio.github.io/Paws/

## Content

All business copy (services, testimonials, credentials, FAQs) lives in `src/data/content.ts` — edit there to update site content without touching components.

## Before going live

- `src/components/ContactForm.tsx` currently simulates submission client-side only. Wire it up to a real backend (e.g. Formspree, Netlify Forms, EmailJS) before launch.
- Replace placeholder contact details and testimonials in `src/data/content.ts` with real business info.
