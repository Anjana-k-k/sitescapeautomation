import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Page Object for Team Members management (/company/team). */
export class TeamPage extends BasePage {
  readonly heading: Locator;
  readonly inviteMemberButton: Locator;
  readonly searchInput: Locator;
  readonly tableRows: Locator;
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly sendInviteButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Team Members' });
    this.inviteMemberButton = page.getByRole('button', { name: /invite member/i });
    this.searchInput = page.getByPlaceholder('Search…');
    this.tableRows = page.locator('tbody tr');
    this.fullNameInput = page.getByPlaceholder('Jordan Lee');
    this.emailInput = page.getByPlaceholder('colleague@company.com');
    this.sendInviteButton = page.getByRole('button', { name: 'Send Invite' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/company/team');
    await expect(this.heading).toBeVisible();
  }

  async openInviteModal(): Promise<void> {
    await this.inviteMemberButton.click();
    await expect(this.sendInviteButton).toBeVisible();
  }

  firstRowMoreActionsButton(): Locator {
    return this.page.getByRole('button', { name: /more actions for/i }).first();
  }
}
