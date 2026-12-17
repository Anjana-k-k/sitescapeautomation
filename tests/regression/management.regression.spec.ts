import { expect, hasSavedAuthState, test } from '@fixtures/testFixtures';

test.describe('Calendar, Team, Customers, Messages, Settings & Profile Regression @regression', () => {
  test.beforeEach(async () => {
    test.skip(!hasSavedAuthState(), 'Saved auth state missing. Run "npm run auth:save" first.');
  });

  test('Calendar switches month/week views and navigates dates', async ({
    page,
    calendarPage,
    apiErrors,
  }) => {
    await calendarPage.goto();
    await calendarPage.viewTab('week').click();
    await calendarPage.viewTab('month').click();
    await calendarPage.nextMonthButton.click();
    await calendarPage.prevMonthButton.click();
    await calendarPage.todayButton.click();

    await calendarPage.showRequestListButton.click();
    await expect(page).toHaveURL(/\/company\/surveys/);
    expect(apiErrors).toEqual([]);
  });

  test('Team page loads member directory, opens Invite modal, and opens row actions', async ({
    page,
    teamPage,
    apiErrors,
  }) => {
    await teamPage.goto();
    await expect(teamPage.tableRows.first()).toBeVisible();

    await teamPage.openInviteModal();
    await expect(teamPage.fullNameInput).toBeVisible();
    await expect(teamPage.emailInput).toBeVisible();
    await teamPage.cancelButton.click();

    await teamPage.firstRowMoreActionsButton().click();
    await expect(page.getByRole('menuitem', { name: /edit/i }).or(page.getByText('Edit'))).toBeVisible();
    expect(apiErrors).toEqual([]);
  });

  test('Customers page loads table, searches, and cancels Add Customer modal safely', async ({
    customersPage,
    apiErrors,
  }) => {
    await customersPage.goto();
    await expect(customersPage.totalCustomersText).toBeVisible();
    await expect(customersPage.tableRows.first()).toBeVisible();

    await customersPage.openAddCustomerModal();
    await customersPage.modalCancelButton.click();

    await customersPage.search('nonexistent-customer-99999');
    await expect(customersPage.tableRows).toHaveCount(0);
    await customersPage.searchInput.fill('');
    expect(apiErrors).toEqual([]);
  });

  test('Messages filters conversations and opens New conversation modal', async ({
    page,
    messagesPage,
    apiErrors,
  }) => {
    await messagesPage.goto();
    await expect(messagesPage.emptyPrompt).toBeVisible();

    await messagesPage.filterButton('unread').click();
    await messagesPage.filterButton('requests').click();
    await messagesPage.filterButton('all').click();

    await messagesPage.newConversationButton.click();
    await expect(messagesPage.searchPeopleInput).toBeVisible();
    await page.keyboard.press('Escape');
    expect(apiErrors).toEqual([]);
  });

  test('Settings navigates Integrations sub-tabs and Connected apps', async ({
    settingsPage,
    apiErrors,
  }) => {
    await settingsPage.goto();

    for (const subTab of ['API keys', 'Webhooks', 'File delivery', 'Activity', 'Overview'] as const) {
      await settingsPage.integrationSubTab(subTab).click();
    }

    await settingsPage.topTab('Connected apps').click();
    await expect(settingsPage.sunScapeCrmHeading).toBeVisible();
    await expect(settingsPage.connectCrmButton).toBeVisible();
    expect(apiErrors).toEqual([]);
  });

  test('Profile and Notifications routes render expected sections and filters', async ({
    profilePage,
    notificationsPage,
    apiErrors,
  }) => {
    await profilePage.goto();
    await expect(profilePage.personalInfoHeading).toBeVisible();
    await expect(profilePage.companyDetailsHeading).toBeVisible();
    await expect(profilePage.uploadPhotoButton).toBeVisible();
    await expect(profilePage.deleteAccountButton).toBeVisible();

    await notificationsPage.goto();
    await notificationsPage.filterTab('Unread').click();
    await notificationsPage.filterTab('Read').click();
    await notificationsPage.filterTab('All').click();
    expect(apiErrors).toEqual([]);
  });
});
