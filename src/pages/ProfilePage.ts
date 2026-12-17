import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Page Object for My Profile (/company/profile). */
export class ProfilePage extends BasePage {
  readonly saveChangesButton: Locator;
  readonly uploadPhotoButton: Locator;
  readonly deleteAccountButton: Locator;
  readonly personalInfoHeading: Locator;
  readonly companyDetailsHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.saveChangesButton = page.getByRole('button', { name: /save changes/i });
    this.uploadPhotoButton = page.getByRole('button', { name: /upload photo/i });
    this.deleteAccountButton = page.getByRole('button', { name: /delete account/i });
    this.personalInfoHeading = page.getByText('Personal Info');
    this.companyDetailsHeading = page.getByText('Company Details');
  }

  async goto(): Promise<void> {
    await this.page.goto('/company/profile');
    await expect(this.saveChangesButton).toBeVisible();
  }
}
