import type { Metadata } from "next";
import Link from "next/link";
import { LegalFooter } from "@/components/layout/legal-footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Cookie policy and local storage transparency for ${siteConfig.name}.`,
};

export default function CookiesPage() {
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
          Cookie Policy
        </h1>
      </header>

      <article className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section className="space-y-2">
          <h2 className="font-heading text-base font-medium text-foreground">
            1. Strictly Necessary &amp; Preference Storage
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <code className="font-mono text-xs text-foreground">theme</code>:
              Stores your preferred color mode (light, dark, or system).
            </li>
            <li>
              <code className="font-mono text-xs text-foreground">
                satisium_consent_v1
              </code>
              : Stores your analytics and cookie consent choice.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-base font-medium text-foreground">
            2. Analytics &amp; Performance (Consent-Gated)
          </h2>
          <p>
            Optional PostHog telemetry is only activated after explicit consent.
            {siteConfig.name} uses zero third-party advertising cookies.
          </p>
        </section>
      </article>

      <LegalFooter />
    </main>
  );
}
