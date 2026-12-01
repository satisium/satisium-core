# Claude Code Instructions

Follow [AGENTS.md](./AGENTS.md) as the single source of truth for all Satisium Design guardrails, 5-Zone architecture rules, Zero-Key Boot invariants, and git boundaries.

## Git & Release Protocol

- **Branches:** `<type>/<kebab-case-slug>` (`feat/`, `fix/`, `chore/`, `docs/`, `refactor/`). Never commit or push directly to `main`.
- **PR Titles:** Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `!:`), validated by CI.
- **Merges:** Squash-only merges (`PR_TITLE`, blank commit body) with automatic branch deletion, using the org-wide PR template inherited from `satisium/.github`.
- **Releases:** Atomic build-injected SemVer via `satisium/.github` `deploy-pages.yml@v1` (`NEXT_PUBLIC_APP_VERSION` injected before `pnpm build`; GitHub Release sealed only after Cloudflare Direct Upload succeeds).

## Telemetry & SEO Standards

- Gate all GA4 and PostHog telemetry behind `isAnalyticsEnabled()` (production `main` / `production` env only) and `hasConsent()`.
- Use `trackEvent()` in `src/lib/analytics.ts` for dual GA4 + PostHog events enriched with `app_name` and `app_version`.
- Keep `src/app/sitemap.ts` and `src/app/robots.ts` bound to `siteConfig.url`, rely on root `satisium.com` DNS TXT verification (no `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`), and validate invariants with `pnpm doctor:invariants`.
