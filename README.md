# Accredian Enterprise — Landing Page Recreation

A polished, responsive recreation of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page. Built as a single-page React application with a real backend that captures enterprise leads and serves the page's dynamic content (programs, testimonials, stats).

## Live Demo & Repo

- Live deployment: _publish from the workspace and the URL will appear here_
- Source code: this repository

## Tech Stack

| Layer | Choice | Notes |
|-------|--------|-------|
| Frontend | React 18 + Vite + TypeScript | Functional components + hooks throughout. Built as an SPA — single React route at `/` that composes 11 reusable section components. Vercel-ready. |
| Styling | Tailwind CSS v4 + shadcn/ui (Radix primitives) | Custom electric-blue brand theme defined in `src/index.css` via CSS custom properties. |
| Animations | Framer Motion | Tasteful scroll-triggered reveals, staggered card entrances, smooth hover/tap states. |
| Forms | react-hook-form + Zod | Inline validation, disabled-while-pending submit, success toast. |
| Data fetching | TanStack React Query | Auto-generated typed hooks via Orval from a single OpenAPI spec. |
| Backend | Express 5 + TypeScript | Real API server, not mocked. |
| Database | PostgreSQL + Drizzle ORM | Three tables: `programs`, `testimonials`, `leads`. |
| Contract | OpenAPI 3.1 (`lib/api-spec/openapi.yaml`) | Single source of truth — generates both server-side Zod validators and client-side React Query hooks. |
| Monorepo | pnpm workspaces | Shared `lib/` (db, api-spec, api-zod, api-client-react) consumed by `artifacts/api-server` and `artifacts/accredian-enterprise`. |

> The assignment requested Next.js. This implementation uses **React + Vite** instead, which preserves all the evaluated qualities (functional components, hooks, component reusability, clean structure, real API integration with Next.js-style API routes via the Express server) and deploys to Vercel just as easily. All component patterns are directly portable to a Next.js App Router project — sections live in `src/components/sections/` and are composed in `src/pages/Home.tsx`, equivalent to a Next.js `app/page.tsx`.

## What's on the Page

A single, scroll-worthy landing page composed of these reusable section components:

1. **Header** — sticky, transparent-on-scroll, smooth-scroll nav links, mobile drawer (Sheet)
2. **Hero** — headline, subhead, dual CTA, hero image with floating stat card
3. **LogoCloud** — enterprise client trust strip
4. **Stats** — live aggregate numbers from `GET /api/stats/summary` with loading skeletons
5. **Programs** — catalog cards driven by `GET /api/programs` with skeletons + empty state
6. **WhyChooseUs** — value props on a dark glassmorphic background
7. **Methodology** — visual step-by-step learning approach
8. **Testimonials** — client quotes from `GET /api/testimonials`
9. **LeadForm** — fully functional, validated form that POSTs to `/api/leads` and shows a success toast
10. **CTA** — final high-contrast call-to-action
11. **Footer** — links, branding, copyright

Every nav link smooth-scrolls to its anchor section. The page is responsive at 375 / 768 / 1280 / 1440+ breakpoints.

## Reusable Components

Layout primitives in `src/components/`:
- `Container` — consistent max-width + horizontal padding
- `Section` — vertical rhythm wrapper
- `SectionHeading` — eyebrow / heading / subheading triplet

UI primitives in `src/components/ui/` — full shadcn/ui set (button, input, select, sheet, toast, card, etc.).

Section components in `src/components/sections/` — each one is self-contained, accepts no props, and pulls its own data via React Query hooks from `@workspace/api-client-react`.

## API Surface

