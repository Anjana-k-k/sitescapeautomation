import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Page Object for Notifications (/company/notifications). */
export class NotificationsPage extends BasePage {
  readonly markAllReadButton: Locator;
  readonly loadMoreButton: Locator;

  constructor(page: Page) {
    super(page);
    this.markAllReadButton = page.getByRole('button', { name: /mark all read/i });
    this.loadMoreButton = page.getByRole('button', { name: /load more/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/company/notifications');
    await expect(this.markAllReadButton).toBeVisible();
  }

  filterTab(tab: 'All' | 'Unread' | 'Read'): Locator {
    return this.page.getByRole('tab', { name: new RegExp(`^${tab}`, 'i') }).or(
      this.page.getByRole('button', { name: new RegExp(`^${tab}`, 'i') })
    );
  }
}
