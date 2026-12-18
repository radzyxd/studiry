import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  outputDir: "test-results/desktop",
  workers: 1,
  timeout: 90_000,
  reporter: "list",
});
