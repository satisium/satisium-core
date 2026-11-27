import type { Metadata } from "next";
import Link from "next/link";
import { LegalFooter } from "@/components/layout/legal-footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy and data collection transparency for ${siteConfig.name}.`,
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <header className="space-y-2 border-b border-border pb-6">
        <Link
          href="/"
          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Back to {siteConfig.name}
        </Link>
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          Privacy Policy
        </h1>
      </header>

      <article className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section className="space-y-2">
          <h2 className="font-heading text-base font-medium text-foreground">
            1. Overview
          </h2>
          <p>
            We respect your privacy and are committed to protecting any personal
            data we handle. This policy explains how {siteConfig.name} collects,
            uses, and protects information when you visit or use our services.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-base font-medium text-foreground">
            2. Analytics &amp; Tracking
          </h2>
          <p>
            When configured, we run product analytics via PostHog to understand
            how our software is used:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong className="text-foreground">Consent-Gated:</strong>{" "}
              Analytics are only recorded if you accept our consent banner.
            </li>
            <li>
              <strong className="text-foreground">Zero PII:</strong> We do not
              collect names, email addresses, IP addresses, or sensitive project
              files in telemetry.
            </li>
            <li>
              <strong className="text-foreground">Opt-Out:</strong> You can
              decline or change your consent at any time.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-base font-medium text-foreground">
            3. Contact &amp; Rights
          </h2>
          <p>
            If you have questions about this policy or wish to exercise data
            rights, contact us at{" "}
            <a
              href={`mailto:${siteConfig.legal.contactEmail}`}
              className="underline underline-offset-4 hover:text-foreground"
            >
              {siteConfig.legal.contactEmail}
            </a>
            .
          </p>
        </section>
      </article>

      <LegalFooter />
    </main>
  );
}
