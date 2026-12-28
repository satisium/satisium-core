import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  type AppStage,
  type AppSurface,
  type EcosystemGroup,
  type EcosystemPillar,
  type ProductType,
  type SiteConfig,
  siteConfig,
} from "@/config/site";
import { CONSENT_KEY } from "@/lib/consent";

const { captureMock, captureExceptionMock } = vi.hoisted(() => ({
  captureMock: vi.fn(),
  captureExceptionMock: vi.fn(),
}));

vi.mock("posthog-js", () => ({
  default: {
    __loaded: true,
    capture: captureMock,
    captureException: captureExceptionMock,
  },
}));

import { captureError, isAnalyticsEnabled, trackEvent } from "@/lib/analytics";

function stubBrowser(consentValue: string | null, gtagMock = vi.fn()) {
  const storage = new Map<string, string>();
  if (consentValue !== null) {
    storage.set(CONSENT_KEY, consentValue);
  }
  vi.stubGlobal("window", { gtag: gtagMock });
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => {
      storage.set(key, value);
    },
    removeItem: (key: string) => {
      storage.delete(key);
    },
  });
  return { gtagMock };
}

describe("siteConfig taxonomy contract", () => {
  it("conforms to the locked Satisium SiteConfig taxonomy and canonical socials", () => {
    const config: SiteConfig = siteConfig;
    const pillar: EcosystemPillar = config.pillar;
    const group: EcosystemGroup = config.group;
    const productType: ProductType = config.productType;
    const stage: AppStage = config.stage;
    const surface: AppSurface = config.surface;

    expect(config.ecosystem).toBe("satisium");
    expect(pillar).toBe("design");
    expect(group).toBe("org");
    expect(productType).toBe("hub");
    expect(stage).toBe("alpha");
    expect(surface).toBe("web");
    expect(config.social.discord).toBe("https://discord.gg/hKz3jqAnAj");
    expect(config.social.x).toBe("https://x.com/satisium");
    expect(config.social.instagram).toBe("https://www.instagram.com/satisium/");
    expect(config.social.github).toBe("https://github.com/satisium");
  });
});

describe("analytics helpers", () => {
  beforeEach(() => {
    captureMock.mockReset();
    captureExceptionMock.mockReset();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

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

  it("safely no-ops trackEvent and captureError when analytics is disabled", async () => {
    await expect(trackEvent("test_event")).resolves.toBeUndefined();
    expect(() => captureError(new Error("test"))).not.toThrow();
    expect(captureMock).not.toHaveBeenCalled();
  });

  it("fires zero events when consent is pending or declined in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_APP_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_CF_PAGES_BRANCH", "main");

    const pending = stubBrowser(null);
    await trackEvent("cta_clicked", { surface: "hero" });
    expect(captureMock).not.toHaveBeenCalled();
    expect(pending.gtagMock).not.toHaveBeenCalled();

    const declined = stubBrowser("declined");
    await trackEvent("cta_clicked", { surface: "hero" });
    expect(captureMock).not.toHaveBeenCalled();
    expect(declined.gtagMock).not.toHaveBeenCalled();
  });

  it("fires zero events when consented on dev or non-main preview branches", async () => {
    vi.stubEnv("NODE_ENV", "development");
    const dev = stubBrowser("accepted");
    await trackEvent("cta_clicked");
    expect(captureMock).not.toHaveBeenCalled();
    expect(dev.gtagMock).not.toHaveBeenCalled();

    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_APP_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_CF_PAGES_BRANCH", "feat/preview");
    const preview = stubBrowser("accepted");
    await trackEvent("cta_clicked");
    expect(captureMock).not.toHaveBeenCalled();
    expect(preview.gtagMock).not.toHaveBeenCalled();
  });

  it("emits accurate app_id, app_name, and app_version when consented in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_APP_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_CF_PAGES_BRANCH", "main");
    const { gtagMock } = stubBrowser("accepted");

    await trackEvent("cta_clicked", { source: "header" });

    const expectedPayload = {
      source: "header",
      ecosystem: siteConfig.ecosystem,
      group: siteConfig.group,
      product_type: siteConfig.productType,
      app_id: siteConfig.appId,
      app_name: siteConfig.appName,
      surface: siteConfig.surface,
      app_version: siteConfig.version,
    };
    expect(captureMock).toHaveBeenCalledTimes(1);
    expect(captureMock).toHaveBeenCalledWith("cta_clicked", expectedPayload);
    expect(gtagMock).toHaveBeenCalledTimes(1);
    expect(gtagMock).toHaveBeenCalledWith(
      "event",
      "cta_clicked",
      expectedPayload,
    );
  });
});

describe("analytics & CSP invariants", () => {
  it("pushes Arguments objects (not plain Arrays) into window.dataLayer", async () => {
    const prevWindow = globalThis.window;
    const prevDocument = globalThis.document;
    const dataLayer: unknown[] = [];

    vi.resetModules();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_APP_ENV", "production");

    const fakeWindow = { dataLayer } as unknown as Window & typeof globalThis;
    const fakeDocument = {
      getElementById: () => null,
      createElement: () => ({ id: "", async: false, src: "" }),
      head: { appendChild: () => undefined },
    } as unknown as Document;

    Object.defineProperty(globalThis, "window", {
      value: fakeWindow,
      configurable: true,
    });
    Object.defineProperty(globalThis, "document", {
      value: fakeDocument,
      configurable: true,
    });

    try {
      const { initGa4 } = await import("../analytics");
      initGa4("G-TEST123456", { app_id: "core-test" });

      expect(dataLayer.length).toBeGreaterThan(0);
      expect(Object.prototype.toString.call(dataLayer[0])).toBe(
        "[object Arguments]",
      );
      expect(Array.isArray(dataLayer[0])).toBe(false);
    } finally {
      Object.defineProperty(globalThis, "window", {
        value: prevWindow,
        configurable: true,
      });
      Object.defineProperty(globalThis, "document", {
        value: prevDocument,
        configurable: true,
      });
      vi.unstubAllEnvs();
    }
  });

  it("allows Cloudflare Web Analytics and assets origins in public/_headers CSP", async () => {
    const fs = await import("node:fs");
    const path = await import("node:path");
    const headers = fs.readFileSync(
      path.resolve(process.cwd(), "public/_headers"),
      "utf8",
    );
    const cspLine = headers
      .split("\n")
      .find((line) => line.trim().startsWith("Content-Security-Policy:"));

    expect(cspLine).toBeDefined();
    expect(cspLine).toMatch(
      /script-src[^;]*https:\/\/static\.cloudflareinsights\.com/,
    );
    expect(cspLine).toMatch(
      /connect-src[^;]*https:\/\/cloudflareinsights\.com/,
    );
    expect(cspLine).toMatch(/connect-src[^;]*https:\/\/assets\.satisium\.com/);
  });
});
