import { resolve } from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: [
      "src/core/**/*.test.ts",
      "src/lib/**/*.test.ts",
      "src/components/**/*.isolation.test.tsx",
    ],
    environment: "node",
    passWithNoTests: false,
  },
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
});
