import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests", workers: 1, fullyParallel: false, retries: 0,
  outputDir: "/tmp/eloise-studio-browser-tests", reporter: "list",
  timeout: 35_000,
  use: { baseURL: "http://127.0.0.1:3000", browserName: "chromium", reducedMotion: "reduce", viewport: { width: 1280, height: 900 } },
});
