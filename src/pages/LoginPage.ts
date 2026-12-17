import { expect, Locator, Page } from '@playwright/test';

/** Page Object for the SiteScape email OTP sign-in screen (/login). */
export class LoginPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly emailPrompt: Locator;
  readonly emailInput: Locator;
  readonly continueButton: Locator;
  readonly brandingHeading: Locator;
  readonly statusBanner: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Sign in' });
    this.emailPrompt = page.getByText("Enter your email and we'll send you a code.");
    this.emailInput = page.getByPlaceholder('you@company.com');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.brandingHeading = page.getByRole('heading', { name: /survey the site\. sync the office\./i });
    this.statusBanner = page.getByText(/all systems operational/i);
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
    await expect(this.heading).toBeVisible();
  }

  async enterEmailAndContinue(email: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.continueButton.click();
  }

  async expectLoginGateVisible(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login/);
    await expect(this.heading).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.continueButton).toBeVisible();
  }
}
