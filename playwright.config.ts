import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

export const BASE_URL = process.env.BASE_URL || 'https://qa.sitescape.app';
export const STORAGE_STATE_PATH = path.resolve(
  __dirname,
  process.env.STORAGE_STATE_PATH || 'playwright/.auth/user.json'
);
const hasAuthState = fs.existsSync(STORAGE_STATE_PATH);

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : 1,
  timeout: 45_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1366, height: 850 },
  },
  projects: [
    {
      name: 'unauthenticated-chromium',
      testMatch: /.*auth\.smoke\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'authenticated-chromium',
      testIgnore: /.*auth\.smoke\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        ...(hasAuthState ? { storageState: STORAGE_STATE_PATH } : {}),
      },
    },
  ],
});
