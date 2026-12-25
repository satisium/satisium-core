import type { Metadata, Viewport } from "next";
import {
  Antonio,
  IBM_Plex_Mono,
  Inter,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Suspense } from "react";
import { SkipLink } from "@/components/layout/skip-link";
import PostHogPageView from "@/components/posthog-pageview";
import { RootProviders } from "@/components/providers/root-providers";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import "./globals.css";

const fontDisplay = Antonio({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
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
        url: "https://assets.satisium.com/brand/og/v2/home.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@satisium",
    creator: siteConfig.social.twitterHandle,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: "https://assets.satisium.com/brand/og/v2/home.png",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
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
        fontDisplay.variable,
        fontHeading.variable,
        fontBody.variable,
        fontCode.variable,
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
                  name: "Satisium",
                  url: "https://satisium.com",
                  founder: {
                    "@type": "Person",
                    name: "Satish Kumar",
                    url: "https://x.com/iamsatish4564",
                  },
                  sameAs: [
                    "https://satisium.com",
                    siteConfig.social.x,
                    siteConfig.social.threads,
                    siteConfig.social.instagram,
                    siteConfig.social.github,
                    siteConfig.social.discord,
                  ].filter(Boolean),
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
      <body className="min-h-screen bg-background text-foreground antialiased">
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
