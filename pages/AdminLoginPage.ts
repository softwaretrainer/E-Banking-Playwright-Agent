import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object Model for Admin Login page
 * NOTE: Selectors below are assumptions and MUST be verified against the application.
 * See README.md for details and TODO items.
 */
export class AdminLoginPage {
  readonly page: Page;
  // TODO: Verify these locators against the real application. They are sensible defaults but unverified.
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;

  readonly loginUrl: string;

  constructor(page: Page, loginUrl: string) {
    this.page = page;
    this.loginUrl = loginUrl;

    // Assumed locators. Replace with verified selectors.
    // Preferred to use data-* attributes if available for stability.
    this.usernameInput = page.locator('input[name="username"]'); // TODO: verify
    this.passwordInput = page.locator('input[name="password"]'); // TODO: verify
    this.loginButton = page.locator('button[type="submit"]'); // TODO: verify

    // Generic logout locator. This is highly application specific — verify and replace.
    this.logoutLink = page.locator('text=Logout'); // TODO: verify
  }

  async goto() {
    await this.page.goto(this.loginUrl);
  }

  async isUsernameVisible(): Promise<boolean> {
    try {
      return await this.usernameInput.isVisible();
    } catch (e) {
      return false;
    }
  }

  async isPasswordVisible(): Promise<boolean> {
    try {
      return await this.passwordInput.isVisible();
    } catch (e) {
      return false;
    }
  }

  async isLoginButtonVisible(): Promise<boolean> {
    try {
      return await this.loginButton.isVisible();
    } catch (e) {
      return false;
    }
  }

  async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await Promise.all([
      // wait for navigation or network activity that could follow login click
      this.page.waitForNavigation({ waitUntil: 'load', timeout: 5000 }).catch(() => {}),
      this.loginButton.click()
    ]);
  }

  /**
   * Heuristic for determining if user is logged in.
   * Primary check: URL changed from login URL.
   * If your application uses same URL post-login, replace with an assertion on a post-login element (e.g. dashboard selector).
   */
  async isLoggedIn(): Promise<boolean> {
    const current = this.page.url();
    if (!current) return false;
    return current !== this.loginUrl;
  }

  /**
   * Attempt to logout using a generic 'Logout' locator.
   * If the locator is not present, this method will throw — update the locator in the POM.
   */
  async logout() {
    if (await this.logoutLink.count() === 0) {
      throw new Error('Logout link locator not found. Update pages/AdminLoginPage.ts logoutLink locator.');
    }
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'load', timeout: 5000 }).catch(() => {}),
      this.logoutLink.click()
    ]);
  }
}
