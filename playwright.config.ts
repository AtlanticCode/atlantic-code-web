import { defineConfig, devices } from '@playwright/test';

const PORT = 4321;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env['CI']),
  reporter: 'list',
  use: { baseURL: `http://localhost:${String(PORT)}` },
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    { name: 'mobile', use: devices['Pixel 7'] },
    { name: 'safari', use: devices['Desktop Safari'] },
    { name: 'iphone', use: devices['iPhone 15'] },
    { name: 'firefox', use: devices['Desktop Firefox'] },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${String(PORT)}`,
    url: `http://localhost:${String(PORT)}`,
    // Astro daemonizes the preview when an AI agent runs it; this keeps it in the foreground.
    env: { ASTRO_PREVIEW_BACKGROUND: '1', DESIGN_SYSTEM: '1' },
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
