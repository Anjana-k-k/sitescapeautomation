import { expect, hasSavedAuthState, test } from '@fixtures/testFixtures';
import { SidebarModule } from '@pages/index';

test.describe('Authenticated Portal Smoke Suite @smoke', () => {
  test.beforeEach(async () => {
    test.skip(!hasSavedAuthState(), 'Saved auth state missing. Run "npm run auth:save" first.');
  });

  test('loads Dashboard widgets, service-area map, and quick actions', async ({
    dashboardPage,
    apiErrors,
  }) => {
    await dashboardPage.goto();
    await dashboardPage.expectBreadcrumbContains('Dashboard');
    await expect(dashboardPage.newRequestButton).toBeVisible();
    await expect(dashboardPage.serviceAreaTitle).toBeVisible();
    await expect(dashboardPage.upcomingRequestsHeading).toBeVisible();

    for (const action of [
      'New Request',
      'View All Requests',
      'Manage Team',
      'Add Wallet Funds',
    ] as const) {
      await expect(dashboardPage.quickActionLink(action)).toBeVisible();
    }

    expect(apiErrors).toEqual([]);
  });

  test('navigates across all primary sidebar modules cleanly', async ({
    dashboardPage,
    apiErrors,
  }) => {
    await dashboardPage.goto();

    const modules: SidebarModule[] = [
      'Requests',
      'Calendar',
      'Team',
      'Customers',
      'Messages',
      'Settings',
      'Dashboard',
    ];

    for (const moduleName of modules) {
      await dashboardPage.navigateViaSidebar(moduleName);
    }

    expect(apiErrors).toEqual([]);
  });

  test('renders placeholder states cleanly on Wallet, Training, and non-live Settings tabs', async ({
    page,
    dashboardPage,
    settingsPage,
    apiErrors,
  }) => {
    await dashboardPage.goto();

    await dashboardPage.navigateViaSidebar('Wallet');
    await expect(page.getByText(/wallet balances and payment history aren't live yet/i)).toBeVisible();

    await dashboardPage.navigateViaSidebar('Training');
    await expect(page.getByText(/training video library isn't live yet/i)).toBeVisible();

    await settingsPage.goto();
    for (const tab of ['General', 'Notifications', 'Security', 'Regional'] as const) {
      await settingsPage.topTab(tab).click();
      await expect(page.getByText(/aren't live yet/i)).toBeVisible();
    }

    expect(apiErrors).toEqual([]);
  });
});
