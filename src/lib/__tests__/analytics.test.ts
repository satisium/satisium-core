import { describe, expect, it } from "vitest";
import { captureError, isAnalyticsEnabled, track } from "@/lib/analytics";

describe("analytics helpers", () => {
  it("gates analytics strictly to production non-preview/non-dev environments", () => {
    expect(isAnalyticsEnabled("development", undefined)).toBe(false);
    expect(isAnalyticsEnabled("production", "preview")).toBe(false);
    expect(isAnalyticsEnabled("production", "development")).toBe(false);
    expect(isAnalyticsEnabled("production", "production")).toBe(true);
    expect(isAnalyticsEnabled("production", undefined)).toBe(true);
    expect(
      isAnalyticsEnabled("production", undefined, "preview", undefined),
    ).toBe(false);
    expect(
      isAnalyticsEnabled("production", undefined, "production", "feat/test"),
    ).toBe(false);
    expect(
      isAnalyticsEnabled("production", undefined, "production", "main"),
    ).toBe(true);
  });

  it("safely no-ops track and captureError when analytics is disabled", () => {
    expect(() => track("test_event")).not.toThrow();
    expect(() => captureError(new Error("test"))).not.toThrow();
  });
});
