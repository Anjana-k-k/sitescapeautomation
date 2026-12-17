import { expect, Locator, Page } from '@playwright/test';

export type SidebarModule =
  | 'Dashboard'
  | 'Requests'
  | 'Calendar'
  | 'Team'
  | 'Customers'
  | 'Wallet'
  | 'Training'
  | 'Messages'
  | 'Settings';

const MODULE_ROUTES: Record<SidebarModule, RegExp> = {
  Dashboard: /\/company\/dashboard/,
  Requests: /\/company\/surveys$/,
  Calendar: /\/company\/calendar/,
  Team: /\/company\/team/,
  Customers: /\/company\/customers/,
  Wallet: /\/company\/wallet/,
  Training: /\/company\/training/,
  Messages: /\/company\/chat/,
  Settings: /\/company\/settings/,
};

/** Shared layout chrome, sidebar navigation, header controls, and telemetry guards. */
export class BasePage {
  readonly page: Page;
  readonly sidebar: Locator;
  readonly header: Locator;
  readonly collapseSidebarButton: Locator;
  readonly openMessagesFloatingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sidebar = page.locator('aside');
    this.header = page.locator('header');
    this.collapseSidebarButton = page.getByRole('button', { name: /collapse sidebar/i });
    this.openMessagesFloatingButton = page.getByRole('button', { name: /open messages/i });
  }

  sidebarLink(name: SidebarModule): Locator {
    return this.sidebar.getByRole('link', { name: new RegExp(`^${name}`, 'i') });
  }

  async navigateViaSidebar(name: SidebarModule): Promise<void> {
    await this.sidebarLink(name).click();
    await expect(this.page).toHaveURL(MODULE_ROUTES[name]);
  }

  userMenuButton(): Locator {
    return this.header.getByRole('button', { name: /organization admin|member/i });
  }

  notificationsBellButton(): Locator {
    return this.header.getByRole('button', { name: /unread|notification/i }).first();
  }

  async openUserMenu(): Promise<void> {
    await this.userMenuButton().click();
    await expect(this.page.getByRole('menuitem', { name: /my profile/i }).or(this.page.getByRole('link', { name: /my profile/i }))).toBeVisible();
  }

  async expectBreadcrumbContains(text: string | RegExp): Promise<void> {
    await expect(this.header).toContainText(text);
  }
}
