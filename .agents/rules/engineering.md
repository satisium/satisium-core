---
trigger: model_decision
description: "Apply whenever writing TypeScript, React components, Next.js routes, tests, or modifying tooling and dependencies."
---

# Engineering Rules

## TypeScript Strictness

- Enforce strict compiler flags in `tsconfig.json`:
  - `"strict": true`
  - `"noUncheckedIndexedAccess": true`
  - `"noImplicitOverride": true`
  - `"verbatimModuleSyntax": true`
- Avoid `any`, unsafe type assertions (`as unknown as ...`), and non-null assertions (`!`) unless guarded.

## 4-Layer Code Separation (Zone 4)

- `core/`: 100% pure TypeScript domain logic, math, parsers, and code generators. Zero React, DOM, `window`, `document`, or network side effects.
- `*.view.tsx`: Dumb UI components. Accept typed props and manage only ephemeral visual state (hover, open popover, active tab). Zero `useEffect`, `fetch`, `localStorage`, external stores, or router hooks.
- `*.fixtures.ts`: Deterministic mock states (`empty`, `loading`, `error`, `active`) covering every `*.view.tsx` contract.
- `*.container.tsx`: Thin wiring glue connecting state, hooks, persistence, and routing to `*.view.tsx`.

## Zero-Key Boot & Environment

- Validate environment variables with a schema (e.g., Zod) at startup, treating third-party keys as optional.
- Every app must boot, lint, typecheck, test, and build cleanly with an empty `.env.local`, degrading gracefully when optional keys are missing.

## Standard Tooling & Error Handling

- Package manager: `pnpm`.
- Formatting & linting: ESLint + Prettier.
- Dead-code detection: `knip` (keep exports, dependencies, and files clean).
- Unit testing: Vitest for `core/` modules.
- Next.js App Router resilience: always provide `error.tsx`, `global-error.tsx`, and `not-found.tsx` boundaries.
