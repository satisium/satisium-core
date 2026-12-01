import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const isRelease = process.argv.includes("--release");
const invariantsOnly = process.argv.includes("--invariants-only");

function walk(dir, filterFn) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walk(full, filterFn));
    } else if (filterFn(full)) {
      out.push(path.relative(root, full).replace(/\\/g, "/"));
    }
  }
  return out;
}

function runInvariants() {
  const failures = [];

  // 1. Domain purity: pillar === "design" must use *.satisium.com
  const siteSrc = fs.readFileSync(
    path.join(root, "src/config/site.ts"),
    "utf8",
  );
  const pillarMatch = siteSrc.match(/pillar:\s*["']([^"']+)["']/);
  const domainMatch = siteSrc.match(/domain:\s*["']([^"']+)["']/);
  if (
    pillarMatch?.[1] === "design" &&
    !domainMatch?.[1]?.endsWith(".satisium.com")
  ) {
    failures.push(
      `Domain purity failed: pillar is "design" but domain "${domainMatch?.[1]}" does not end with ".satisium.com".`,
    );
  }

  // 2. Zero-key env parity: .env.example <-> src/lib/env.ts & no .env.local required
  const exampleKeys = new Set(
    fs
      .readFileSync(path.join(root, ".env.example"), "utf8")
      .split("\n")
      .map((line) => line.match(/^([A-Z0-9_]+)=/)?.[1])
      .filter(Boolean),
  );
  const envSrc = fs.readFileSync(path.join(root, "src/lib/env.ts"), "utf8");
  const codeKeys = new Set(
    Array.from(envSrc.matchAll(/(NEXT_PUBLIC_[A-Z0-9_]+)\s*:/g), (m) => m[1]),
  );
  for (const k of exampleKeys) {
    if (!k.startsWith("NEXT_PUBLIC_")) continue;
    if (!codeKeys.has(k)) {
      failures.push(
        `Env parity failed: ${k} in .env.example is missing from src/lib/env.ts.`,
      );
    }
  }
  for (const k of codeKeys) {
    if (!exampleKeys.has(k)) {
      failures.push(
        `Env parity failed: ${k} in src/lib/env.ts is missing from .env.example.`,
      );
    }
  }

  // 3. Zero ghost paths in AGENTS.md, knip.json, vitest.config.ts
  const agentsTxt = fs.readFileSync(path.join(root, "AGENTS.md"), "utf8");
  const agentsPaths = Array.from(
    agentsTxt.matchAll(/`([a-zA-Z0-9_./-]+\.(?:ts|tsx|json|md|mjs))`/g),
    (m) => m[1],
  );
  for (const p of agentsPaths) {
    const resolved = fs.existsSync(path.join(root, p))
      ? p
      : fs.existsSync(path.join(root, "src", p))
        ? `src/${p}`
        : null;
    if (!resolved) {
      failures.push(`Ghost path in AGENTS.md: "${p}" does not exist on disk.`);
    }
  }

  const knipCfg = JSON.parse(
    fs.readFileSync(path.join(root, "knip.json"), "utf8"),
  );
  for (const p of knipCfg.ignore ?? []) {
    if (!p.includes("*")) {
      if (!fs.existsSync(path.join(root, p))) {
        failures.push(
          `Ghost path in knip.json ignore: "${p}" does not exist on disk.`,
        );
      }
    } else {
      const base = p.split("*")[0].replace(/\/$/, "");
      if (base && !fs.existsSync(path.join(root, base))) {
        failures.push(
          `Ghost base path in knip.json ignore: "${base}" does not exist on disk.`,
        );
      }
    }
  }

  const vitestSrc = fs.readFileSync(
    path.join(root, "vitest.config.ts"),
    "utf8",
  );
  if (
    !vitestSrc.includes("src/core") ||
    !vitestSrc.includes("isolation.test.tsx")
  ) {
    failures.push(
      "vitest.config.ts must include src/core/**/*.test.ts and isolation.test.tsx.",
    );
  }

  // 4. OKLCH / zero raw hex-gray or Tailwind gray scales across src/components/** and src/app/**
  const hexExempt = new Set([
    "src/app/api/og/route.tsx",
    "src/app/manifest.ts",
    "src/app/layout.tsx",
    "src/components/icons.tsx",
    "src/components/satisium-logo.tsx",
    "src/app/globals.css",
    "src/app/satisium-tokens.css",
  ]);
  const uiFiles = [
    ...walk(path.join(root, "src/components"), (f) => /\.(ts|tsx)$/.test(f)),
    ...walk(path.join(root, "src/app"), (f) => /\.(ts|tsx|css)$/.test(f)),
  ];
  const rawGrayRe =
    /\b(?:bg|text|border|ring)-(?:zinc|slate|neutral|gray|stone)-\d{2,3}\b/;
  const rawHexRe = /#[0-9a-fA-F]{3,8}\b/;
  for (const rel of uiFiles) {
    if (hexExempt.has(rel)) continue;
    const content = fs.readFileSync(path.join(root, rel), "utf8");
    if (rawGrayRe.test(content)) {
      failures.push(
        `Design token violation: raw Tailwind gray scale in ${rel}.`,
      );
    }
    if (rawHexRe.test(content)) {
      failures.push(`Design token violation: raw hex color in ${rel}.`);
    }
  }

  // 5. Typed ROUTES check: no hardcoded internal href="/..." literals in src/components/**
  const compFiles = walk(path.join(root, "src/components"), (f) =>
    /\.(ts|tsx)$/.test(f),
  );
  for (const rel of compFiles) {
    const content = fs.readFileSync(path.join(root, rel), "utf8");
    if (/href=["']\/[^"']*["']/.test(content)) {
      failures.push(
        `Typed ROUTES violation: hardcoded href="/..." in ${rel}. Use ROUTES from @/lib/routes.`,
      );
    }
  }

  // 6. Required infra & security header artifacts exist on disk
  for (const reqFile of [".agents/rules/infra.md", "public/_headers"]) {
    if (!fs.existsSync(path.join(root, reqFile))) {
      failures.push(`Missing required file on disk: "${reqFile}".`);
    }
  }

  // 7. Zero legacy verification / Vercel references in src/, .github/, .env.example, package.json
  const forbiddenTargets = [
    ...walk(path.join(root, "src"), () => true),
    ...walk(path.join(root, ".github"), () => true),
    ".env.example",
    "package.json",
  ];
  for (const rel of forbiddenTargets) {
    const absPath = path.join(root, rel);
    if (!fs.existsSync(absPath)) continue;
    const content = fs.readFileSync(absPath, "utf8");
    if (content.includes("NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION")) {
      failures.push(
        `Legacy verification violation: NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION found in ${rel}.`,
      );
    }
    if (/vercel/i.test(content)) {
      failures.push(`Forbidden platform reference: "vercel" found in ${rel}.`);
    }
  }

  // 8. Dynamic SEO routes (sitemap.ts & robots.ts) must use siteConfig.url with zero hardcoded https://
  for (const seoRel of ["src/app/sitemap.ts", "src/app/robots.ts"]) {
    const seoAbs = path.join(root, seoRel);
    if (!fs.existsSync(seoAbs)) {
      failures.push(`Missing required SEO route: "${seoRel}".`);
      continue;
    }
    const seoContent = fs.readFileSync(seoAbs, "utf8");
    if (!seoContent.includes("siteConfig.url")) {
      failures.push(
        `SEO invariant failed: ${seoRel} must reference siteConfig.url.`,
      );
    }
    if (/https:\/\//.test(seoContent)) {
      failures.push(
        `SEO invariant failed: ${seoRel} must not hardcode literal https:// URLs.`,
      );
    }
  }

  // 9. Cloudflare Pages _headers CSP & preview noindex enforcement
  const headersPath = path.join(root, "public/_headers");
  if (fs.existsSync(headersPath)) {
    const headersContent = fs.readFileSync(headersPath, "utf8");
    if (
      !/https:\/\/:project\.pages\.dev\/\*\r?\n\s+X-Robots-Tag:\s*noindex\b/.test(
        headersContent,
      )
    ) {
      failures.push(
        'Headers invariant failed: public/_headers must declare "https://:project.pages.dev/*" with "X-Robots-Tag: noindex".',
      );
    }
    const requiredTelemetryDomains = [
      "www.googletagmanager.com",
      "www.google-analytics.com",
      "region1.google-analytics.com",
      "*.google-analytics.com",
      "*.analytics.google.com",
      "us.i.posthog.com",
      "us-assets.i.posthog.com",
    ];
    for (const domain of requiredTelemetryDomains) {
      if (!headersContent.includes(domain)) {
        failures.push(
          `Headers CSP invariant failed: public/_headers missing required telemetry domain "${domain}".`,
        );
      }
    }
    for (const banned of ["'unsafe-eval'", "cdn.jsdelivr.net"]) {
      if (headersContent.includes(banned)) {
        failures.push(
          `Headers CSP invariant failed: public/_headers contains banned pattern "${banned}".`,
        );
      }
    }
  }

  if (failures.length > 0) {
    for (const f of failures) console.error(`  ✗ ${f}`);
    return false;
  }
  console.log("  ✓ Domain purity (*.satisium.com for pillar=design)");
  console.log(`  ✓ Zero-key env parity (${exampleKeys.size} vars)`);
  console.log("  ✓ Zero ghost paths (AGENTS.md, knip.json, vitest.config.ts)");
  console.log("  ✓ OKLCH token purity (no raw hex or Tailwind gray scales)");
  console.log(
    '  ✓ Typed ROUTES check (no hardcoded href="/..." in src/components)',
  );
  console.log(
    "  ✓ Required infra artifacts (.agents/rules/infra.md, public/_headers)",
  );
  console.log(
    "  ✓ Clean env/platform surface (zero site-verification or vercel refs)",
  );
  console.log(
    "  ✓ Dynamic SEO routes (sitemap.ts & robots.ts use siteConfig.url)",
  );
  console.log(
    "  ✓ Security headers & CSP (GA4 + PostHog domains, pages.dev noindex, zero unsafe-eval)",
  );
  return true;
}

