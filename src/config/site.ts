import { env } from "@/lib/env";

export type EcosystemPillar = "design" | "market" | "labs";
/** Aligned with satisium-org/ontology/params.json taxonomy.groups (ADR-020). */
export type EcosystemGroup =
  "org" | "plan" | "design" | "build" | "market-media" | "talent";
/** Aligned with satisium-org/ontology/params.json taxonomy.product_types (ADR-020). */
export type ProductType =
  | "hub"
  | "saas"
  | "studio"
  | "library"
  | "devtool"
  | "cli"
  | "marketplace"
  | "directory";
export type AppStage = "alpha" | "beta" | "v1";
/** Aligned with satisium-org/ontology/params.json taxonomy.surfaces (ADR-020). */
export type AppSurface = "web" | "docs" | "cli";

export interface SiteConfig {
  readonly ecosystem: "satisium";
  readonly pillar: EcosystemPillar;
  readonly group: EcosystemGroup;
  readonly productType: ProductType;
  readonly appId: string;
  readonly appName: string;
  readonly name: string;
  readonly shortName: string;
  readonly stage: AppStage;
  readonly surface: AppSurface;
  readonly version: string;
  readonly domain: string;
  readonly url: string;
  readonly titleTemplate: string;
  readonly defaultTitle: string;
  readonly tagline: string;
  readonly description: string;
  readonly attribution: string;
  readonly social: {
    readonly x: string;
    readonly threads?: string;
    readonly twitterHandle: string;
    readonly github: string;
    readonly discord: string;
    readonly instagram: string;
  };
  readonly legal: {
    readonly company: string;
    readonly jurisdiction: string;
    readonly updated: string;
    readonly contactEmail: string;
  };
}

export const siteConfig = {
  ecosystem: "satisium",
  pillar: "design",
  group: "org",
  productType: "hub",
  // Overwritten by `scripts/provision-app.mjs --product <id>` when bootstrapping a product repo.
  appId: "template",
  appName: "Satisium App",
  name: "Satisium App",
  shortName: "Satisium",
  titleTemplate: "%s | Satisium App",
  defaultTitle: "Satisium App | Satisium",
  tagline: "Everything is Code.",
  description:
    "Reusable, zero-bloat Next.js App Router starter for Satisium Design products. Pre-wired for OKLCH tokens, SEO, analytics, and Cloudflare.",
  attribution: "A tool by Satisium",
  domain: "app.satisium.com",
  url:
    env.NEXT_PUBLIC_APP_URL ??
    env.NEXT_PUBLIC_SITE_URL ??
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "https://app.satisium.com"),
  stage: "alpha",
  surface: "web",
  version: process.env.NEXT_PUBLIC_APP_VERSION ?? "0.1.0",
  social: {
    x: "https://x.com/satisium",
    threads: "https://www.threads.com/@satisium",
    twitterHandle: "@iamsatish4564",
    github: "https://github.com/satisium",
    discord: "https://discord.gg/hKz3jqAnAj",
    instagram: "https://www.instagram.com/satisium/",
  },
  legal: {
    company: "Satisium",
    jurisdiction: "India",
    updated: "2026-01-01",
    contactEmail: "hello@satisium.com",
  },
} as const satisfies SiteConfig;