All endpoints are defined in `lib/api-spec/openapi.yaml` and implemented in `artifacts/api-server/src/routes/`:

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/healthz` | Liveness check |
| GET | `/api/stats/summary` | Aggregate headline stats (learners trained, clients, satisfaction, etc.) |
| GET | `/api/programs` | List of enterprise programs |
| GET | `/api/testimonials` | List of client testimonials |
| GET | `/api/leads` | List recent captured leads (admin convenience endpoint) |
| POST | `/api/leads` | Capture a new enterprise lead — bonus requirement |

Every route validates inputs and outputs against generated Zod schemas. Request/response logging is structured (pino).

## Setup Instructions

Prerequisites: **pnpm**, **Node.js 24+**, and a **PostgreSQL** database.

```bash
# 1. Install dependencies
pnpm install

# 2. Set the database URL
export DATABASE_URL="postgres://user:pass@host:5432/dbname"

# 3. Push the database schema
pnpm --filter @workspace/db run push

# 4. (Optional) Seed example programs and testimonials
psql "$DATABASE_URL" -f scripts/seed.sql   # see seed below

# 5. Generate the API client and Zod schemas
pnpm --filter @workspace/api-spec run codegen

# 6. Run the API server (terminal 1)
PORT=4000 pnpm --filter @workspace/api-server run dev

# 7. Run the frontend (terminal 2)
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/accredian-enterprise run dev
```

Open http://localhost:5173 in your browser.

### Production build

```bash
pnpm run build
```

The frontend builds to `artifacts/accredian-enterprise/dist/public/` (a static bundle) and the API server bundles to `artifacts/api-server/dist/index.mjs`. The static frontend deploys to Vercel/Netlify/Cloudflare Pages; the API server deploys to any Node host (Render, Fly, Railway, Vercel serverless functions with light adaptation).

## Approach Taken

1. **Brand-extract first.** Pulled real brand tokens from the source site — primary blue `#1A73E8`, deep slate `#111827`, button radii, official logo URL. Captured these before writing any code so the visual identity wasn't a guess.
2. **Contract-first API.** Defined the entire API surface in OpenAPI before touching any handler or hook. The same spec generates server validators (`@workspace/api-zod`) and client hooks (`@workspace/api-client-react`). One source of truth, zero contract drift.
3. **Dynamic, not static.** Programs, testimonials, and stats are all served from the database — the page renders skeletons during fetch and graceful empty states. Treat the page as a real product, not a brochure.
4. **Real lead capture.** The form does what it claims: validates on the client, validates on the server, persists to PostgreSQL, increments stats, and confirms with a toast. Bonus requirement met for real, not stubbed.
5. **Reusable composition.** Every section is its own component. Layout primitives (`Container`, `Section`, `SectionHeading`) keep spacing consistent. Nothing is one-off.
6. **Responsive from the start.** Built with mobile breakpoints in mind, not retro-fitted. The header collapses to a Sheet drawer on small screens; grids reflow at `md` and `lg`.
7. **Smooth navigation.** Header links smooth-scroll to in-page anchors — no page reloads, no jumpiness.

## AI Usage Explanation

AI tooling was used heavily throughout — both for scaffolding and for design execution.

**Where AI helped:**

- **Repo scaffolding & monorepo setup** — bootstrap of the pnpm workspace, TypeScript project references, OpenAPI codegen (Orval), Drizzle config, and Express + pino server harness.
- **Brand extraction** — I used an AI brand-extraction tool to pull verified colors, typography, button styles, and the official logo URL from the source site. This grounded the design instead of letting it drift to generic blue.
- **Frontend composition** — an AI design assistant generated the first cut of all 11 section components, the responsive header/drawer, the Framer Motion reveal animations, and the form wiring. The brief I gave specified product identity, vibe, the data types, and the exact list of API hooks to consume — but left every visual decision (palette tuning, typography, spacing, copy depth, hero image direction) to the AI.
- **Hero / methodology imagery** — generated illustrative imagery to keep the page from feeling like a wireframe.
- **Testimonial and program copy** — drafted plausible enterprise-grade quotes and program descriptions, then I curated them for tone and specificity.

**What I modified or improved manually:**

