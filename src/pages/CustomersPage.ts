import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Page Object for the Customers CRM directory (/company/customers). */
export class CustomersPage extends BasePage {
  readonly heading: Locator;
  readonly totalCustomersText: Locator;
  readonly addCustomerButton: Locator;
  readonly searchInput: Locator;
  readonly tableRows: Locator;
  readonly modalCancelButton: Locator;
  readonly modalSubmitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Customers' });
    this.totalCustomersText = page.getByText(/\d+\s+total customers/i);
    this.addCustomerButton = page.getByRole('button', { name: /add customer/i });
    this.searchInput = page.getByPlaceholder('Search…');
    this.tableRows = page.locator('tbody tr');
    this.modalCancelButton = page.getByRole('button', { name: 'Cancel' });
    this.modalSubmitButton = page.getByRole('dialog').getByRole('button', { name: 'Add Customer' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/company/customers');
    await expect(this.heading).toBeVisible();
  }

  async openAddCustomerModal(): Promise<void> {
    await this.addCustomerButton.click();
    await expect(this.modalCancelButton).toBeVisible();
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }
}
