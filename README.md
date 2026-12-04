# E-Banking Admin Login Testing

This repository contains a Playwright + TypeScript Page Object Model (POM) automation project covering the six supplied test cases for the Admin Login module.

Files included (exactly as requested):
- pages/AdminLoginPage.ts
- tests/admin-login.spec.ts
- playwright.config.ts
- package.json
- tsconfig.json
- .env.example
- .gitignore
- README.md

Important notes and assumptions
-------------------------------
1. Credentials
   - The test suite requires ADMIN_USERNAME and ADMIN_PASSWORD to be set as environment variables (see .env.example).
   - Credentials must NOT be hardcoded. If they are not set the tests that require them will fail with a clear message.

2. Locators and application behavior
   - The selectors in pages/AdminLoginPage.ts are ASSUMED based on common patterns (e.g. input[name="username"], input[name="password"], button[type="submit"], text=Logout).
   - These selectors have NOT been verified against the live application DOM. Per the project rules, we did NOT invent verified locators. You MUST verify and update the selectors in pages/AdminLoginPage.ts to match the true HTML structure.
   - Several assertions in the tests use generic checks (e.g. login form visibility or presence/absence of a logout control) because the exact success/failure messages, redirect URLs, and post-login DOM structure were not provided.
   - TODOs: Update the following selectors in pages/AdminLoginPage.ts after inspecting the application with browser devtools:
     - usernameInput
     - passwordInput
     - loginButton
     - loginForm
     - logoutButton

3. Test step fidelity
   - Each test implements every original step using test.step(). Steps were preserved exactly (number and action text) as requested.

4. Reporting, screenshots and traces
   - Playwright is configured to capture screenshots on failure and retain traces/videos on failure.
   - HTML test report is produced under playwright-report (reporter configured in playwright.config.ts).

5. Execution environment
   - To run locally, copy .env.example to .env and fill in ADMIN_USERNAME and ADMIN_PASSWORD. Optionally set BASE_URL.

Installation and execution
--------------------------
1. Install dependencies and Playwright browsers:
   - npm install
   - npx playwright install
   Or run the helper script:
   - npm run install:deps

2. Create a .env file based on .env.example and set values:
   - cp .env.example .env
   - Edit .env and provide ADMIN_USERNAME and ADMIN_PASSWORD

3. Run the full test suite:
   - npm test

4. Run headed (visible) tests:
   - npm run test:headed

5. Run in debug mode (PWDEBUG):
   - npm run test:debug

How to update locators
----------------------
1. Open the application URL in a browser: the default is in .env.example or playwright.config.ts baseURL.
2. Open DevTools and inspect the username/password inputs and login/logout controls.
3. Update the selectors in pages/AdminLoginPage.ts to use stable attributes, e.g. data-test-id or unique IDs.
   - Prefer data-* attributes or unique IDs for stability, e.g. input[data-testid="admin-username"] or #admin-username.
4. Rerun tests.

Notes about assertions and application behavior
-----------------------------------------------
- The tests avoid asserting specific error message text or post-login URLs because those were not supplied and must not be invented.
- Where necessary the tests assert generic, verifiable conditions such as visibility/absence of elements. If you have exact success/failure indicators (messages, URLs, selectors), update the tests to assert those for stronger validation.

Support
-------
If you need help updating selectors or adapting the tests to the real application behavior, provide the relevant HTML snippets or the DOM attributes for the login controls and we can update the POM and assertions accordingly.
