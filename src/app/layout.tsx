import type { Metadata, Viewport } from "next";
import {
  Caveat,
  IBM_Plex_Mono,
  Inter,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import localFont from "next/font/local";
import { Suspense } from "react";
import { SkipLink } from "@/components/layout/skip-link";
import PostHogPageView from "@/components/posthog-pageview";
import { RootProviders } from "@/components/providers/root-providers";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import "./globals.css";

const fontBrand = localFont({
  src: "../../public/nulshock.bold.otf",
  variable: "--font-brand",
  display: "swap",
  weight: "700",
});

const fontHeading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const fontCode = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
});

const fontCaveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const fontEditorial = Newsreader({
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    template: siteConfig.titleTemplate,
    default: siteConfig.defaultTitle,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
    languages: { "en-US": "/" },
    types: {
      "text/plain": "/llms.txt",
    },
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: siteConfig.social.twitterHandle,
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/api/og"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        fontBrand.variable,
        fontHeading.variable,
        fontBody.variable,
        fontCode.variable,
        fontCaveat.variable,
        fontEditorial.variable,
      )}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  name: "The Satisium Umbrella",
                  url: "https://satisium.com",
                  sameAs: [siteConfig.social.x, siteConfig.social.github],
                },
                {
                  "@type": "WebSite",
                  name: siteConfig.appName,
                  url: siteConfig.url,
                  description: siteConfig.description,
                  inLanguage: "en-US",
                },
                {
                  "@type": "WebApplication",
                  name: siteConfig.appName,
                  description: siteConfig.description,
                  url: siteConfig.url,
                  applicationCategory: "DeveloperApplication",
                  operatingSystem: "Web",
                  offers: {
                    "@type": "Offer",
                    price: "0",
                    priceCurrency: "USD",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-body text-foreground antialiased">
        <SkipLink />
        <RootProviders>
          <Suspense fallback={null}>
            <PostHogPageView />
          </Suspense>
          {children}
        </RootProviders>
      </body>
    </html>
  );
}
