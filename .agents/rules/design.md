---
trigger: model_decision
description: "Apply whenever styling components, editing CSS, choosing colors/typography, or building animations and layouts."
---

# Design Rules — Quiet Precision

## Color & Tokens

- Use **OKLCH semantic tokens** exclusively (e.g., `var(--surface-primary)`, `var(--text-primary)`, `var(--border-subtle)`).
- **Ban raw hex values** (`#fff`, `#09090b`, etc.) in components and stylesheets outside token definitions.
- **Ban raw Tailwind gray scales** (`bg-zinc-900`, `text-slate-500`, `border-neutral-200`, etc.).
- **Ban raw color/black/white slash-opacity modifiers** (e.g., `bg-black/50`, `text-white/70`, `bg-zinc-900/50`). Semantic token opacity used by `radix-maia` `shadcn/ui` primitives (e.g., `bg-primary/90`, `border-input/50`) is permitted.

## Aesthetic & Typography

- Enforce the **"Quiet Precision"** aesthetic: monochrome baseline, high-craft spacing, and hairline borders (`1px` subtle dividers, crisp focus rings).
- Always apply `tabular-nums` (`font-variant-numeric: tabular-nums`) on numeric readouts, coordinates, token values, sliders, timestamps, and metrics.
- **UI Kit & Icons:** Use `shadcn/ui` with the `radix-maia` style and `@hugeicons/react` (`hugeicons`) as the standard icon library.

## Motion & Accessibility

- Use Apple-style **interruptible motion** (spring-driven or cancelable CSS/WAAPI transitions with responsive, non-blocking curves).
- Enforce strict **`prefers-reduced-motion` support**: disable or collapse non-essential motion when `(prefers-reduced-motion: reduce)` matches.

## Monetization & Sponsorships

- **Ban display ad networks** (Google AdSense, Carbon Ads, programmatic banners) inside tools and workspaces.
- Only allow house cross-promotion (linking to other Satisium Design tools) or curated, monochrome direct sponsorships on high-traffic public pages.
