"use client";

import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";
import { useEffect } from "react";
import { siteConfig } from "@/config/site";
import { initGa4, isAnalyticsEnabled, updateGa4Consent } from "@/lib/analytics";
import { useConsent } from "@/lib/consent";
import { hasConsent } from "@/lib/consent-utils";
import { env } from "@/lib/env";

export function CSPostHogProvider({ children }: { children: React.ReactNode }) {
  const { status } = useConsent();
  const posthogKey = env.NEXT_PUBLIC_POSTHOG_KEY;
  const gaId = env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  useEffect(() => {
    if (!isAnalyticsEnabled()) return;

    const analyticsGranted = status === "accepted" || hasConsent();

    if (gaId) {
      initGa4(gaId, {
        ecosystem: siteConfig.ecosystem,
        group: siteConfig.group,
        product_type: siteConfig.productType,
        app_id: siteConfig.appId,
        app_name: siteConfig.appName,
        surface: siteConfig.surface,
      });
      updateGa4Consent(analyticsGranted);
    }

    if (!posthogKey) return;

    if (analyticsGranted) {
      posthog.init(posthogKey, {
        api_host: env.NEXT_PUBLIC_POSTHOG_HOST,
        ui_host: "https://us.posthog.com",
        capture_pageview: false,
        capture_pageleave: true,
        capture_exceptions: true,
        person_profiles: "identified_only",
        disable_session_recording: true,
        cross_subdomain_cookie: true,
      });

      posthog.register({
        ecosystem: siteConfig.ecosystem,
        group: siteConfig.group,
        product_type: siteConfig.productType,
        app_id: siteConfig.appId,
        app_name: siteConfig.appName,
        surface: siteConfig.surface,
      });
    } else {
      posthog.opt_out_capturing();
    }
  }, [status, posthogKey, gaId]);

  return <PostHogProvider client={posthog}>{children}</PostHogProvider>;
}
