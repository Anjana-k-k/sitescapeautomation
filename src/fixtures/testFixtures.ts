import fs from 'node:fs';
import { test as base, Page } from '@playwright/test';
import { STORAGE_STATE_PATH } from '../../playwright.config';
import {
  CalendarPage,
  CreateRequestPage,
  CustomersPage,
  DashboardPage,
  LoginPage,
  MessagesPage,
  NotificationsPage,
  ProfilePage,
  RequestDetailPage,
  RequestsPage,
  SettingsPage,
  TeamPage,
} from '@pages/index';

export interface SiteScapeFixtures {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  requestsPage: RequestsPage;
  createRequestPage: CreateRequestPage;
  requestDetailPage: RequestDetailPage;
  calendarPage: CalendarPage;
  teamPage: TeamPage;
  customersPage: CustomersPage;
  messagesPage: MessagesPage;
  settingsPage: SettingsPage;
  profilePage: ProfilePage;
  notificationsPage: NotificationsPage;
  apiErrors: string[];
}

/** Attaches a passive listener collecting unexpected 4xx/5xx API failures (ignores Cloudflare RUM telemetry). */
function trackUnexpectedApiErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('response', (res) => {
    const url = res.url();
    if (url.includes('/cdn-cgi/rum')) return;
    if (res.status() >= 400 && url.startsWith('https://qa')) {
      errors.push(`${res.status()} ${res.request().method()} ${url}`);
    }
  });
  return errors;
}

export function hasSavedAuthState(): boolean {
  return fs.existsSync(STORAGE_STATE_PATH);
}

export const test = base.extend<SiteScapeFixtures>({
  apiErrors: async ({ page }, use) => {
    const errors = trackUnexpectedApiErrors(page);
    await use(errors);
  },
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  requestsPage: async ({ page }, use) => use(new RequestsPage(page)),
  createRequestPage: async ({ page }, use) => use(new CreateRequestPage(page)),
  requestDetailPage: async ({ page }, use) => use(new RequestDetailPage(page)),
  calendarPage: async ({ page }, use) => use(new CalendarPage(page)),
  teamPage: async ({ page }, use) => use(new TeamPage(page)),
  customersPage: async ({ page }, use) => use(new CustomersPage(page)),
  messagesPage: async ({ page }, use) => use(new MessagesPage(page)),
  settingsPage: async ({ page }, use) => use(new SettingsPage(page)),
  profilePage: async ({ page }, use) => use(new ProfilePage(page)),
  notificationsPage: async ({ page }, use) => use(new NotificationsPage(page)),
});

export { expect } from '@playwright/test';
