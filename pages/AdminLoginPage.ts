import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model for the Admin Login page.
 *
 * NOTE (IMPORTANT): The selectors used below are assumptions based on
 * common patterns (e.g. input[name="username"], input[name="password"],
 * button[type="submit"], text=Logout). These locators have NOT been
 * verified against the application DOM. Please update the selectors
 * in this file to match the real application HTML. See README.md for details.
 */
export class AdminLoginPage {
  readonly page: Page;
  // Assumed stable locators (TODO: verify and update)
  readonly usernameInput: string = 'input[name="username"]';
  readonly passwordInput: string = 'input[name="password"]';
  readonly loginButton: string = 'button[type="submit"], button:has-text("Login"), input[type="submit"]';
  readonly loginForm: string = 'form';
  readonly logoutButton: string = 'text=Logout, button:has-text("Logout")';

  constructor(page: Page) {
    this.page = page;
  }

  async goto(url: string) {
    await this.page.goto(url);
  }

  username(): Locator {
    return this.page.locator(this.usernameInput);
  }

  password(): Locator {
    return this.page.locator(this.passwordInput);
  }

  loginBtn(): Locator {
    return this.page.locator(this.loginButton).first();
  }

  loginFormLocator(): Locator {
    return this.page.locator(this.loginForm).first();
  }

  logoutBtn(): Locator {
    return this.page.locator(this.logoutButton).first();
  }

  async fillUsername(username: string) {
    await this.username().fill(username);
  }

  async fillPassword(password: string) {
    await this.password().fill(password);
  }

  async clickLogin() {
    await this.loginBtn().click();
  }

  async clickLogout() {
    await this.logoutBtn().click();
  }
}
