import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

/**
 * Shared engine config. This file is core — it doesn't know about
 * QSC, Manish's project, or Anjali's project. It just defines how
 * ANY test, from any adapter folder under tests/, gets executed
 * and reported.
 */
export default defineConfig({
  testDir: './tests',
  // _template/ is a copy-paste starter, not a real test — never run it directly.
  testIgnore: ['**/_template/**'],
  fullyParallel: true,
  retries: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // internal/staging servers often have self-signed certs — trust them for testing
    ignoreHTTPSErrors: true,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // add more browsers later if needed:
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
