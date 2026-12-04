import { Page, Locator } from '@playwright/test';

// Page Object Model for Admin Login Page
// IMPORTANT: Selectors used below are conservative and intended as placeholders.
// The real application should be inspected and selectors replaced with
// stable application-specific locators (data-testids, IDs, or ARIA labels).
// See README.md for TODOs and assumptions.

export class AdminLoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // NOTE: These selectors are intentionally broad to avoid hard failing
    // when the exact attributes are unknown. Replace them after verifying
    // the application's DOM with the browser inspector.
    // TODO: Replace with stable selectors verified against the application.
    this.usernameInput = page.locator('input[name="username"], input[id="username"], input[type="text"]');
    this.passwordInput = page.locator('input[name="password"], input[id="password"], input[type="password"]');

    // For login button we look for common patterns: a submit button or text "Login".
    this.loginButton = page.locator('button[type="submit"], input[type="submit"], button:has-text("Login"), text=Login');

    // Common logout link/button texts
    this.logoutLink = page.locator('text=Logout, text=Log Out, a:has-text("Logout")');

    // Generic error locators: text fragments or common alert classes
    this.errorMessage = page.locator('.error, .alert, .alert-danger, .validation-error, :text("invalid"), :text("Incorrect"), :text("error")');
  }

  async goto() {
    // Navigates to base URL configured by Playwright (see playwright.config.ts)
    // Caller tests should depend on Playwright baseURL being set to the Admin Login URL.
    await this.page.goto('/');
  }

  async fillUsername(username: string) {
    // TODO: If the app uses a different input, replace selector above.
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(username: string, password: string) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLogin();
  }

  async clickLogoutIfVisible() {
    if (await this.logoutLink.count() > 0) {
      if (await this.logoutLink.isVisible()) {
        await this.logoutLink.click();
      }
    }
  }

  async isLoggedIn(): Promise<boolean> {
    // Heuristic: presence of logout link or a navigation away from the login page
    try {
      if (await this.logoutLink.count() > 0 && await this.logoutLink.isVisible())
        return true;
    } catch (e) {
      // ignore
    }

    // As a fallback, if the current URL does not contain 'admin.php' assume logged in.
    // NOTE: This is a heuristic; replace with a reliable authenticated-page selector.
    const url = this.page.url();
    if (url && !url.includes('admin.php')) return true;

    return false;
  }

  async isLoginRejected(): Promise<boolean> {
    // Heuristic: either an error message is visible or user remains on login page
    try {
      if (await this.errorMessage.count() > 0 && await this.errorMessage.isVisible())
        return true;
    } catch (e) {
      // ignore
    }

    // If URL still contains 'admin.php' we assume login attempt didn't navigate away
    const url = this.page.url();
    if (url && url.includes('admin.php')) return true;

    return false;
  }
}
