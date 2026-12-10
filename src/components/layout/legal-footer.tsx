import { siteConfig } from "@/config/site";

export function LegalFooter() {
  return (
    <footer
      data-type-role="caption"
      className="mt-16 border-t border-border pt-8 text-muted-foreground"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Last updated:{" "}
          <time dateTime={siteConfig.legal.updated}>
            {siteConfig.legal.updated}
          </time>{" "}
          &bull; {siteConfig.legal.company} ({siteConfig.legal.jurisdiction})
        </p>
        <p>
          Questions? Contact{" "}
          <a
            href={`mailto:${siteConfig.legal.contactEmail}`}
            className="underline underline-offset-4 hover:text-foreground"
          >
            {siteConfig.legal.contactEmail}
          </a>
        </p>
      </div>
    </footer>
  );
}