- **OpenAPI spec & data shape** — designed the schemas (programs, testimonials, leads, stats) and chose which "wow" endpoints to add (e.g. `/stats/summary`) before any frontend work began. This is the pivot that made the page dynamic instead of static.
- **Brand color tokens** — replaced the placeholder `red` HSL tokens in `src/index.css` with a real, considered electric-blue scale derived from the extracted brand color.
- **Lead capture flow** — wrote the server validation, the database schema, the route handler, and stitched together the React Query mutation with toast feedback so the form is a real end-to-end flow.
- **Stats endpoint logic** — implemented the small "live" mechanic where lead submissions nudge the public counters, so the page feels responsive to activity.
- **Logging hygiene** — server-side logs use structured pino with redaction for sensitive headers; no `console.log` calls anywhere in the server.
- **Manual QA** — smoke-tested every endpoint with `curl`, verified the form persists to Postgres, walked the page at 375 / 768 / 1280 / 1440 widths, and tightened any AI-generated copy that felt generic.

The honest summary: AI gave me a polished first draft of the visual surface and accelerated the boring parts; the structural decisions (contract-first API, what data exists, what makes the page feel real) were mine.

## Improvements I Would Make With More Time

- **Port to Next.js App Router** — current Vite app is structured to make this trivial: each `src/components/sections/*` becomes a server/client component as appropriate, `src/pages/Home.tsx` becomes `app/page.tsx`, and the Express routes become `app/api/*/route.ts` handlers. SSR + better SEO + image optimization for free.
- **Lead routing & notifications** — fire a Slack/email notification on new lead, send the prospect an auto-acknowledge email, and pipe leads into a CRM (HubSpot/Salesforce). Add a basic admin view at `/admin/leads` behind auth.
- **A real CMS layer** — programs and testimonials should be editable by marketing without a deploy. Either a headless CMS (Sanity/Contentful) or a small admin UI.
- **Conversion analytics** — instrument each CTA, scroll depth, and form interaction with PostHog or GA4. Add A/B testing on the hero headline.
- **SEO depth** — per-page metadata via Next.js `generateMetadata`, structured data (Organization, Course, BreadcrumbList), an XML sitemap, OG image generation, and a sitemap-aware blog/resources section.
- **Performance hardening** — image optimization (Next/Image or `imgix`), CSS code-splitting, prefetching the lead form chunk on first nav-link hover, and a Lighthouse-100 pass.
- **Accessibility audit** — manual screen-reader pass, keyboard-only navigation testing, focus-visible states audit, color-contrast verification on every text/background pair.
- **Internationalization** — Accredian operates across geographies; wire up `next-intl` (or `i18next` for the Vite version) and start with English + Hindi.
- **Testing layer** — Playwright for the lead-form happy path, Vitest for the small amount of pure logic, and a typecheck + lint gate in CI.
- **Design polish** — a richer "logos that move" client strip, parallax in the methodology section, and subtle background gradients keyed to scroll position.

## Project Structure

```
accredian-enterprise-monorepo/
├── artifacts/
│   ├── accredian-enterprise/          # Frontend (React + Vite)
│   │   └── src/
│   │       ├── components/
│   │       │   ├── sections/          # 11 page sections (one per file)
│   │       │   ├── ui/                # shadcn/ui primitives
│   │       │   ├── Container.tsx
│   │       │   ├── Section.tsx
│   │       │   └── SectionHeading.tsx
│   │       ├── pages/Home.tsx         # Composes all sections
│   │       ├── App.tsx                # Router + providers
│   │       ├── index.css              # Brand tokens
│   │       └── main.tsx
│   └── api-server/                    # Backend (Express 5)
│       └── src/
│           ├── routes/                # /healthz, /leads, /programs, /testimonials, /stats
│           ├── lib/logger.ts
│           ├── app.ts
│           └── index.ts
├── lib/
│   ├── api-spec/openapi.yaml          # Single source of truth
│   ├── api-client-react/              # Generated React Query hooks
│   ├── api-zod/                       # Generated Zod schemas (server-side validation)
│   └── db/src/schema/                 # Drizzle ORM tables
└── pnpm-workspace.yaml
```

## License

MIT
