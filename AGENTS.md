# Satisium Design — Core Agent Guardrails

Always-on invariants for every repository in the **Satisium Design** suite.

## 1. Philosophy

- **Everything is Code. Context is Premium.**
- Outputs are raw, copy-owned React / Next.js / Tailwind / TypeScript code with zero proprietary runtime lock-in.

## 2. 5-Zone Hollow App Skeleton

- **Zone 1 (Identity):** `config/site.ts` is the single source of truth for site metadata, navigation, and branding; dependency-free legal pages (`/privacy`, `/terms`, `/cookies`); monochrome `/api/og`.
- **Zone 2 (Plan & Lifecycle):** `.satisium/plan/` and `.satisium/readiness.json` govern stage progression (`alpha` → `beta` → `v1`). Never skip gates or mark gates passed without verification.
- **Zone 3 (Design Sockets):** OKLCH semantic tokens only. No raw hex values, raw Tailwind gray scales, or Tailwind slash-opacity modifiers.
- **Zone 4 (Strict Code Separation):**
  - `core/` — 100% pure TypeScript. Zero React, DOM, `window`, `document`, or browser API imports.
  - `*.view.tsx` — Dumb UI. Receives props and manages ephemeral visual state only. Zero `useEffect`, `fetch`, `localStorage`, stores, or router hooks.
  - `*.fixtures.ts` — Deterministic mock states (`empty`, `loading`, `error`, `active`) for every view.
  - `*.container.tsx` — Thin wiring glue connecting state, routing, and data to `*.view.tsx`.
- **Zone 5 (Opt-In Modules):** Only activate modules explicitly declared in `.satisium/plan/topology.json`. Never scaffold or enable undeclared integrations.

## 3. Zero-Key Boot

- Every app must boot, lint, typecheck, test, and build cleanly with an empty `.env.local`.
- Optional environment variables must be schema-validated and degrade gracefully when absent.

## 4. Git Boundary

- Never run `git commit`, `git push`, `git tag`, or release commands autonomously.
- Leave working-tree changes unstaged/uncommitted for human review unless explicitly instructed otherwise.
