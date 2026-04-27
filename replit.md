# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

The active project is **Accredian Enterprise** — a recreation of https://enterprise.accredian.com/ as a single-page React + Vite landing site backed by an Express + Postgres API. The frontend lives in `artifacts/accredian-enterprise/` and consumes typed hooks from `@workspace/api-client-react` (generated from `lib/api-spec/openapi.yaml`). The backend lives in `artifacts/api-server/` and exposes endpoints for stats, programs, testimonials, and lead capture — all persisted to Postgres via Drizzle (`lib/db`).

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
