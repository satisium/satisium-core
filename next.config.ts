// Gear 1 (Static Cloudflare Pages): set `output: "export"`, serve security headers via
// `public/_headers` (`pnpm gen:headers`), and omit runtime `/api/*` routes.
// Gear 2 (Cloudflare Workers via `@opennextjs/cloudflare`): omit `output: "export"` to enable
// runtime `headers()` and `/ingest` PostHog reverse-proxy rewrites below.
import withBundleAnalyzer from "@next/bundle-analyzer";
import type { NextConfig } from "next";
import { buildCsp } from "./src/lib/csp.mjs";

const isGear2 = process.env.SATISIUM_GEAR === "2";

const isNonProdDeployment =
  (Boolean(process.env.NEXT_PUBLIC_APP_ENV) &&
    process.env.NEXT_PUBLIC_APP_ENV !== "production") ||
  (Boolean(process.env.CF_PAGES_BRANCH) &&
    process.env.CF_PAGES_BRANCH !== "main") ||
  (Boolean(process.env.NEXT_PUBLIC_CF_PAGES_BRANCH) &&
    process.env.NEXT_PUBLIC_CF_PAGES_BRANCH !== "main");

const nextConfig: NextConfig = {
  output: isGear2 ? undefined : "export",
  reactStrictMode: true,
  env: {
    ...(process.env.CF_PAGES_BRANCH
      ? { NEXT_PUBLIC_CF_PAGES_BRANCH: process.env.CF_PAGES_BRANCH }
      : {}),
  },
  images: {
    // Unoptimized by default for Gear 1 Cloudflare Pages static export & Free Workers compatibility
    unoptimized: !isGear2,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.satisium.com",
      },
    ],
  },
  ...(isGear2
    ? {
        async rewrites() {
          return [
            {
              source: "/ingest/static/:path*",
              destination: "https://us-assets.i.posthog.com/static/:path*",
            },
            {
              source: "/ingest/:path*",
              destination: "https://us.i.posthog.com/:path*",
            },
            {
              source: "/ingest/decide",
              destination: "https://us.i.posthog.com/decide",
            },
          ];
        },
        async headers() {
          const securityHeaders = [
            { key: "X-Content-Type-Options", value: "nosniff" },
            {
              key: "Referrer-Policy",
              value: "strict-origin-when-cross-origin",
            },
            { key: "X-Frame-Options", value: "DENY" },
            {
              key: "Permissions-Policy",
              value: "camera=(), microphone=(), geolocation=()",
            },
            {
              key: "Strict-Transport-Security",
              value: "max-age=63072000; includeSubDomains; preload",
            },
            {
              key: "Content-Security-Policy",
              value: buildCsp(),
            },
            ...(isNonProdDeployment
              ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
              : []),
          ];

          return [
            {
              source: "/:path*",
              headers: securityHeaders,
            },
          ];
        },
      }
    : {}),
};

const analyzeBundles = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

export default analyzeBundles(nextConfig);
