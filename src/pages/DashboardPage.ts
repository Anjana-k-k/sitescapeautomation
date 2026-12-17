import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type QuickActionName =
  | 'New Request'
  | 'View All Requests'
  | 'Manage Team'
  | 'Add Wallet Funds';

/** Page Object for the main Company Dashboard (/company/dashboard). */
export class DashboardPage extends BasePage {
  readonly welcomeHeading: Locator;
  readonly newRequestButton: Locator;
  readonly serviceAreaTitle: Locator;
  readonly upcomingRequestsHeading: Locator;
  readonly viewAllUpcomingLink: Locator;

  constructor(page: Page) {
    super(page);
    this.welcomeHeading = page.getByRole('heading', { name: /welcome back/i });
    this.newRequestButton = page.getByRole('button', { name: /new request/i }).or(
      page.getByRole('link', { name: /\+\s*new request/i })
    );
    this.serviceAreaTitle = page.getByText(/service-area coverage/i);
    this.upcomingRequestsHeading = page.getByRole('heading', { name: /upcoming requests/i });
    this.viewAllUpcomingLink = page.getByRole('link', { name: /view all/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/company/dashboard');
    await expect(this.welcomeHeading).toBeVisible();
  }

  quickActionLink(name: QuickActionName): Locator {
    return this.page.getByRole('link', { name: new RegExp(name, 'i') });
  }
}
