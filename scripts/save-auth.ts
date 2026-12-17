import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const BASE_URL = process.env.BASE_URL || 'https://qa.sitescape.app';
const STORAGE_STATE_PATH = path.resolve(
  __dirname,
  '..',
  process.env.STORAGE_STATE_PATH || 'playwright/.auth/user.json'
);

/**
 * Launches a visible browser at /login so you can complete the Email OTP sign-in
 * once and save Playwright storageState for authenticated smoke & regression specs.
 */
async function saveAuthState(): Promise<void> {
  fs.mkdirSync(path.dirname(STORAGE_STATE_PATH), { recursive: true });

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ viewport: { width: 1366, height: 850 } });
  const page = await context.newPage();

  console.log(`Opening ${BASE_URL}/login ...`);
  await page.goto(`${BASE_URL}/login`);

  if (process.env.SITECAPE_TEST_EMAIL) {
    await page.getByPlaceholder('you@company.com').fill(process.env.SITECAPE_TEST_EMAIL);
  }

  console.log('Complete the email OTP sign-in in the browser window. Waiting for /company/dashboard ...');
  await page.waitForURL(/\/company\/dashboard/, { timeout: 180_000 });
  await page.getByRole('heading', { name: /welcome back/i }).waitFor({ timeout: 30_000 });

  await context.storageState({ path: STORAGE_STATE_PATH });
  console.log(`Saved authenticated storageState to ${STORAGE_STATE_PATH}`);

  await browser.close();
}

saveAuthState().catch((err) => {
  console.error('Failed to save auth state:', err);
  process.exit(1);
});
