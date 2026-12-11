import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  timeout: 45000,
  expect: { timeout: 15000 },
  use: {
    baseURL: "http://localhost:3101",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_USE_BUNDLED_BROWSER
        ? undefined
        : (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ??
          "/usr/bin/google-chrome"),
      args: ["--no-sandbox"],
    },
  },
  webServer: [
    {
      command: "node tests/mock-backend.mjs",
      url: "http://127.0.0.1:4400/health",
      reuseExistingServer: false,
    },
    {
      command: "yarn next dev --webpack -p 3101",
      url: "http://localhost:3101/main/auth/login",
      env: { BACKEND_API_URL: "http://127.0.0.1:4400/api" },
      reuseExistingServer: false,
      timeout: 120000,
    },
  ],
});
