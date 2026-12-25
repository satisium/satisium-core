# Satisium Design — Core Agent Guardrails

**Canon Version: 2.0.0** — Reference spine for every repository in the **Satisium Design** suite.

## Core Invariants

- **Philosophy:** Everything is Code. Code-native design engineering tools. Zero proprietary runtime lock-in (`@satisium/*`).
- **Zero-Key Boot:** Must boot, lint, typecheck, test, and build cleanly with an empty `.env.local`.
- **5-Zone Separation:** `src/config/site.ts` (identity), `.satisium/plan/` (lifecycle), OKLCH semantic tokens only, `src/core/` (100% pure TS), `*.view.tsx` (dumb UI), `*.container.tsx` (wiring), `*.fixtures.ts` (mock states), `src/lib/*` (platform seams).
- **Spine Ownership (`spine-manifest.json`):** `umbrella_owned` files (`scripts/`, `src/styles/*`, `.agents/skills/*`, CSP/analytics/legal) sync from `satisium-core`; `app_owned` files stay local.
- **Telemetry & SEO:** Gate GA4/PostHog on production + explicit consent; derive `src/app/sitemap.ts` & `src/app/robots.ts` from `siteConfig.url`; enforce CSP & `*.pages.dev` `noindex` via `scripts/doctor.mjs`.

## Rules Index

- Domain rules: `.agents/rules/{brand-social,design,engineering,git,github,infra,seo-analytics}.md`.
- Canonical org governance: `satisium/satisium-org` (canon and ADR decisions) and `satisium/.github`.

## Git & Release Protocol

- Branch off `main` (`feat/`, `fix/`, `chore/`, `docs/`, `refactor/`); never commit/push directly to `main`.
- Conventional PR titles, `Closes #N` / `Fixes #N` / `Refs #N` (or `no-issue` label), squash-only merges (`PR_TITLE`, blank body), auto-delete branch.
- Releases use `satisium/.github` `deploy-pages.yml@v1` build-injected SemVer only.
- Print the 5-line Session Receipt after merging a slice; recommend effort (`Low`/`Medium`/`High`) before each new slice.

<!-- design-contract:start -->

## Design System Contract (DS v2.0)

Read `.agents/skills/design-contract/SKILL.md` (and `color`, `typography`, `motion`, `surface`, `ui-port` under `.agents/skills/`) before editing UI or CSS. Run `pnpm verify:design` (`--profile taste`) and `pnpm verify:surface`. Never hand-edit `src/styles/{surface,color,type,motion}/*` or `src/styles/typeset.css`.
<!-- design-contract:end -->
