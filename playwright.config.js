import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: process.env.SERVEREST_BASE_URL || "https://serverest.dev",
    extraHTTPHeaders: {
      Accept: "application/json",
    },
  },
});
