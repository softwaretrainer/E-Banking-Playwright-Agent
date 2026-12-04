import { test, expect } from '@playwright/test';
import { AdminLoginPage } from '../pages/AdminLoginPage';

const BASE_URL = process.env.BASE_URL || 'https://sureshitacademy.in/EBanking_build1/admin.php';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

/**
 * Test suite mapping exactly the provided test cases. Each test.step maps
 * precisely to the original test steps. Tests use environment variables for
 * credentials. If credentials are missing tests that require them will fail
 * with a clear error message directing the user to README and .env.example.
 */

test.describe('E-Banking Admin Login Testing - Admin Login', () => {
  test('TC-LOGIN-001 | Smoke | Verify login page elements', async ({ page }) => {
    const adminPage = new AdminLoginPage(page);

    await test.step('Step 1: Navigate to Admin Login page', async () => {
      await adminPage.goto(BASE_URL);
    });

    await test.step('Step 2: Verify username field is visible', async () => {
      await expect(adminPage.username(), 'Username field locator may be incorrect - update pages/AdminLoginPage.ts').toBeVisible();
    });

    await test.step('Step 3: Verify password field is visible', async () => {
      await expect(adminPage.password(), 'Password field locator may be incorrect - update pages/AdminLoginPage.ts').toBeVisible();
    });

    await test.step('Step 4: Verify Login button is visible', async () => {
      await expect(adminPage.loginBtn(), 'Login button locator may be incorrect - update pages/AdminLoginPage.ts').toBeVisible();
    });
  });

  test('TC-LOGIN-002 | Functional | Login with valid credentials', async ({ page }) => {
    if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
      throw new Error('ADMIN_USERNAME and ADMIN_PASSWORD must be set as environment variables. See README.md and .env.example');
    }

    const adminPage = new AdminLoginPage(page);

    await test.step('Step 1: Navigate to Admin Login page', async () => {
      await adminPage.goto(BASE_URL);
    });

    await test.step('Step 2: Enter valid username', async () => {
      await adminPage.fillUsername(ADMIN_USERNAME);
    });

    await test.step('Step 3: Enter valid password', async () => {
      await adminPage.fillPassword(ADMIN_PASSWORD);
    });

    await test.step('Step 4: Click Login button', async () => {
      await adminPage.clickLogin();
    });

    await test.step('Step 5: Verify successful login', async () => {
      // We cannot assume a specific URL or success message. We verify either that a Logout control
      // is visible or that the login form is no longer visible. If neither condition is true,
      // this assertion will fail and the README contains guidance to update selectors/assumptions.
      const logoutCount = await adminPage.logoutBtn().count();
      if (logoutCount > 0) {
        await expect(adminPage.logoutBtn(), 'Logout button not visible after login - verify selector in pages/AdminLoginPage.ts').toBeVisible();
      } else {
        await expect(adminPage.loginFormLocator(), 'Login form still visible after login - this indicates login may have failed or selectors are not accurate').not.toBeVisible();
      }
    });

    await test.step('Step 6: Verify authenticated admin page is displayed', async () => {
      // Same verification approach as prior step: expect either an authenticated-only control or
      // the login form to be hidden. This step remains intentionally generic because the exact
      // authenticated page structure is unknown.
      const logoutCount = await adminPage.logoutBtn().count();
      if (logoutCount > 0) {
        await expect(adminPage.logoutBtn()).toBeVisible();
      } else {
        await expect(adminPage.loginFormLocator()).not.toBeVisible();
      }
    });
  });

  test('TC-LOGIN-003 | Negative | Login with invalid username', async ({ page }) => {
    if (!ADMIN_PASSWORD) {
      throw new Error('ADMIN_PASSWORD must be set as environment variable for negative tests. See README.md and .env.example');
    }

    const adminPage = new AdminLoginPage(page);
    const invalidUsername = (ADMIN_USERNAME || 'admin') + '_invalid';

    await test.step('Step 1: Navigate to Admin Login page', async () => {
      await adminPage.goto(BASE_URL);
    });

    await test.step('Step 2: Enter invalid username', async () => {
      await adminPage.fillUsername(invalidUsername);
    });

    await test.step('Step 3: Enter valid password', async () => {
      await adminPage.fillPassword(ADMIN_PASSWORD);
    });

    await test.step('Step 4: Click Login button', async () => {
      await adminPage.clickLogin();
    });

    await test.step('Step 5: Verify login is rejected', async () => {
      // We cannot assert a specific error message. We assert that the login form remains visible,
      // which indicates that login was not accepted. If the application redirects to the same login
      // page on failure, the form would still be visible. If it shows an inline error, update selectors.
      await expect(adminPage.loginFormLocator(), 'Expected login to be rejected - login form should remain visible').toBeVisible();
    });

    await test.step('Step 6: Verify unauthorized access is prevented', async () => {
      // Ensure that authenticated-only control (like logout) is not visible after failed login.
      await expect(adminPage.logoutBtn(), 'Logout should not be visible after failed login').not.toBeVisible();
    });
  });

  test('TC-LOGIN-004 | Negative | Login with invalid password', async ({ page }) => {
    if (!ADMIN_USERNAME) {
      throw new Error('ADMIN_USERNAME must be set as environment variable for negative tests. See README.md and .env.example');
    }

    const adminPage = new AdminLoginPage(page);
    const invalidPassword = (ADMIN_PASSWORD || 'password') + '_invalid';

    await test.step('Step 1: Navigate to Admin Login page', async () => {
      await adminPage.goto(BASE_URL);
    });

    await test.step('Step 2: Enter valid username', async () => {
      await adminPage.fillUsername(ADMIN_USERNAME);
    });

    await test.step('Step 3: Enter invalid password', async () => {
      await adminPage.fillPassword(invalidPassword);
    });

    await test.step('Step 4: Click Login button', async () => {
      await adminPage.clickLogin();
    });

    await test.step('Step 5: Verify login is rejected', async () => {
      await expect(adminPage.loginFormLocator(), 'Expected login to be rejected - login form should remain visible').toBeVisible();
    });

    await test.step('Step 6: Verify unauthorized access is prevented', async () => {
      await expect(adminPage.logoutBtn(), 'Logout should not be visible after failed login').not.toBeVisible();
    });
  });

  test('TC-LOGIN-005 | Negative | Login with empty credentials', async ({ page }) => {
    const adminPage = new AdminLoginPage(page);

    await test.step('Step 1: Navigate to Admin Login page', async () => {
      await adminPage.goto(BASE_URL);
    });

    await test.step('Step 2: Leave username field empty', async () => {
      await adminPage.fillUsername('');
    });

    await test.step('Step 3: Leave password field empty', async () => {
      await adminPage.fillPassword('');
    });

    await test.step('Step 4: Click Login button', async () => {
      await adminPage.clickLogin();
    });

    await test.step('Step 5: Verify login is prevented or validation is displayed', async () => {
      // We assert the login form remains visible. If the application shows inline validation messages,
      // please update the test to assert the exact validation selector/text.
      await expect(adminPage.loginFormLocator(), 'Expected login to be prevented when credentials empty').toBeVisible();
    });

    await test.step('Step 6: Verify authenticated admin page is not accessible', async () => {
      await expect(adminPage.logoutBtn(), 'Logout should not be visible when not authenticated').not.toBeVisible();
    });
  });

  test('TC-LOGIN-006 | Regression | Verify successful logout', async ({ page }) => {
    if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
      throw new Error('ADMIN_USERNAME and ADMIN_PASSWORD must be set as environment variables. See README.md and .env.example');
    }

    const adminPage = new AdminLoginPage(page);

    await test.step('Step 1: Navigate to Admin Login page', async () => {
      await adminPage.goto(BASE_URL);
    });

    await test.step('Step 2: Enter valid username', async () => {
      await adminPage.fillUsername(ADMIN_USERNAME);
    });

    await test.step('Step 3: Enter valid password', async () => {
      await adminPage.fillPassword(ADMIN_PASSWORD);
    });

    await test.step('Step 4: Click Login button', async () => {
      await adminPage.clickLogin();
    });

    await test.step('Step 5: Verify successful login', async () => {
      const logoutCount = await adminPage.logoutBtn().count();
      if (logoutCount > 0) {
        await expect(adminPage.logoutBtn()).toBeVisible();
      } else {
        await expect(adminPage.loginFormLocator()).not.toBeVisible();
      }
    });

    await test.step('Step 6: Locate and click Logout', async () => {
      const logoutCount = await adminPage.logoutBtn().count();
      if (logoutCount > 0) {
        await adminPage.clickLogout();
      } else {
        // If logout button is not found we cannot proceed. Fail with clear message so the
        // locator/flow can be updated.
        throw new Error('Logout control not found after login. Update pages/AdminLoginPage.ts selectors or adjust test flow.');
      }
    });

    await test.step('Step 7: Verify user is logged out', async () => {
      // After logout we expect the login form to be visible again.
      await expect(adminPage.loginFormLocator(), 'Login form should be visible after logout').toBeVisible();
    });

    await test.step('Step 8: Verify previously authenticated page is no longer accessible without login', async () => {
      // As a generic check, ensure logout control is no longer visible.
      await expect(adminPage.logoutBtn(), 'Logout should not be visible after logging out').not.toBeVisible();
    });
  });
});
