import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import jsxA11y from "eslint-plugin-jsx-a11y";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(__dirname, "package.json"), "utf8"));
const reactVersion =
  String(pkg.dependencies?.react ?? "19.2.8").replace(/^[^\d]*/, "") ||
  "19.2.8";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{ts,tsx,js,jsx,mjs}"],
    settings: {
      react: {
        version: reactVersion,
      },
    },
    rules: {
      ...jsxA11y.configs.recommended.rules,
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/lib/logger.ts"],
    rules: {
      "no-console": "error",
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: [
      "src/lib/hotkeys.ts",
      "src/hooks/use-hotkey.ts",
      "src/components/ui/**",
    ],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "CallExpression[callee.property.name='addEventListener'][arguments.0.value='keydown']",
          message:
            "Use useHotkey() from @/hooks/use-hotkey and register shortcuts in src/lib/hotkeys.ts instead of raw addEventListener('keydown', ...).",
        },
      ],
    },
  },
  {
    files: ["src/core/**/*.ts", "src/core/**/*.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "react",
              message:
                "Zone 4 violation: src/core/** must be 100% pure TypeScript with zero React imports.",
            },
            {
              name: "react-dom",
              message:
                "Zone 4 violation: src/core/** must be 100% pure TypeScript with zero React DOM imports.",
            },
          ],
          patterns: [
            {
              group: ["next/*", "next"],
              message:
                "Zone 4 violation: src/core/** must be framework-agnostic with zero Next.js imports.",
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector: "Identifier[name='window']",
          message:
            "Zone 4 violation: src/core/** must not reference browser `window`.",
        },
        {
          selector: "Identifier[name='document']",
          message:
            "Zone 4 violation: src/core/** must not reference browser `document`.",
        },
      ],
    },
  },
  {
    files: ["**/*.view.tsx"],
    ignores: ["src/components/ui/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "next/navigation",
              message:
                "Zone 4 violation: *.view.tsx must be dumb UI with zero router hooks.",
            },
            {
              name: "next/router",
              message:
                "Zone 4 violation: *.view.tsx must be dumb UI with zero router hooks.",
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector: "CallExpression[callee.name='useEffect']",
          message:
            "Zone 4 violation: *.view.tsx must not call useEffect. Move side effects to *.container.tsx.",
        },
        {
          selector:
            "CallExpression[callee.object.name='React'][callee.property.name='useEffect']",
          message:
            "Zone 4 violation: *.view.tsx must not call React.useEffect. Move side effects to *.container.tsx.",
        },
        {
          selector: "CallExpression[callee.name='fetch']",
          message:
            "Zone 4 violation: *.view.tsx must not call fetch. Move data fetching to *.container.tsx.",
        },
        {
          selector: "Identifier[name='localStorage']",
          message:
            "Zone 4 violation: *.view.tsx must not access localStorage. Move persistence to *.container.tsx.",
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "scripts/check-design-contract.mjs",
    "src/styles/**",
  ]),
]);

export default eslintConfig;
