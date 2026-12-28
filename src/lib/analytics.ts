import posthog from "posthog-js";
import { siteConfig } from "@/config/site";
import { hasConsent } from "@/lib/consent-utils";
import { env } from "@/lib/env";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function isAnalyticsEnabled(
  nodeEnv: string | undefined = process.env.NODE_ENV,
  appEnv: string | undefined = process.env.NEXT_PUBLIC_APP_ENV,
  cfPagesBranch: string | undefined = process.env.NEXT_PUBLIC_CF_PAGES_BRANCH,
): boolean {
  if (nodeEnv !== "production") return false;
  if (cfPagesBranch && cfPagesBranch !== "main") return false;
  if (appEnv && appEnv !== "production") return false;
  return cfPagesBranch === "main" || appEnv === "production";
}

export function initGa4(
  measurementId: string,
  dimensions: Record<string, string>,
): void {
  if (typeof window === "undefined" || !isAnalyticsEnabled()) return;
  if (!measurementId) return;

  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // gtag.js requires the Arguments object; plain rest-param Arrays are silently ignored.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }

  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    ...dimensions,
    send_page_view: true,
  });

  if (!document.getElementById("satisium-ga4-script")) {
    const script = document.createElement("script");
    script.id = "satisium-ga4-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }
}

export function updateGa4Consent(analyticsGranted: boolean): void {
  if (typeof window === "undefined" || !isAnalyticsEnabled()) return;

  window.gtag?.("consent", "update", {
    analytics_storage: analyticsGranted ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

export async function trackEvent(
  eventName: string,
  properties?: Record<string, unknown>,
): Promise<void> {
  if (typeof window === "undefined" || !isAnalyticsEnabled() || !hasConsent()) {
    return;
  }

  const enrichedProperties = {
    ...properties,
    ecosystem: siteConfig.ecosystem,
    group: siteConfig.group,
    product_type: siteConfig.productType,
    app_id: siteConfig.appId,
    app_name: siteConfig.appName,
    surface: siteConfig.surface,
    app_version: siteConfig.version,
  };

  if (posthog.__loaded || env.NEXT_PUBLIC_POSTHOG_KEY) {
    posthog.capture(eventName, enrichedProperties);
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, enrichedProperties);
  }
}

export function captureError(
  error: unknown,
  context?: Record<string, unknown>,
): void {
  if (typeof window === "undefined" || !isAnalyticsEnabled()) return;

  if (posthog.__loaded) {
    posthog.captureException(error, context);
  }
}
