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

## Satisium Visual Grammar (House Aesthetic Laws)

Every Satisium Design tool shares the same visual DNA:

1. **Tonal Surface Stepping Over Shadows:** Near-black obsidian canvas with tightly gapped floating panels (`4–8px` gutters), quiet `1px` hairline borders, and subtle luminance stepping (canvas → panel → inset well → active pill). Avoid heavy drop shadows.
2. **Concentric Geometry:** Outer panel radii paired with progressively tighter inner card, input, and pill radii so nested elements sit flush inside their parent container.
3. **98% Monochrome + Surgical `#f2470c` Accent:** Keep ~98% of the interface achromatic. Reserve `#f2470c` (`--brand`) strictly for brand identity and surgical active-mode precision (e.g., Brand Slab hairline border + docked `"A tool by Satisium"` tag, or subtle active-tab underline)—never generic primary buttons.
4. **Inverted High-Contrast Primary Actions:** Focal CTAs and active toggles use crisp inverted monochrome (`bg-primary text-primary-foreground`) so they cut cleanly through the workspace without chromatic noise.
5. **Instrument-Grade Micro-Typography & Keycaps:** Tight utilitarian density; hierarchy driven by weight and muted foreground contrast rather than oversized headings; mandatory `tabular-nums` on every metric, duration, and coordinate; quiet inline `<Kbd>` keycap badges baked into tabs and actions.
6. **Consistent House Chrome Anatomy:** Top-left Brand Slab (`Icon + App Name + Version` + docked `"A tool by Satisium"` tab), floating contextual stage controls where relevant, right-rail action stack (segmented mode switcher + full-width utility bar + square theme toggle), and quiet bottom-right `Open Source · MIT` card (GitHub stars, Discord, X).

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
