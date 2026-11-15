# AM-Bodenleger

Premium German website for **AM-Bodenleger** — Bodenverlegung & Renovierung.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React
- React Hook Form + Zod
- Resend (contact email)

## Requirements

- Node.js **20.9+** (22 LTS recommended)
- npm

## Getting started

```bash
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Production server (`0.0.0.0:3000`) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |

## Environment

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — canonical public URL
- `RESEND_API_KEY`, `CONTACT_EMAIL`, `FROM_EMAIL` — server-only mail delivery
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — optional Search Console

Never commit real secrets. `.env*` is gitignored; `.env.example` is kept.

## Structure

```
src/
  app/                  # Routes, layout, API, SEO files
  components/
    layout/             # Header, Footer, SiteShell
    sections/           # Page sections
    ui/                 # Reusable UI primitives
    seo/                # JSON-LD helpers
  data/                 # Business/content configuration
  lib/                  # Utils, motion, validation, SEO, email, rate limit
  types/                # Shared TypeScript types
```

## Configuration notes

- Brand tokens: `src/app/globals.css`
- Site copy + contact placeholders: `src/data/site.ts`
- Contact API: `POST /api/contact` (Zod validation, honeypot, rate limit, Resend)
- Production deploy (Ubuntu 22.04 + aaPanel + PM2 + Nginx): see [DEPLOYMENT.md](./DEPLOYMENT.md)

## Production checklist (business)

Before launch, replace placeholders with real data:

- Address, phone, email, hours, service area in `src/data/site.ts`
- Complete Impressum and Datenschutz texts
- Configure Resend + verified sender domain
- Set `NEXT_PUBLIC_SITE_URL` to the live domain
