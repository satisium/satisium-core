import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { features } from "@/lib/env";

export const dynamic = "force-dynamic";

/** Liveness + which optional integrations are live. Never exposes secret values. */
export async function GET() {
  return NextResponse.json({
    status: "ok",
    appId: siteConfig.appId,
    stage: siteConfig.stage,
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
    version: siteConfig.version,
    features,
  });
}
