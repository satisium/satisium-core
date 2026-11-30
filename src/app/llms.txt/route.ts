import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.tagline}`,
    "",
    siteConfig.description,
    "",
    "## Metadata",
    `- Ecosystem: ${siteConfig.ecosystem}`,
    `- Pillar: ${siteConfig.pillar}`,
    `- Stage: ${siteConfig.stage}`,
    `- URL: ${siteConfig.url}`,
    "",
    "## Routes",
    `- Home: ${siteConfig.url}/`,
    `- Privacy: ${siteConfig.url}/privacy`,
    `- Terms: ${siteConfig.url}/terms`,
    `- Cookies: ${siteConfig.url}/cookies`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
