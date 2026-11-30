---
trigger: model_decision
description: "Apply whenever configuring hosting, Cloudflare Pages/Workers, media CDN URLs, environment checks, or sponsor/fork isolation."
---

# Infrastructure, CDN & Hosting Rules

## ₹0 / Zero-Card Commercial Hosting

- **Gear 1 Default (`Cloudflare Pages` static export via GitHub Actions + Wrangler Direct Upload):** Default for local-first tools, media, and pre-Pro docs. Unlimited bandwidth; `25 MiB`/file, `20,000` files, `0/500` Cloudflare build quota (all builds run in GitHub Actions via `satisium/.github/.github/workflows/deploy-pages.yml@v1`).
- **Gear 2 Dynamic (`Cloudflare Workers Free + @opennextjs/cloudflare`):** Reserved strictly for stateful, auth, or dynamic API routes (Suite 2B / Suite 6). Quotas: `100k` req/day, `10 ms` active CPU (guard against Error 1102 by keeping handlers thin), `128 MB` RAM, `64 MiB` bundle max.
- **Banned Adapter & Non-Commercial Tiers:** `@cloudflare/next-on-pages` is permanently banned. Do not use non-commercial hobby tiers (e.g., Vercel Hobby) for new products.

## Single Media CDN Origin

- Serve all shared media strictly from `https://assets.satisium.com/<scope>/...` (with versioned filenames, e.g., `hero-v2.webp`).
- **Banned:** Never hardcode `cdn.jsdelivr.net`, `raw.githubusercontent.com`, or `*.pages.dev`. Never commit Git LFS pointers or uncompressed `.mov`, `.bmp`, `.psd`, `.tiff`, `.wav` files.

## Host-Agnostic Environment Detection

- Always check `NEXT_PUBLIC_APP_ENV` and `CF_PAGES_BRANCH` / `NEXT_PUBLIC_CF_PAGES_BRANCH` (injected by `deploy-pages.yml` and forwarded via `next.config.mjs`).
- Non-production deployments (`CF_PAGES_BRANCH !== "main"`) and `*.pages.dev` origins must emit `X-Robots-Tag: noindex, nofollow` (via `public/_headers`) and suppress production analytics.

## Open-Source Fork Isolation & Sponsors

- Native sponsor slots must be **env/config-gated** and **disabled by default** on local Zero-Key Boot and third-party forks.
- Third-party programmatic display ad networks (e.g., Google AdSense, Carbon Ads) are permanently banned.
