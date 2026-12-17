import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type RequestDetailTab =
  | 'Overview'
  | 'Survey Report'
  | 'Media'
  | 'Additional Attachments'
  | 'Timeline'
  | 'Chat';

/** Page Object for the Request Detail workspace (/company/surveys/:id). */
export class RequestDetailPage extends BasePage {
  readonly chatMembersButton: Locator;
  readonly sendButton: Locator;

  constructor(page: Page) {
    super(page);
    this.chatMembersButton = page.getByRole('button', { name: /chat members/i });
    this.sendButton = page.getByRole('button', { name: 'Send', exact: true });
  }

  tab(name: RequestDetailTab): Locator {
    return this.page.getByRole('tab', { name: new RegExp(`^${name}`, 'i') });
  }

  async openTab(name: RequestDetailTab): Promise<void> {
    await this.tab(name).click();
  }

  async expectOverviewVisible(): Promise<void> {
    await expect(this.page.getByText(/home owner/i).first()).toBeVisible();
    await expect(this.page.getByText(/field partner/i).first()).toBeVisible();
    await expect(this.page.getByText(/request timeline/i).first()).toBeVisible();
  }
}
