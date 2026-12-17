import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { RequestTypeFilter } from './RequestsPage';

/** Page Object for the Calendar module (/company/calendar). */
export class CalendarPage extends BasePage {
  readonly heading: Locator;
  readonly todayButton: Locator;
  readonly prevMonthButton: Locator;
  readonly nextMonthButton: Locator;
  readonly showRequestListButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Calendar' });
    this.todayButton = page.getByRole('button', { name: 'Today', exact: true });
    this.prevMonthButton = page.getByRole('button', { name: /previous month/i });
    this.nextMonthButton = page.getByRole('button', { name: /next month/i });
    this.showRequestListButton = page.getByRole('button', { name: /show request list/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/company/calendar');
    await expect(this.heading).toBeVisible();
  }

  viewTab(mode: 'month' | 'week'): Locator {
    return this.page.getByRole('tab', { name: new RegExp(`^${mode}$`, 'i') });
  }

  typeFilterPill(type: RequestTypeFilter): Locator {
    return this.page.getByRole('button', { name: new RegExp(`^${type}`, 'i') });
  }
}
