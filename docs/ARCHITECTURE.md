# GARY PRODUCTION — Architecture & Deployment

## Stack
- **Framework:** Next.js App Router (TypeScript)
- **Styling:** Tailwind CSS v4 + custom CSS variables
- **3D:** Three.js (lazy-loaded client component with IntersectionObserver)
- **Icons:** `lucide-react`

## Server-Side GitHub Project Engine (`src/lib/github.ts`)
- Fetches all public repositories from `https://api.github.com/users/gary-production-ft/repos?per_page=100&sort=updated` using Next.js `fetch` with `next: { revalidate: 3600 }`.
- Merges live GitHub metadata with the curated `src/data/project-overrides.ts` registry.
- Gracefully handles GitHub API rate limits or network failures by falling back to the complete static snapshot of all 28 repositories in `project-overrides.ts`.
- Never exposes `GITHUB_TOKEN` to client bundles.

## Routes
- `/` — Editorial Homepage (Opening sequence, 3D GP Orbital Hero, Capabilities, Selected Work, Archive Preview, Studio Philosophy, Digital Lab, Credibility, Contact).
- `/work` — Complete searchable, URL-synchronized project archive with category, technology, status filters, and featured sorting.
- `/work/[slug]` — Individual editorial case-study pages.
- `/services` — Studio capabilities and engagement models.
- `/lab` — Interactive digital laboratory experiments.
- `/studio` — Company philosophy, engineering process, and studio overview.
- `/contact` — Validated project enquiry form (`/api/contact`) + direct WhatsApp integration.

## Deployment
1. Set optional environment variables in `.env.local` (or Vercel):
   - `GITHUB_TOKEN` (optional, increases GitHub API rate limit from 60 to 5,000 req/hr)
   - `CONTACT_WEBHOOK_URL` or `RESEND_API_KEY` (optional, for forwarding `/api/contact` submissions)
2. Run `npm run build` and `npm start`, or deploy directly to Vercel.
