import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type RequestStatusFilter =
  | 'All Statuses'
  | 'Pending'
  | 'Assigned'
  | 'In Progress'
  | 'QC Review'
  | 'Completed'
  | 'Canceled';

export type RequestTypeFilter =
  | 'All Types'
  | 'Site Survey'
  | 'Post-Install Survey'
  | 'Permit Run';

/** Page Object for the Requests list (/company/surveys). */
export class RequestsPage extends BasePage {
  readonly heading: Locator;
  readonly totalRequestsText: Locator;
  readonly newRequestButton: Locator;
  readonly showCalendarViewButton: Locator;
  readonly searchInput: Locator;
  readonly tableRows: Locator;
  readonly rowsPerPageSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Requests' });
    this.totalRequestsText = page.getByText(/\d+\s+total requests/i);
    this.newRequestButton = page.getByRole('button', { name: /new request/i }).or(
      page.getByRole('link', { name: /new request/i })
    );
    this.showCalendarViewButton = page.getByRole('button', { name: /show calendar view/i });
    this.searchInput = page.getByPlaceholder('Search…');
    this.tableRows = page.locator('tbody tr');
    this.rowsPerPageSelect = page.getByRole('combobox').first();
  }

  async goto(): Promise<void> {
    await this.page.goto('/company/surveys');
    await expect(this.heading).toBeVisible();
  }

  statusFilterPill(status: RequestStatusFilter): Locator {
    return this.page.getByRole('button', { name: new RegExp(`^${status}`, 'i') });
  }

  typeFilterPill(type: RequestTypeFilter): Locator {
    return this.page.getByRole('button', { name: new RegExp(`^${type}`, 'i') });
  }

  columnHeader(name: 'Created Date' | 'Appointment Time'): Locator {
    return this.page.getByRole('columnheader', { name: new RegExp(name, 'i') });
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async openFirstRequest(): Promise<void> {
    await expect(this.tableRows.first()).toBeVisible();
    await this.tableRows.first().click();
    await expect(this.page).toHaveURL(/\/company\/surveys\/.+/);
  }
}
