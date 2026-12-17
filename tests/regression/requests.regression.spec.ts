import { expect, hasSavedAuthState, test } from '@fixtures/testFixtures';

test.describe('Requests & Request Detail Regression @regression', () => {
  test.beforeEach(async () => {
    test.skip(!hasSavedAuthState(), 'Saved auth state missing. Run "npm run auth:save" first.');
  });

  test('filters Requests by status, type, and search without errors', async ({
    requestsPage,
    apiErrors,
  }) => {
    await requestsPage.goto();
    await expect(requestsPage.totalRequestsText).toBeVisible();

    await requestsPage.statusFilterPill('Assigned').click();
    await requestsPage.typeFilterPill('Permit Run').click();
    await requestsPage.search('nonexistent-qa-query-99999');
    await expect(requestsPage.tableRows).toHaveCount(0);

    await requestsPage.search('');
    await requestsPage.statusFilterPill('All Statuses').click();
    await requestsPage.typeFilterPill('All Types').click();
    await expect(requestsPage.tableRows.first()).toBeVisible();

    expect(apiErrors).toEqual([]);
  });

  test('sorts Requests by Created Date and Appointment Time and toggles Calendar view', async ({
    page,
    requestsPage,
    apiErrors,
  }) => {
    await requestsPage.goto();

    await requestsPage.columnHeader('Created Date').click();
    await requestsPage.columnHeader('Appointment Time').click();
    await expect(requestsPage.tableRows.first()).toBeVisible();

    await requestsPage.showCalendarViewButton.click();
    await expect(page).toHaveURL(/\/company\/calendar/);
    expect(apiErrors).toEqual([]);
  });

  test('renders 5-step Create Request wizard and cancels safely without creating a record', async ({
    page,
    createRequestPage,
    apiErrors,
  }) => {
    await createRequestPage.goto();
    await createRequestPage.expectWizardStepsVisible();

    await expect(createRequestPage.requestTypeCard('Site Survey')).toBeVisible();
    await expect(createRequestPage.requestTypeCard('Post-Install Survey')).toBeVisible();
    await expect(createRequestPage.requestTypeCard('Permit Run')).toBeVisible();

    await createRequestPage.cancelButton.click();
    await expect(page).toHaveURL(/\/company\/surveys$/);
    expect(apiErrors).toEqual([]);
  });

  test('opens first Request Detail and navigates all 6 detail tabs', async ({
    requestsPage,
    requestDetailPage,
    apiErrors,
  }) => {
    await requestsPage.goto();
    await requestsPage.openFirstRequest();

    await requestDetailPage.expectOverviewVisible();

    for (const tabName of [
      'Survey Report',
      'Media',
      'Additional Attachments',
      'Timeline',
      'Chat',
      'Overview',
    ] as const) {
      await requestDetailPage.openTab(tabName);
      await expect(requestDetailPage.tab(tabName)).toHaveAttribute('aria-selected', 'true');
    }

    expect(apiErrors).toEqual([]);
  });
});
