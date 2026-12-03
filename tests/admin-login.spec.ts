import { test, expect } from '@playwright/test';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import * as dotenv from 'dotenv';

dotenv.config();

const BASE_URL = process.env.BASE_URL || 'https://sureshitacademy.in/EBanking_build1/admin.php';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || '';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const INVALID_USERNAME = process.env.INVALID_USERNAME || '';
const INVALID_PASSWORD = process.env.INVALID_PASSWORD || '';

// Validate required env vars when running tests that need them.
// Tests that expect invalid credentials will use INVALID_* env vars; if not provided, they will be derived.

test.describe('E-Banking Admin Login Testing - Admin Login', () => {
  test.beforeEach(async ({ page }) => {
    // nothing global required here; each test will construct page object
  });

  test('TC-LOGIN-001 - Verify login page elements', async ({ page }) => {
    const adminPage = new AdminLoginPage(page, BASE_URL);

    await test.step('Navigate to Admin Login page', async () => {
      await adminPage.goto();
      // Assert we are on the login URL
      await expect(page).toHaveURL(BASE_URL);
    });

    await test.step('Verify username field is visible', async () => {
      const visible = await adminPage.isUsernameVisible();
      await expect(visible).toBe(true);
    });

    await test.step('Verify password field is visible', async () => {
      const visible = await adminPage.isPasswordVisible();
      await expect(visible).toBe(true);
    });

    await test.step('Verify Login button is visible', async () => {
      const visible = await adminPage.isLoginButtonVisible();
      await expect(visible).toBe(true);
    });
  });

  test('TC-LOGIN-002 - Login with valid credentials', async ({ page }) => {
    const adminPage = new AdminLoginPage(page, BASE_URL);

    await test.step('Navigate to Admin Login page', async () => {
      await adminPage.goto();
      await expect(page).toHaveURL(BASE_URL);
    });

    await test.step('Enter valid username', async () => {
      if (!ADMIN_USERNAME) {
        test.fail(true, 'ADMIN_USERNAME environment variable is not set. See README.md');
      }
      await adminPage.enterUsername(ADMIN_USERNAME);
      // Verify the input contains the username
      await expect(page.locator('input[name="username"]')).toHaveValue(ADMIN_USERNAME);
    });

    await test.step('Enter valid password', async () => {
      if (!ADMIN_PASSWORD) {
        test.fail(true, 'ADMIN_PASSWORD environment variable is not set. See README.md');
      }
      await adminPage.enterPassword(ADMIN_PASSWORD);
      // We cannot assert value visibility for passwords in some apps, but we can check the input has value attribute set
      await expect(page.locator('input[name="password"]')).toHaveValue(ADMIN_PASSWORD);
    });

    await test.step('Click Login button', async () => {
      await adminPage.clickLogin();
    });

    await test.step('Verify successful login', async () => {
      // Heuristic: successful login navigates away from login page. If your app stays on same URL, replace with a post-login selector assert.
      const loggedIn = await adminPage.isLoggedIn();
      await expect(loggedIn).toBe(true);
    });

    await test.step('Verify authenticated admin page is displayed', async () => {
      // Same heuristic as above; this is a placeholder that should be replaced with an assertion for a dashboard element.
      const loggedIn = await adminPage.isLoggedIn();
      await expect(loggedIn).toBe(true);
    });
  });

  test('TC-LOGIN-003 - Login with invalid username', async ({ page }) => {
    const adminPage = new AdminLoginPage(page, BASE_URL);
    const invalidUsername = INVALID_USERNAME || (ADMIN_USERNAME ? `${ADMIN_USERNAME}_invalid` : 'invalid_user');

    await test.step('Navigate to Admin Login page', async () => {
      await adminPage.goto();
      await expect(page).toHaveURL(BASE_URL);
    });

    await test.step('Enter invalid username', async () => {
      await adminPage.enterUsername(invalidUsername);
      await expect(page.locator('input[name="username"]')).toHaveValue(invalidUsername);
    });

    await test.step('Enter valid password', async () => {
      if (!ADMIN_PASSWORD) {
        test.fail(true, 'ADMIN_PASSWORD environment variable is not set. See README.md');
      }
      await adminPage.enterPassword(ADMIN_PASSWORD);
      await expect(page.locator('input[name="password"]')).toHaveValue(ADMIN_PASSWORD);
    });

    await test.step('Click Login button', async () => {
      await adminPage.clickLogin();
    });

    await test.step('Verify login is rejected', async () => {
      // Heuristic: login rejected -> still on login page
      await expect(page).toHaveURL(BASE_URL);
    });

    await test.step('Verify unauthorized access is prevented', async () => {
      // Confirm not logged in by POM heuristic
      const loggedIn = await adminPage.isLoggedIn();
      await expect(loggedIn).toBe(false);
    });
  });

  test('TC-LOGIN-004 - Login with invalid password', async ({ page }) => {
    const adminPage = new AdminLoginPage(page, BASE_URL);
    const invalidPassword = INVALID_PASSWORD || (ADMIN_PASSWORD ? `${ADMIN_PASSWORD}_invalid` : 'invalid_pass');

    await test.step('Navigate to Admin Login page', async () => {
      await adminPage.goto();
      await expect(page).toHaveURL(BASE_URL);
    });

    await test.step('Enter valid username', async () => {
      if (!ADMIN_USERNAME) {
        test.fail(true, 'ADMIN_USERNAME environment variable is not set. See README.md');
      }
      await adminPage.enterUsername(ADMIN_USERNAME);
      await expect(page.locator('input[name="username"]')).toHaveValue(ADMIN_USERNAME);
    });

    await test.step('Enter invalid password', async () => {
      await adminPage.enterPassword(invalidPassword);
      await expect(page.locator('input[name="password"]')).toHaveValue(invalidPassword);
    });

    await test.step('Click Login button', async () => {
      await adminPage.clickLogin();
    });

    await test.step('Verify login is rejected', async () => {
      await expect(page).toHaveURL(BASE_URL);
    });

    await test.step('Verify unauthorized access is prevented', async () => {
      const loggedIn = await adminPage.isLoggedIn();
      await expect(loggedIn).toBe(false);
    });
  });

  test('TC-LOGIN-005 - Login with empty credentials', async ({ page }) => {
    const adminPage = new AdminLoginPage(page, BASE_URL);

    await test.step('Navigate to Admin Login page', async () => {
      await adminPage.goto();
      await expect(page).toHaveURL(BASE_URL);
    });

    await test.step('Leave username field empty', async () => {
      await adminPage.enterUsername('');
      await expect(page.locator('input[name="username"]')).toHaveValue('');
    });

    await test.step('Leave password field empty', async () => {
      await adminPage.enterPassword('');
      await expect(page.locator('input[name="password"]')).toHaveValue('');
    });

    await test.step('Click Login button', async () => {
      await adminPage.clickLogin();
    });

    await test.step('Verify login is prevented or validation is displayed', async () => {
      // Heuristic: login prevented -> still on login page. If your app shows inline validation, replace with assertion on that message.
      await expect(page).toHaveURL(BASE_URL);
    });

    await test.step('Verify authenticated admin page is not accessible', async () => {
      const loggedIn = await adminPage.isLoggedIn();
      await expect(loggedIn).toBe(false);
    });
  });

  test('TC-LOGIN-006 - Verify successful logout', async ({ page }) => {
    const adminPage = new AdminLoginPage(page, BASE_URL);

    await test.step('Navigate to Admin Login page', async () => {
      await adminPage.goto();
      await expect(page).toHaveURL(BASE_URL);
    });

    await test.step('Enter valid username', async () => {
      if (!ADMIN_USERNAME) {
        test.fail(true, 'ADMIN_USERNAME environment variable is not set. See README.md');
      }
      await adminPage.enterUsername(ADMIN_USERNAME);
      await expect(page.locator('input[name="username"]')).toHaveValue(ADMIN_USERNAME);
    });

    await test.step('Enter valid password', async () => {
      if (!ADMIN_PASSWORD) {
        test.fail(true, 'ADMIN_PASSWORD environment variable is not set. See README.md');
      }
      await adminPage.enterPassword(ADMIN_PASSWORD);
      await expect(page.locator('input[name="password"]')).toHaveValue(ADMIN_PASSWORD);
    });

    await test.step('Click Login button', async () => {
      await adminPage.clickLogin();
    });

    await test.step('Verify successful login', async () => {
      const loggedIn = await adminPage.isLoggedIn();
      await expect(loggedIn).toBe(true);
    });

    await test.step('Locate and click Logout', async () => {
      // Attempt to logout via POM. If logout locator is incorrect the method will throw with instruction to update locator.
      try {
        await adminPage.logout();
      } catch (e) {
        test.fail(true, `Logout action could not be completed: ${e.message}`);
      }
    });

    await test.step('Verify user is logged out', async () => {
      // Heuristic: logging out should return to login URL
      await expect(page).toHaveURL(BASE_URL);
    });

    await test.step('Verify previously authenticated page is no longer accessible without login', async () => {
      // Try to navigate to a previously-accessible URL and assert it requires login.
      // Since we don't have a concrete post-login URL, we will re-check isLoggedIn.
      const loggedIn = await adminPage.isLoggedIn();
      await expect(loggedIn).toBe(false);
    });
  });
});
