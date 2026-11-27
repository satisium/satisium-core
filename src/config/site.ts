import { env } from "@/lib/env";

export type AppStage = "alpha" | "beta" | "v1";
export type EcosystemPillar = "design" | "labs";
export type ProductCluster =
  | "infrastructure"
  | "brain-economy"
  | "management"
  | "visual-primitives"
  | "polish"
  | "layout"
  | "build"
  | "ship"
  | "engagement"
  | "collaboration"
  | "moonshots";
export type ProductType = "library" | "saas" | "studio" | "cli" | "devtool";

export const siteConfig = {
  ecosystem: "satisium" as const,
  pillar: "design" as EcosystemPillar,
  cluster: "build" as ProductCluster,
  productType: "devtool" as ProductType,
  appId: "template",
  appName: "Satisium App",
  name: "Satisium App",
  shortName: "Satisium",
  titleTemplate: "%s | Satisium App",
  defaultTitle: "Satisium App | Satisium",
  tagline: "Quiet precision for design engineering.",
  description:
    "Reusable, zero-bloat Next.js App Router starter template for Satisium Design products.",
  attribution: "A tool by Satisium",
  brandAccent: "#f2470c",
  domain: "app.satisium.com",
  url:
    env.NEXT_PUBLIC_APP_URL ??
    env.NEXT_PUBLIC_SITE_URL ??
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "https://app.satisium.com"),
  stage: "alpha" as AppStage,
  surface: "web" as const,
  version: process.env.NEXT_PUBLIC_APP_VERSION ?? "0.1.0",
  social: {
    x: "https://x.com/iamsatish4564",
    twitterHandle: "@iamsatish4564",
    github: "https://github.com/satisium",
    discord: "https://discord.gg/satisium",
  },
  legal: {
    company: "Satisium",
    jurisdiction: "India",
    updated: "2026-01-01",
    contactEmail: "satisiumhq@gmail.com",
  },
} as const;
