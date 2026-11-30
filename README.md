# AutomationExercise Playwright Framework

A TypeScript end-to-end test framework for [AutomationExercise](https://automationexercise.com/), built around Playwright Test, page objects, fixtures, and typed test data.

## Requirements

- Node.js 20 or newer
- npm

## Setup

```powershell
npm ci
npx playwright install
```

By default, tests run against `https://automationexercise.com`. Set `BASE_URL` to target another compatible environment:

```powershell
$env:BASE_URL = "https://automationexercise.com"
```

## Run tests

```powershell
npm test
npm run test:chromium
npm run test:headed
npm run test:debug
npm run test:ui
npm run typecheck
```

The configured projects cover Chromium, Firefox, and WebKit. HTML reports are written to `playwright-report/`; failed tests retain screenshots, videos, and traces under `test-results/`.

## Framework layout

- `pages/` - page objects for navigation, authentication, products, cart, checkout, and contact.
- `tests/fixtures/` - shared typed page-object fixtures.
- `test-data/` - reusable registration, payment, and data-driven case definitions.
- `tests/` - account, shopping, checkout, contact, and network-mocking scenarios.

Registration and checkout tests create uniquely named demo accounts and delete them after a successful run. These scenarios interact with the public practice website and should not be pointed at a production store.
