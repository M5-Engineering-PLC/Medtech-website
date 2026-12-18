import { defineConfig } from "@playwright/test";

const port = process.env.PLAYWRIGHT_PORT ?? "3131";
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: "./tests/browser",
  outputDir: "./node_modules/.cache/playwright/test-results",
  use: { baseURL, browserName: "chromium", channel: "chromium" },
  webServer: {
    command: `npm run build && npm run start -- --port ${port}`,
    url: baseURL,
    timeout: 180_000,
  },
});