const checks = [
  { name: "lint", args: ["lint"] },
  { name: "typecheck", args: ["typecheck"] },
  { name: "knip", args: ["knip"] },
  { name: "test", args: ["test"] },
  { name: "build", args: ["build"] },
];

if (invariantsOnly) {
  console.log("\n▶ Running repository invariants...");
  const invPassed = runInvariants();
  process.exit(invPassed ? 0 : 1);
}

const results = [];
let hasFailure = false;

for (const check of checks) {
  console.log(`\n▶ Running pnpm ${check.args.join(" ")}...`);
  const start = Date.now();
  const proc = spawnSync("pnpm", check.args, {
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  const durationMs = Date.now() - start;
  const passed = proc.status === 0;
  if (!passed) hasFailure = true;
  results.push({ name: check.name, passed, durationMs });
}

console.log("\n▶ Running repository invariants...");
const invStart = Date.now();
const invPassed = runInvariants();
if (!invPassed) hasFailure = true;
results.push({
  name: "invariants",
  passed: invPassed,
  durationMs: Date.now() - invStart,
});

if (isRelease) {
  console.log("\n▶ Running release readiness gate check...");
  const start = Date.now();
  let releasePassed = true;
  try {
    const readiness = JSON.parse(
      fs.readFileSync(path.join(root, ".satisium/readiness.json"), "utf8"),
    );
    const releases = JSON.parse(
      fs.readFileSync(path.join(root, ".satisium/plan/releases.json"), "utf8"),
    );
    const siteSrc = fs.readFileSync(
      path.join(root, "src/config/site.ts"),
      "utf8",
    );
    const appIdMatch = siteSrc.match(/appId:\s*["']([^"']+)["']/);
    const targetStage = releases.current_stage ?? readiness.current_stage;
    const appId = appIdMatch?.[1] ?? "template";

    if (targetStage !== "alpha" && appId === "template") {
      console.error(
        `Release gate failed: appId is still "template" while stage is "${targetStage}".`,
      );
      releasePassed = false;
    }

    const stageGates = readiness.gates?.[targetStage] ?? {};
    const pendingGates = Object.entries(stageGates)
      .filter(([, status]) => status === "pending")
      .map(([gate]) => gate);

    if (pendingGates.length > 0) {
      console.error(
        `Release gate failed: stage "${targetStage}" has pending gates: ${pendingGates.join(", ")}`,
      );
      releasePassed = false;
    }
  } catch (err) {
    console.error("Release gate check errored:", err);
    releasePassed = false;
  }

  if (!releasePassed) hasFailure = true;
  results.push({
    name: "readiness",
    passed: releasePassed,
    durationMs: Date.now() - start,
  });
}

console.log("\n=== Satisium Doctor Summary ===");
for (const r of results) {
  const icon = r.passed ? "PASS" : "FAIL";
  const seconds = (r.durationMs / 1000).toFixed(2);
  console.log(`[${icon}] ${r.name.padEnd(11)} (${seconds}s)`);
}

if (hasFailure) {
  process.exit(1);
}
