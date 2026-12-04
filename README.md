# E-Banking Admin Login Testing (Playwright TypeScript POM)

This repository contains a Playwright TypeScript Page Object Model (POM) test framework that implements the six supplied test cases for the Admin Login module.

Files included (exact list required by the task):
- pages/AdminLoginPage.ts
- tests/admin-login.spec.ts
- playwright.config.ts
- package.json
- tsconfig.json
- .env.example
- .gitignore
- README.md

Prerequisites
- Node.js 16+ installed
- Recommended: run on CI with secrets configured for ADMIN_USERNAME and ADMIN_PASSWORD

Installation
1. Clone the repository.
2. Install dependencies:
   npm install
3. Install Playwright browsers:
   npm run install:browsers

Environment variables
- Copy .env.example to .env (for local testing) and provide ADMIN_USERNAME and ADMIN_PASSWORD.
- Do NOT commit .env file. CI pipelines should provide ADMIN_USERNAME and ADMIN_PASSWORD via secure secrets.

Running tests
- Run the full test suite (headless):
  npm test

- Run tests headed (visible browser):
  npm run test:headed

- Generate and view HTML report after a test run:
  npm run test && npm run test:report

Artifacts and reporting
- Screenshots on failure are enabled (playwright.config.ts: screenshot: 'only-on-failure').
- Traces are retained on failure (trace: 'retain-on-failure').
- HTML reporter is configured; open with `npx playwright show-report` or `npm run test:report`.

Design notes & assumptions (Important)
- Rule compliance: All original test case IDs, descriptions, test steps, and expected results have been preserved.
- Each manual step is implemented as a test.step() call in the tests to reflect the original steps.
- Environment variables are used for credentials (ADMIN_USERNAME, ADMIN_PASSWORD). Credentials are never hardcoded.

Selectors and TODOs (please review before running in CI)
- The selectors used in pages/AdminLoginPage.ts are intentionally conservative/generic because exact DOM attributes were not provided and the test generation process did not inspect the live application DOM.
- TODO: Inspect the application using browser developer tools and replace the placeholder selectors with stable application-specific locators (for example data-testids, unique IDs, or accessible names).
  - Replace usernameInput selector with the verified attribute (e.g., input[data-testid="admin-username"]).
  - Replace passwordInput selector accordingly.
  - Replace loginButton with verified button selector.
  - Replace logoutLink and errorMessage selectors with reliable elements from the authenticated UI and the application's error/validation UI.
- The tests include heuristics for "isLoggedIn" and "isLoginRejected" (checking for a logout link, visibility of generic error containers, and URL containing 'admin.php'). These heuristics are in place to avoid failing tests purely because the exact post-login URL or error message text was not provided. After verifying the app, update these to use precise assertions for best stability.

Limitations
- No attempt was made to invent unverified error messages, specific authenticated landing-page URLs, or internal application behavior. Where information was missing, the test includes a clear TODO and uses conservative heuristics with documentation in this README.

CI Recommendations
- Configure CI to set ADMIN_USERNAME and ADMIN_PASSWORD as secure environment variables.
- Run `npm ci`, `npm run install:browsers`, then `npm test`.
- Collect and store the playwright-report directory and any failed traces/screenshots as build artifacts for debugging.

Contact / Maintenance
- Update selectors in pages/AdminLoginPage.ts after inspecting the application DOM for stable attributes.
- When adding new tests, follow the same POM approach and represent manual steps with test.step().

