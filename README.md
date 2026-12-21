# `satisium-core` — Satisium Design Starter Template

Reusable, zero-bloat Next.js 16 (App Router) + React 19 + TypeScript (strict) starter template for **Satisium Design** products.

## Prerequisites

- **Node.js** `>= 22`
- **pnpm** (`corepack enable`)

## 3-Command Zero-Key Boot

The app boots, lints, typechecks, tests, and builds cleanly with no `.env.local` (all variables in `.env.example` are optional):

```bash
pnpm install
pnpm run doctor
pnpm dev
```

## Directory & Ownership Map

Ownership is enforced by `spine-manifest.json`:

- **`app_owned` (Product-Owned):**
  - `src/core/` — 100% pure TypeScript domain logic (zero React/DOM imports)
  - `src/config/site.ts` — Single source of truth for product metadata, domain, and branding
  - `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/lib/routes.ts`, `src/lib/nav.ts`, `src/lib/env.ts`, `src/lib/events.ts`, `.satisium/plan/`, `.satisium/readiness.json`
- **`umbrella_owned` (Spine-Synced):**
  - `.agents/rules/` — Engineering, design, git, GitHub, infra, brand, and SEO/analytics rules
  - `src/lib/csp.mjs`, `src/lib/analytics.ts`, `src/components/analytics-provider.tsx`, `src/components/consent-banner.tsx`
  - `public/_headers` (generated via `pnpm gen:headers`), detached DS v2.0 sockets under `src/styles/{surface,color,type,motion}/*` + `src/styles/typeset.css` + `src/styles/app-chrome.css`, 6 AI skills under `.agents/skills/*`, `scripts/check-design-contract.mjs`, `scripts/surface/check.mjs`, legal pages, `scripts/doctor.mjs`

## Deployment Gears (Cloudflare)

- **Gear 1 (Static Cloudflare Pages):** Enable `output: "export"` in `next.config.ts`, generate `public/_headers` via `pnpm gen:headers` (since static exports ignore Next.js `headers()`), and avoid runtime `/api/*` routes.
- **Gear 2 (Cloudflare Workers via `@opennextjs/cloudflare`):** Keep `output: "export"` unset so runtime `headers()`, `/api/*` routes, and `/ingest` PostHog reverse-proxy rewrites execute at the edge.

## Verification

```bash
pnpm gen:headers         # regenerate public/_headers from src/lib/csp.mjs
pnpm spine:validate      # verify spine-manifest.json paths & ownership
pnpm context:sync        # refresh .satisium/generated/repo-facts.json
pnpm run doctor          # lint, typecheck, knip, test, build, invariants
```
