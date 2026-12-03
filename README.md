# E-Banking Admin Login Testing (Playwright TypeScript POM)

This repository contains a Playwright + TypeScript Page Object Model test suite for the Admin Login area.

Included test cases:
- TC-LOGIN-001: Verify login page elements (Smoke)
- TC-LOGIN-002: Login with valid credentials (Functional)
- TC-LOGIN-003: Login with invalid username (Negative)
- TC-LOGIN-004: Login with invalid password (Negative)
- TC-LOGIN-005: Login with empty credentials (Negative)
- TC-LOGIN-006: Verify successful logout (Regression)

Files generated:
- pages/AdminLoginPage.ts - POM for the Admin Login page
- tests/admin-login.spec.ts - Playwright tests (one test per test case)
- playwright.config.ts - Playwright configuration (trace, screenshots on failure, HTML report)
- package.json - project scripts and dependencies
- tsconfig.json - TypeScript config
- .env.example - example environment variables
- .gitignore

Prerequisites
- Node.js 18+ recommended

Setup
1. Install dependencies:
   npm install

2. Install Playwright browsers (required):
   npx playwright install

3. Create a .env file at the repo root based on .env.example and fill in credentials and BASE_URL.
   cp .env.example .env
   (then update .env)

Important security note
- Credentials must be provided via environment variables. Do NOT hardcode credentials in tests.
  Set ADMIN_USERNAME and ADMIN_PASSWORD in your .env or CI environment.

How to run
- Run all tests (headless):
  npm test

- Run tests headed (visible browser):
  npm run test:headed

- View HTML report after run:
  npm run test:report

Reporting and artifacts
- Screenshots: captured only on failure (configured in playwright.config.ts)
- Traces: collected on first retry
- HTML report: written to playwright-report/

Assumptions and TODOs (selectors, navigation, and verification)
- The test code intentionally uses conservative heuristics for verification:
  - Successful login is determined by detecting a navigation away from the login URL. This is a generic check and may not be accurate for all applications.
  - Failed login is determined by remaining on the login URL after attempting to login.
- Selectors in pages/AdminLoginPage.ts are unverified and must be updated to match the real application. Current locators (sensible defaults) used are:
  - input[name="username"]
  - input[name="password"]
  - button[type="submit"]
  - text=Logout

  These selectors are marked with TODO comments in the POM. Please update them to use stable selectors (preferably data-test or data-qa attributes) once you inspect the application.

- If your application does not navigate away from the login page on successful login (single-page apps), replace the isLoggedIn() heuristic with a check for a reliable post-login element (e.g. dashboard header, admin avatar, or specific route).

- The logout action also uses a generic text=Logout locator and will throw a helpful error if the locator cannot be found. Update pages/AdminLoginPage.ts to the correct logout selector.

Why these choices?
- Per project constraints we did not invent application-specific messages or exact post-login URLs. Instead we included TODOs and documented assumptions so you can adapt the framework safely after verifying the application UI.

Extending the framework
- Replace placeholder selectors with verified, stable locators (data-* attributes preferred).
- Add more page objects for authenticated pages (dashboard) and assert specific post-login elements to make tests more deterministic.
- Integrate with CI by setting environment variables securely in your pipeline (do not commit .env with secrets).

Contact
- For updates to selectors or behavior, edit pages/AdminLoginPage.ts and tests/admin-login.spec.ts accordingly.
