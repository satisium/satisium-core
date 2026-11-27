import Link from "next/link";
import { ExampleContainer } from "@/components/example.container";
import { SatisiumLogo } from "@/components/satisium-logo";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/lib/routes";

export default function HomePage() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-screen max-w-2xl flex-col justify-between px-6 py-16"
    >
      <div className="space-y-10">
        <header className="space-y-4 border-b border-border pb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <SatisiumLogo size={32} />
              <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                {siteConfig.ecosystem} / {siteConfig.pillar}
              </span>
            </div>
            <Badge variant="outline" className="uppercase">
              {siteConfig.stage}
            </Badge>
          </div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            {siteConfig.name}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {siteConfig.tagline} {siteConfig.description}
          </p>
        </header>

        <ExampleContainer />
      </div>

      <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
        <span>{siteConfig.domain}</span>
        <nav aria-label="Legal" className="flex items-center gap-4">
          <Link
            href={ROUTES.privacy}
            className="transition-colors hover:text-foreground"
          >
            Privacy
          </Link>
          <Link
            href={ROUTES.terms}
            className="transition-colors hover:text-foreground"
          >
            Terms
          </Link>
          <Link
            href={ROUTES.cookies}
            className="transition-colors hover:text-foreground"
          >
            Cookies
          </Link>
        </nav>
      </footer>
    </main>
  );
}
