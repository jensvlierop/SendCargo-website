import { defineConfig } from "@playwright/test";
/** Tests the built website. If Playwright finds no browser, set CHROME to one that is installed. */
const port = Number(process.env.PORT ?? 4330);
export default defineConfig({
  testDir: "tests", fullyParallel: true, reporter: "list",
  use: { baseURL: `http://localhost:${port}`, launchOptions: { executablePath: process.env.CHROME || undefined } },
  webServer: { command: `npx astro build && npx astro preview --port ${port} --ignore-lock`, url: `http://localhost:${port}`, reuseExistingServer: false },
});
