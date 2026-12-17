import { expect, test } from '@fixtures/testFixtures';

test.describe('Authentication & Route Guards @smoke', () => {
  for (const protectedRoute of [
    '/company/dashboard',
    '/company/surveys',
    '/company/settings',
    '/company/team',
    '/company/profile',
  ]) {
    test(`redirects unauthenticated access from ${protectedRoute} to /login`, async ({
      page,
      loginPage,
      apiErrors,
    }) => {
      await page.goto(protectedRoute);
      await loginPage.expectLoginGateVisible();
      expect(apiErrors).toEqual([]);
    });
  }

  test('renders SiteScape email OTP sign-in screen and branding panel', async ({
    loginPage,
    apiErrors,
  }) => {
    await loginPage.goto();

    await expect(loginPage.emailPrompt).toBeVisible();
    await expect(loginPage.emailInput).toBeEditable();
    await expect(loginPage.continueButton).toBeVisible();
    await expect(loginPage.brandingHeading).toBeVisible();
    await expect(loginPage.statusBanner).toBeVisible();
    expect(apiErrors).toEqual([]);
  });

  test('does not advance when submitting an empty or malformed email', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();

    await loginPage.continueButton.click();
    await expect(page).toHaveURL(/\/login/);

    await loginPage.enterEmailAndContinue('invalid-email');
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.emailInput).toBeVisible();
  });
});
