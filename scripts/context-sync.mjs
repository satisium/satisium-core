import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function walk(dir, filterFn) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, filterFn));
    } else if (filterFn(full)) {
      results.push(path.relative(root, full).replace(/\\/g, "/"));
    }
  }
  return results.sort();
}

const appDir = path.join(root, "src/app");
const appRoutes = walk(appDir, (file) =>
  /(page|route)\.(ts|tsx)$/.test(path.basename(file)),
).map((rel) => {
  const withoutPrefix = rel.replace(/^src\/app/, "");
  const route = withoutPrefix.replace(/\/?(page|route)\.(ts|tsx)$/, "");
  return route === "" ? "/" : route;
});

const coreFiles = walk(
  path.join(root, "src/core"),
  (file) => /\.(ts|tsx)$/.test(file) && !file.endsWith(".test.ts"),
);

const envKeys = fs.existsSync(path.join(root, ".env.example"))
  ? fs
      .readFileSync(path.join(root, ".env.example"), "utf8")
      .split("\n")
      .map((line) => line.match(/^([A-Z0-9_]+)=/)?.[1])
      .filter(Boolean)
  : [];

const pkg = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8"),
);

const testFiles = walk(path.join(root, "src"), (file) =>
  /\.test\.(ts|tsx)$/.test(file),
);

let testCount = 0;
for (const tf of testFiles) {
  const src = fs.readFileSync(path.join(root, tf), "utf8");
  const matches = src.match(/\b(it|test)\s*\(/g);
  testCount += matches ? matches.length : 0;
}

const facts = {
  generated_at: new Date().toISOString(),
  app_routes: appRoutes,
  core_files: coreFiles,
  env_example_keys: envKeys,
  package_scripts: Object.keys(pkg.scripts ?? {}),
  vitest_test_files: testFiles,
  vitest_test_count: testCount,
};

const outDir = path.join(root, ".satisium/generated");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, "repo-facts.json"),
  JSON.stringify(facts, null, 2) + "\n",
);

console.log("Synced .satisium/generated/repo-facts.json");
