# `satisium-core` — Satisium Design Starter Template

Reusable, zero-bloat Next.js App Router starter template for **Satisium Design** products (`Tweak`, `Motion`, `Color`, `Type`, `Surface`, etc.).

## Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript (strict)
- **Styling & UI:** Tailwind CSS v4 + OKLCH semantic tokens + `shadcn/ui` (`radix-maia` + `hugeicons`)
- **Architecture:** 5-Zone Hollow App Skeleton (`config/site.ts`, `.satisium/`, OKLCH sockets, `core/` / `*.view.tsx` / `*.fixtures.ts` / `*.container.tsx`)
- **Tooling:** `pnpm`, ESLint AST guardrails, Prettier, `knip`, Vitest, Lefthook, Commitlint

## Local Development

```bash
pnpm install
pnpm dev
```

Zero-Key Boot: the app boots, lints, typechecks, tests, and builds cleanly with no `.env.local`.

## Verification

```bash
pnpm context:sync        # refresh .satisium/generated/repo-facts.json
pnpm run doctor          # lint, typecheck, knip, test, build, invariants
pnpm run doctor:release  # doctor + .satisium/readiness.json stage gate check
pnpm audit --audit-level=high
```
