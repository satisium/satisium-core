---
trigger: model_decision
description: "Apply whenever configuring metadata, OpenGraph images, SEO, analytics, PostHog, legal pages, or launch readiness."
---

# SEO, Legal & Analytics Rules

## Single Source of Truth (`src/config/site.ts`)

- Define product taxonomy, domain, tagline, description, social handles, and legal metadata in `src/config/site.ts`.
- Drive Next.js `metadata`, Umbrella JSON-LD (`Organization`, `WebSite`, `WebApplication`), `robots.txt` (welcoming AI crawlers), `sitemap.xml`, and `/llms.txt` directly from `src/config/site.ts`.

## OpenGraph & Legal Pages

- Generate monochrome `/api/og` cards (`1200x630`, `#f8f8f8` outer frame, `#090809` dark card, `#f2470c` accent, `"A tool by Satisium"`, `PlusJakartaSans-Bold.ttf`) driven by `src/config/site.ts`.
- Provide dependency-free, static legal routes at `/privacy`, `/terms`, and `/cookies`.

## PostHog Analytics & Telemetry

- Route PostHog ingestion and assets through `/ingest/...` rewrites in `next.config.ts`.
- Initialize PostHog with:
  - `api_host: "/ingest"`
  - `cross_subdomain_cookie: true`
  - `person_profiles: "identified_only"`
  - `disable_session_recording: true`
  - `capture_exceptions: true`
- Gate initialization behind explicit consent (`useConsent` / `hasConsent`) and silently no-op when `NEXT_PUBLIC_POSTHOG_KEY` is unset.
- Register all **6 canonical ecosystem super-properties** on every session:
  1. `ecosystem` (`"satisium"`)
  2. `pillar` (`"design"` | `"labs"`)
  3. `cluster` (e.g., `"build"`, `"polish"`)
  4. `product_type` (e.g., `"devtool"`, `"studio"`)
  5. `app_id` (slug, e.g., `"template"`)
  6. `app_name` (human-readable name)
