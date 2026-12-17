# SiteScape Playwright TypeScript Automation

Playwright + TypeScript Page Object Model (POM) test automation suite targeting `https://qa.sitescape.app`.

## Project Structure

```text
sitescape-playwright-ts/
├── playwright.config.ts          # Base URL, projects (unauthenticated vs authenticated), reporters
├── tsconfig.json                 # Strict TypeScript config + @pages / @fixtures path aliases
├── scripts/
│   └── save-auth.ts              # Interactive OTP login helper -> saves playwright/.auth/user.json
├── src/
│   ├── fixtures/
│   │   └── testFixtures.ts       # Page Object injections + passive 4xx/5xx API error listener
│   └── pages/
│       ├── BasePage.ts           # Sidebar, header breadcrumbs, menus, floating chat drawer
│       ├── LoginPage.ts          # /login (Email OTP screen)
│       ├── DashboardPage.ts      # /company/dashboard
│       ├── RequestsPage.ts       # /company/surveys
│       ├── CreateRequestPage.ts  # /company/surveys/create
│       ├── RequestDetailPage.ts  # /company/surveys/:id
│       ├── CalendarPage.ts       # /company/calendar
│       ├── TeamPage.ts           # /company/team
│       ├── CustomersPage.ts      # /company/customers
│       ├── MessagesPage.ts       # /company/chat
│       ├── SettingsPage.ts       # /company/settings
│       ├── ProfilePage.ts        # /company/profile
│       ├── NotificationsPage.ts  # /company/notifications
│       └── index.ts
└── tests/
    ├── smoke/
    │   ├── auth.smoke.spec.ts          # Runs unauthenticated (@smoke)
    │   └── authenticated.smoke.spec.ts # Authenticated navigation & Dashboard (@smoke)
    └── regression/
        ├── requests.regression.spec.ts   # Requests list, wizard, 6 detail tabs (@regression)
        └── management.regression.spec.ts # Calendar, Team, Customers, Messages, Settings, Profile (@regression)
```

## Setup

```bash
npm install
npx playwright install chromium
```

Copy `.env.example` to `.env` if you want to override `BASE_URL` or prefill `SITECAPE_TEST_EMAIL`.

## Capture Authenticated Session (Email OTP)

Because SiteScape uses email OTP authentication, capture a reusable session once before running authenticated specs:

```bash
npm run auth:save
```

A browser window opens at `https://qa.sitescape.app/login`. Complete the email + OTP sign-in; once `/company/dashboard` loads, `playwright/.auth/user.json` is saved automatically.

> If `playwright/.auth/user.json` is not present, unauthenticated `auth.smoke.spec.ts` still runs while authenticated specs cleanly skip with a reminder.

## Running Tests

```bash
# Type-check TypeScript
npm run typecheck

# Run unauthenticated auth smoke tests (no OTP session required)
npm run test:auth

# Run all smoke tests
npm run test:smoke

# Run all regression tests
npm run test:regression

# Run full suite
npm test

# View HTML report
npm run report
```
