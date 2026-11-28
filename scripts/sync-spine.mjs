#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CORE_ROOT = path.resolve(__dirname, "..");
const MANIFEST_PATH = path.join(CORE_ROOT, "spine-manifest.json");

function loadJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function overlapsAppOwned(file, appOwned) {
  return appOwned.some((rule) =>
    rule.endsWith("/") ? file.startsWith(rule) : file === rule,
  );
}

const args = process.argv.slice(2);
const validateOnly = args.includes("--validate");
const dryRun = args.includes("--dry-run");
const targetArg = args.find((a) => !a.startsWith("--"));

if (!fs.existsSync(MANIFEST_PATH)) {
  console.error("ERROR: spine-manifest.json not found in satisium-core root.");
  process.exit(1);
}

const manifest = loadJson(MANIFEST_PATH);
const umbrellaOwned = manifest.umbrella_owned ?? [];
const appOwned = manifest.app_owned ?? [];

// 1. Strict manifest validation (zero ghost paths, zero ownership overlap)
const errors = [];
for (const rel of umbrellaOwned) {
  if (overlapsAppOwned(rel, appOwned)) {
    errors.push(`Ownership conflict: "${rel}" matches app_owned.`);
  }
  const abs = path.join(CORE_ROOT, rel);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
    errors.push(`Missing umbrella_owned file on disk: "${rel}"`);
  }
}

if (errors.length > 0) {
  console.error("Manifest validation FAILED:");
  for (const err of errors) console.error(`  ✗ ${err}`);
  process.exit(1);
}

if (validateOnly) {
  console.log(
    `✔ spine-manifest.json valid (${umbrellaOwned.length} umbrella_owned files verified on disk, 0 conflicts).`,
  );
  process.exit(0);
}

if (!targetArg) {
  console.error(
    "Usage:\n  node scripts/sync-spine.mjs --validate\n  node scripts/sync-spine.mjs <target-repo-path> [--dry-run]",
  );
  process.exit(1);
}

const targetRoot = path.resolve(process.cwd(), targetArg);
if (!fs.existsSync(targetRoot) || !fs.statSync(targetRoot).isDirectory()) {
  console.error(`ERROR: Target directory does not exist: ${targetRoot}`);
  process.exit(1);
}
if (targetRoot === CORE_ROOT) {
  console.error("ERROR: Target cannot be satisium-core itself.");
  process.exit(1);
}

// 2. Load optional per-app spine_overrides from topology.json
const topologyPath = path.join(targetRoot, ".satisium/plan/topology.json");
let overrides = new Set();
if (fs.existsSync(topologyPath)) {
  const topology = loadJson(topologyPath);
  if (Array.isArray(topology.spine_overrides)) {
    overrides = new Set(topology.spine_overrides);
  }
}

// 3. Sync Umbrella-Owned files
let synced = 0;
let unchanged = 0;
let skipped = 0;

for (const rel of umbrellaOwned) {
  if (overrides.has(rel)) {
    console.log(`  [SKIP override] ${rel}`);
    skipped++;
    continue;
  }

  const src = path.join(CORE_ROOT, rel);
  const dest = path.join(targetRoot, rel);
  const srcBuf = fs.readFileSync(src);

  if (fs.existsSync(dest)) {
    const destBuf = fs.readFileSync(dest);
    if (srcBuf.equals(destBuf)) {
      unchanged++;
      continue;
    }
    if (dryRun) {
      console.log(`  [DRY-RUN update] ${rel}`);
    } else {
      fs.copyFileSync(src, dest);
      console.log(`  [UPDATED] ${rel}`);
    }
    synced++;
  } else {
    if (dryRun) {
      console.log(`  [DRY-RUN create] ${rel}`);
    } else {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(src, dest);
      console.log(`  [CREATED] ${rel}`);
    }
    synced++;
  }
}

console.log(
  `\nSpine sync ${dryRun ? "(DRY RUN) " : ""}complete for ${path.basename(targetRoot)}: ${synced} changed, ${unchanged} unchanged, ${skipped} overridden.`,
);
