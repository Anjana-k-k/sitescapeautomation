import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Page Object for the Messages workspace (/company/chat). */
export class MessagesPage extends BasePage {
  readonly newConversationButton: Locator;
  readonly searchConversationsInput: Locator;
  readonly searchPeopleInput: Locator;
  readonly emptyPrompt: Locator;

  constructor(page: Page) {
    super(page);
    this.newConversationButton = page.getByRole('button', { name: /new conversation/i });
    this.searchConversationsInput = page.getByPlaceholder('Search conversations...');
    this.searchPeopleInput = page.getByPlaceholder('Search people…');
    this.emptyPrompt = page.getByText(/select a conversation from the list/i);
  }

  async goto(): Promise<void> {
    await this.page.goto('/company/chat');
    await expect(this.newConversationButton).toBeVisible();
  }

  filterButton(filter: 'all' | 'unread' | 'requests'): Locator {
    return this.page.getByRole('button', { name: new RegExp(`^${filter}$`, 'i') });
  }
}
