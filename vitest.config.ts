import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "node",
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      // json-summary feeds the CI "Coverage summary" step
      // (coverage/coverage-summary.json); text keeps the local table.
      reporter: ["text", "json-summary"],
      // Ratchet floors: set to the measured CI baseline (2026-12-12,
      // full vitest scope on Node 22: lines 17.96, functions 12.02,
      // branches 11.23, statements 18.06) minus a small margin. They
      // prevent regressions; raise them as coverage grows.
      thresholds: {
        lines: 17,
        functions: 11,
        branches: 11,
        statements: 17,
      },
    },
    exclude: [
      "**/node_modules/**",
      "**/dist/**",
      "**/.worktrees/**",
      "**/e2e/**",
      "**/tests/e2e/**",
    ],
  },
});
