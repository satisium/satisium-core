# Satisium Design — Core Agent Guardrails

**Canon Version: 2.0.0** — Always-on invariants for every repository in the **Satisium Design** suite.

## 1. Philosophy

- **Everything is Code. Context is Premium.**
- Outputs are raw, copy-owned React / Next.js / Tailwind / TypeScript code with zero proprietary runtime lock-in.

## 2. 5-Zone Hollow App Skeleton

- **Zone 1 (Identity):** `src/config/site.ts` is the single source of truth for site metadata, navigation, and branding; dependency-free legal pages (`/privacy`, `/terms`, `/cookies`); monochrome `/api/og`.
- **Zone 2 (Plan & Lifecycle):** `.satisium/plan/` and `.satisium/readiness.json` govern stage progression (`alpha` → `beta` → `v1`). Never skip gates or mark gates passed without verification.
- **Zone 3 (Design Sockets):** OKLCH semantic tokens only. No raw hex values, raw Tailwind gray scales, or Tailwind slash-opacity modifiers.
- **Zone 4 (Strict Code Separation):**
  - `src/core/` — 100% pure TypeScript. Zero React, DOM, `window`, `document`, or browser API imports.
  - **Clean Extraction Seams:** `src/lib/*` platform utilities (`src/lib/analytics.ts`, `src/lib/csp.mjs`, `src/lib/env.ts`, `src/lib/logger.ts`, `src/lib/consent-utils.ts`, `src/lib/motion.ts`) must never import product code from `src/core/*`.
  - `*.view.tsx` — Dumb UI. Receives props and manages ephemeral visual state only. Zero `useEffect`, `fetch`, `localStorage`, stores, or router hooks.
  - `*.fixtures.ts` — Deterministic mock states (`empty`, `loading`, `error`, `active`) for every view.
  - `*.container.tsx` — Thin wiring glue connecting state, routing, and data to `*.view.tsx`.
- **Zone 5 (Opt-In Modules):** Only activate modules explicitly declared in `.satisium/plan/topology.json`. Never scaffold or enable undeclared integrations.

## 3. Rules Index & Spine Ownership

- **Domain Rules (`.agents/rules/`):**
  - `.agents/rules/brand-social.md`
  - `.agents/rules/design.md`
  - `.agents/rules/engineering.md`
  - `.agents/rules/git.md`
  - `.agents/rules/github.md`
  - `.agents/rules/infra.md`
  - `.agents/rules/seo-analytics.md`
- **Ownership Boundary (`spine-manifest.json`):**
  - `umbrella_owned`: Governance rules, CI/release workflows, `scripts/doctor.mjs`, `scripts/gen-headers.mjs`, `public/_headers`, `src/styles/*`, `scripts/check-design-contract.mjs`, `.agents/skills/*`, `src/lib/csp.mjs`, `src/lib/analytics.ts`, consent, and legal pages. Synced from `satisium-core`.
  - `app_owned`: `src/config/site.ts`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/core/`, `src/lib/routes.ts`, `src/lib/nav.ts`, `src/lib/env.ts`, `.satisium/plan/`, `.satisium/readiness.json`, `package.json`, `README.md`.

## 4. Zero-Key Boot

- Every app must boot, lint, typecheck, test, and build cleanly with an empty `.env.local`.
- Optional environment variables must be schema-validated and degrade gracefully when absent.

## 5. Git Boundary

- Never run `git commit`, `git push`, `git tag`, or release commands autonomously.
- Leave working-tree changes unstaged/uncommitted for human review unless explicitly instructed otherwise.

## 6. Git & Release Protocol

- **Branches:** `<type>/<kebab-case-slug>` (`feat/`, `fix/`, `chore/`, `docs/`, `refactor/`). Never commit or push directly to `main`.
- **PR Titles:** Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `!:`), validated by CI.
- **Merges:** Squash-only merges (`PR_TITLE`, blank commit body) with automatic branch deletion, using the org-wide PR template inherited from `satisium/.github`.
- **Releases:** Atomic build-injected SemVer via `satisium/.github` `deploy-pages.yml@v1` (`NEXT_PUBLIC_APP_VERSION` injected before `pnpm build`; GitHub Release sealed only after Cloudflare Direct Upload succeeds).

## Telemetry & SEO Standards

- **Strict Env Gate:** `isAnalyticsEnabled()` in `src/lib/analytics.ts` enables GA4 and PostHog only when `NODE_ENV === "production"` and (`NEXT_PUBLIC_CF_PAGES_BRANCH === "main"` or `NEXT_PUBLIC_APP_ENV === "production"`), suppressing telemetry on `localhost` and `*.pages.dev` previews.
- **Consent & Unified Events:** `src/lib/consent.tsx` persists consent (`pending` / `accepted` / `declined`) with cross-tab `storage` sync. `trackEvent()` dispatches to both GA4 and PostHog only when `isAnalyticsEnabled() && hasConsent()`, enriched with `app_name` and `app_version`.
- **SEO & CSP Invariants:** `src/app/sitemap.ts` and `src/app/robots.ts` derive origins from `siteConfig.url`, root Cloudflare DNS TXT handles Google verification, and `scripts/doctor.mjs` enforces `public/_headers` CSP and `*.pages.dev` `noindex` in CI.

<!-- design-contract:start -->

## Design System Contract (DS v2.0)

Read `.agents/skills/design-contract/SKILL.md` (and all 5 domain skills under `.agents/skills/`: `color`, `typography`, `motion`, `surface`, `ui-port`) before editing UI or CSS. Run `node scripts/check-design-contract.mjs --changed` and `pnpm verify:surface` to verify zero contract drift. Never hand-edit `src/styles/{surface,color,type,motion}/*` or `src/styles/typeset.css`.
<!-- design-contract:end -->

## AI Session & Issue-Linkage Protocol

- **PR Issue Linkage (CI-enforced):** Every PR body must include `Closes #N`, `Fixes #N`, or `Refs #N` (or apply the `no-issue` label for standalone maintenance).
- **Model / Effort Gate:** Before each new slice, recommend switching thinking effort (`Low` for git/docs/verification, `Medium` for bounded refactors, `High` for architecture/debugging).
- **Session Receipt:** After merging a slice, print a 5-line receipt: Merged PR, Key Changes, Verification, Next Step, and Recommended Effort.
