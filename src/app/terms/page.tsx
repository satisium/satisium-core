import type { Metadata } from "next";
import Link from "next/link";
import { LegalFooter } from "@/components/layout/legal-footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service and usage conditions for ${siteConfig.name}.`,
};

export default function TermsPage() {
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
          Terms of Service
        </h1>
      </header>

      <article className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section className="space-y-2">
          <h2 className="font-heading text-base font-medium text-foreground">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing and using {siteConfig.name}, documentation, or
            associated services, you agree to be bound by these Terms of
            Service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-base font-medium text-foreground">
            2. License &amp; Intellectual Property
          </h2>
          <p>
            You retain all ownership rights to any applications, code, or
            content you create using {siteConfig.name}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-base font-medium text-foreground">
            3. Disclaimer of Warranties
          </h2>
          <p>
            The software and documentation are provided &ldquo;as is&rdquo;,
            without warranty of any kind, express or implied, including but not
            limited to merchantability, fitness for a particular purpose, and
            non-infringement.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-base font-medium text-foreground">
            4. Governing Law
          </h2>
          <p>
            These terms are governed by the laws of{" "}
            {siteConfig.legal.jurisdiction}.
          </p>
        </section>
      </article>

      <LegalFooter />
    </main>
  );
}
