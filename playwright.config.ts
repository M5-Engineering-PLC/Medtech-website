import { defineConfig } from "@playwright/test";

const baseURL = "http://localhost:3131";

export default defineConfig({
  testDir: "./tests/browser",
  outputDir: "./node_modules/.cache/playwright/test-results",
  use: { baseURL, browserName: "chromium", channel: "chromium" },
  webServer: {
    command: "npm run build && npm run start -- --port 3131",
    url: baseURL,
    timeout: 180_000,
  },
});
