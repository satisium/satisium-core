import { describe, expect, it } from "vitest";
import {
  captureError,
  isAnalyticsEnabled,
  track,
  trackEvent,
} from "@/lib/analytics";

describe("analytics helpers", () => {
  it("gates analytics strictly to production main/production deployments", () => {
    expect(isAnalyticsEnabled("development", undefined, undefined)).toBe(false);
    expect(isAnalyticsEnabled("production", undefined, undefined)).toBe(false);
    expect(isAnalyticsEnabled("production", "preview", undefined)).toBe(false);
    expect(isAnalyticsEnabled("production", "development", undefined)).toBe(
      false,
    );
    expect(isAnalyticsEnabled("production", "production", "feat/test")).toBe(
      false,
    );
    expect(isAnalyticsEnabled("production", "preview", "main")).toBe(false);
    expect(isAnalyticsEnabled("production", "production", undefined)).toBe(
      true,
    );
    expect(isAnalyticsEnabled("production", undefined, "main")).toBe(true);
    expect(isAnalyticsEnabled("production", "production", "main")).toBe(true);
  });

  it("safely no-ops track, trackEvent, and captureError when analytics is disabled", async () => {
    expect(() => track("test_event")).not.toThrow();
    await expect(trackEvent("test_event")).resolves.toBeUndefined();
    expect(() => captureError(new Error("test"))).not.toThrow();
  });
});
