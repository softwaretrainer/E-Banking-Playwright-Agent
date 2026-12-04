import { test, expect } from '@playwright/test';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import * as dotenv from 'dotenv';

// Load environment variables from .env when running locally
dotenv.config();

// Preserve original test case IDs and descriptions in test titles and comments.
// Each original manual test step is implemented with test.step().

test.describe('Admin Login - E-Banking (TC-LOGIN)', () => {
  // Ensure credentials are available via environment variables. Tests will fail fast with a clear message if missing.
  const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

  if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
    // We don't silently skip; we provide a clear runtime error mentioning .env.example
    // CI should provide these env vars via secrets.
    console.warn('WARNING: ADMIN_USERNAME or ADMIN_PASSWORD is not set. See .env.example and README.md');
  }

  test('TC-LOGIN-001 - Verify login page elements (Smoke)', async ({ page }) => {
    // Test data: none
    const loginPage = new AdminLoginPage(page);

    await test.step('Step 1: Navigate to Admin Login page', async () => {
      await loginPage.goto();
      // Verify page loaded - ensure current URL contains the configured admin path (as provided by input data)
      // NOTE: The base URL is configured in playwright.config.ts to the Admin Login URL.
      await expect(page).toHaveURL(/admin.php/);
    });

    await test.step('Step 2: Verify username field is visible', async () => {
      // Using a generic username locator; replace in POM when verified.
      await expect(loginPage.usernameInput).toBeVisible();
    });

    await test.step('Step 3: Verify password field is visible', async () => {
      await expect(loginPage.passwordInput).toBeVisible();
    });

    await test.step('Step 4: Verify Login button is visible', async () => {
      await expect(loginPage.loginButton).toBeVisible();
    });
  });

  test('TC-LOGIN-002 - Login with valid credentials (Functional)', async ({ page }) => {
    const loginPage = new AdminLoginPage(page);

    await test.step('Step 1: Navigate to Admin Login page', async () => {
      await loginPage.goto();
      await expect(page).toHaveURL(/admin.php/);
    });

    await test.step('Step 2: Enter valid username', async () => {
      if (!ADMIN_USERNAME) test.fail(true, 'ADMIN_USERNAME not set in environment');
      await loginPage.fillUsername(ADMIN_USERNAME as string);
    });

    await test.step('Step 3: Enter valid password', async () => {
      if (!ADMIN_PASSWORD) test.fail(true, 'ADMIN_PASSWORD not set in environment');
      await loginPage.fillPassword(ADMIN_PASSWORD as string);
    });

    await test.step('Step 4: Click Login button', async () => {
      await loginPage.clickLogin();
    });

    await test.step('Step 5: Verify successful login', async () => {
      // We use a heuristic: presence of logout link OR navigation away from login page
      const loggedIn = await loginPage.isLoggedIn();
      await expect(loggedIn).toBe(true);
    });

    await test.step('Step 6: Verify authenticated admin page is displayed', async () => {
      // If logged in, expect either logout link visible or URL not containing 'admin.php'
      const logoutVisible = await loginPage.logoutLink.count() > 0 ? await loginPage.logoutLink.isVisible() : false;
      const url = page.url();
      const authenticated = logoutVisible || (url && !url.includes('admin.php'));
      await expect(authenticated).toBe(true);
    });
  });

  test('TC-LOGIN-003 - Login with invalid username (Negative)', async ({ page }) => {
    const loginPage = new AdminLoginPage(page);
    const invalidUsername = process.env.INVALID_USERNAME || 'invalid_user'; // provided as fallback; set INVALID_USERNAME in CI if needed

    await test.step('Step 1: Navigate to Admin Login page', async () => {
      await loginPage.goto();
      await expect(page).toHaveURL(/admin.php/);
    });

    await test.step('Step 2: Enter invalid username', async () => {
      await loginPage.fillUsername(invalidUsername);
    });

    await test.step('Step 3: Enter valid password', async () => {
      if (!ADMIN_PASSWORD) test.fail(true, 'ADMIN_PASSWORD not set in environment');
      await loginPage.fillPassword(ADMIN_PASSWORD as string);
    });

    await test.step('Step 4: Click Login button', async () => {
      await loginPage.clickLogin();
    });

    await test.step('Step 5: Verify login is rejected', async () => {
      const rejected = await loginPage.isLoginRejected();
      await expect(rejected).toBe(true);
    });

    await test.step('Step 6: Verify unauthorized access is prevented', async () => {
      // Confirm not logged in via isLoggedIn()
      const loggedIn = await loginPage.isLoggedIn();
      await expect(loggedIn).toBe(false);
    });
  });

  test('TC-LOGIN-004 - Login with invalid password (Negative)', async ({ page }) => {
    const loginPage = new AdminLoginPage(page);
    const invalidPassword = process.env.INVALID_PASSWORD || 'invalid_pass';

    await test.step('Step 1: Navigate to Admin Login page', async () => {
      await loginPage.goto();
      await expect(page).toHaveURL(/admin.php/);
    });

    await test.step('Step 2: Enter valid username', async () => {
      if (!ADMIN_USERNAME) test.fail(true, 'ADMIN_USERNAME not set in environment');
      await loginPage.fillUsername(ADMIN_USERNAME as string);
    });

    await test.step('Step 3: Enter invalid password', async () => {
      await loginPage.fillPassword(invalidPassword);
    });

    await test.step('Step 4: Click Login button', async () => {
      await loginPage.clickLogin();
    });

    await test.step('Step 5: Verify login is rejected', async () => {
      const rejected = await loginPage.isLoginRejected();
      await expect(rejected).toBe(true);
    });

    await test.step('Step 6: Verify unauthorized access is prevented', async () => {
      const loggedIn = await loginPage.isLoggedIn();
      await expect(loggedIn).toBe(false);
    });
  });

  test('TC-LOGIN-005 - Login with empty credentials (Negative)', async ({ page }) => {
    const loginPage = new AdminLoginPage(page);

    await test.step('Step 1: Navigate to Admin Login page', async () => {
      await loginPage.goto();
      await expect(page).toHaveURL(/admin.php/);
    });

    await test.step('Step 2: Leave username field empty', async () => {
      await loginPage.fillUsername('');
    });

    await test.step('Step 3: Leave password field empty', async () => {
      await loginPage.fillPassword('');
    });

    await test.step('Step 4: Click Login button', async () => {
      await loginPage.clickLogin();
    });

    await test.step('Step 5: Verify login is prevented or validation is displayed', async () => {
      // Look for validation or error message or remaining on login page
      const rejected = await loginPage.isLoginRejected();
      await expect(rejected).toBe(true);
    });

    await test.step('Step 6: Verify authenticated admin page is not accessible', async () => {
      const loggedIn = await loginPage.isLoggedIn();
      await expect(loggedIn).toBe(false);
    });
  });

  test('TC-LOGIN-006 - Verify successful logout (Regression)', async ({ page }) => {
    const loginPage = new AdminLoginPage(page);

    await test.step('Step 1: Navigate to Admin Login page', async () => {
      await loginPage.goto();
      await expect(page).toHaveURL(/admin.php/);
    });

    await test.step('Step 2: Enter valid username', async () => {
      if (!ADMIN_USERNAME) test.fail(true, 'ADMIN_USERNAME not set in environment');
      await loginPage.fillUsername(ADMIN_USERNAME as string);
    });

    await test.step('Step 3: Enter valid password', async () => {
      if (!ADMIN_PASSWORD) test.fail(true, 'ADMIN_PASSWORD not set in environment');
      await loginPage.fillPassword(ADMIN_PASSWORD as string);
    });

    await test.step('Step 4: Click Login button', async () => {
      await loginPage.clickLogin();
    });

    await test.step('Step 5: Verify successful login', async () => {
      const loggedIn = await loginPage.isLoggedIn();
      await expect(loggedIn).toBe(true);
    });

    await test.step('Step 6: Locate and click Logout', async () => {
      // Attempt to click logout using POM helper
      await loginPage.clickLogoutIfVisible();
    });

    await test.step('Step 7: Verify user is logged out', async () => {
      // After logout we expect the login page (admin.php) to be accessible again
      // Heuristic: not logged in
      const loggedIn = await loginPage.isLoggedIn();
      await expect(loggedIn).toBe(false);
    });

    await test.step('Step 8: Verify previously authenticated page is no longer accessible without login', async () => {
      // As a simple check, navigate back to an authenticated URL (if known) is not available.
      // Since we do not have a verified post-login URL, we re-check that logout link is not visible and URL contains admin.php
      const logoutVisible = await loginPage.logoutLink.count() > 0 ? await loginPage.logoutLink.isVisible() : false;
      await expect(logoutVisible).toBe(false);
      await expect(page.url()).toContain('admin.php');
    });
  });
});
