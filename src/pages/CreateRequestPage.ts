import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type WizardRequestType = 'Site Survey' | 'Post-Install Survey' | 'Permit Run';

/** Page Object for the 5-step Create Request wizard (/company/surveys/create). */
export class CreateRequestPage extends BasePage {
  readonly cancelButton: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/company/surveys/create');
    await expect(this.page).toHaveURL(/\/company\/surveys\/create/);
  }

  requestTypeCard(type: WizardRequestType): Locator {
    return this.page.getByText(type, { exact: true }).first();
  }

  async expectWizardStepsVisible(): Promise<void> {
    for (const step of ['Request', 'Location', 'Customer', 'Details', 'Review']) {
      await expect(this.page.getByText(step, { exact: true }).first()).toBeVisible();
    }
  }
}
