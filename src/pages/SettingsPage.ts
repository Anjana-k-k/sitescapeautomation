import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type SettingsTopTab =
  | 'Integrations'
  | 'Connected apps'
  | 'General'
  | 'Notifications'
  | 'Security'
  | 'Regional';

export type IntegrationsSubTab =
  | 'Overview'
  | 'API keys'
  | 'Webhooks'
  | 'File delivery'
  | 'Activity';

/** Page Object for Company Settings (/company/settings). */
export class SettingsPage extends BasePage {
  readonly sunScapeCrmHeading: Locator;
  readonly connectCrmButton: Locator;

  constructor(page: Page) {
    super(page);
    this.sunScapeCrmHeading = page.getByText('SunScape CRM', { exact: true });
    this.connectCrmButton = page.getByRole('button', { name: 'Connect', exact: true });
  }

  async goto(): Promise<void> {
    await this.page.goto('/company/settings');
    await expect(this.topTab('Integrations')).toBeVisible();
  }

  topTab(name: SettingsTopTab): Locator {
    return this.page.getByRole('tab', { name: new RegExp(`^${name}$`, 'i') }).or(
      this.page.getByRole('button', { name: new RegExp(`^${name}$`, 'i') })
    );
  }

  integrationSubTab(name: IntegrationsSubTab): Locator {
    return this.page.getByRole('tab', { name: new RegExp(`^${name}`, 'i') }).or(
      this.page.getByRole('button', { name: new RegExp(`^${name}`, 'i') })
    );
  }
}
