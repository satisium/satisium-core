---
trigger: model_decision
description: "Apply whenever styling components, editing CSS, choosing colors/typography, or building animations and layouts."
---

# Design Rules — Quiet Precision

## Color & Tokens

- Use **OKLCH semantic tokens** exclusively (e.g., `var(--surface-primary)`, `var(--text-primary)`, `var(--border-subtle)`).
- **Ban raw hex values** (`#fff`, `#09090b`, etc.) in components and stylesheets outside token definitions.
- **Ban raw Tailwind gray scales** (`bg-zinc-900`, `text-slate-500`, `border-neutral-200`, etc.).
- **Ban raw color/black/white slash-opacity modifiers** (e.g., `bg-black/50`, `text-white/70`, `bg-zinc-900/50`). Semantic token opacity used by `base-maia` `shadcn/ui` primitives (e.g., `bg-primary/90`, `border-input/50`) is permitted.

## Aesthetic & Typography

- Enforce the **"Quiet Precision"** aesthetic: monochrome baseline, high-craft spacing, and hairline borders (`1px` subtle dividers, crisp focus rings).
- Always apply `tabular-nums` (`font-variant-numeric: tabular-nums`) on numeric readouts, coordinates, token values, sliders, timestamps, and metrics.
- **UI Kit & Icons:** Use `shadcn/ui` with the **`base-maia` (`@base-ui/react`) + `@hugeicons/react` (`hugeicons`)** stack (using Base UI's `render` prop instead of `asChild`).

## Satisium Visual Grammar (House Aesthetic Laws — DS v2.0)

Every Satisium Design tool shares the same visual DNA:

1. **90% Matte / 10% Tactile Specular Finish:** Calm matte tonal surfaces (`borders.default: "none"`, `superellipse(1.35)` progressive enhancement, `elevation.mode: "drop"` with `darkMode: "none"` and `zeroDefaultShadows: true`). Reserve `.tactile-sheen*` specular highlights (`src/styles/app-chrome.css`) strictly for ~10% focal chrome (brand slabs, primary CTAs, edge-pinned tabs).
2. **Concentric Geometry & Tray-in-Shell:** Outer panel radii paired with progressively tighter inner card, input, and pill radii (`inner = outer - padding`, max nesting depth = 1) so nested elements sit flush inside their parent container.
3. **Monochrome `primary` + Separated Brand Accents:** UI action polarity (`primary`, `primary-foreground`, `ring`, `sidebar-primary`) stays monochrome (`oklch(0.180 0 0)` light / `oklch(0.965 0 0)` dark). Reserve `brand` (Vermillion), `brand-group` (Violet), and product-scoped `brand-product` strictly for brand identity and surgical focal indicators.
4. **3 Scopes & Quarantined Prose (Typeset v1.0):** Use `app`, `docs`, and `landing` scopes (`data-color-scope`, `data-type-scope`, `data-motion-scope`). Long-form Markdown/MDX prose renders inside quarantined `.typeset` (`@layer type.base`, replacing `@tailwindcss/typography`); wrap embedded interactive UI islands in `data-type-resume`.
5. **Instrument-Grade Micro-Typography & Keycaps:** Tight utilitarian density; normal-case `sans` `eyebrow` labels; mandatory `tabular-nums` on every metric, duration, and coordinate; quiet inline `<Kbd>` keycap badges baked into tabs and actions.
6. **6 Collision-Free AI Skills:** Read `.agents/skills/{design-contract,color,typography,motion,surface,ui-port}/SKILL.md` before editing UI and run `node scripts/check-design-contract.mjs --changed` + `pnpm verify:surface`.

## Motion & Accessibility

- Use Apple-style **interruptible motion** (spring-driven or cancelable CSS/WAAPI transitions with responsive, non-blocking curves) and strict **`prefers-reduced-motion` support**.
- **Motion & Graphics Selection Matrix:**
  - **CSS Transitions / Keyframes:** Hover, focus, and simple state flips (zero JS overhead).
  - **`motion/react`:** Interactive UI, sheets, and interruptible layout choreography.
  - **`GSAP`:** Complex timelines or scroll choreography (opt-in only).
  - **`Three.js / GLSL`:** Ambient shaders or 3D product mockups (lazy-loaded canvas).
  - **Imperative RAF (`TrackConductor`):** 120fps scrubbers/canvas clocks bypassing React re-renders.

## Monetization & Sponsorships

- **Ban display ad networks:** Programmatic display ad networks (Google AdSense, Carbon Ads), popups, and third-party ad trackers are permanently banned.
- **Env-gated native sponsors:** House cross-promotion is prioritized; static, privacy-respecting native sponsor slots are allowed on official `*.satisium.com` deployments only when env-gated and disabled by default on local Zero-Key Boot and forks.
