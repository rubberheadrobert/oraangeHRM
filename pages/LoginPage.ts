import { Page, expect, Locator } from '@playwright/test';

export class LoginPage {
  loginHeader: Locator;
  usernameInput: Locator;
  passwordInput: Locator;
  loginBtn: Locator;
  errorAlert: Locator;

  constructor(protected page: Page) {
    this.loginHeader = this.page.getByRole('heading', {
      name: 'Login',
      level: 5,
    });
    this.usernameInput = this.page.getByPlaceholder('Username');
    this.passwordInput = this.page.getByPlaceholder('Password');
    this.loginBtn = this.page.getByRole('button', { name: 'Login' });
    this.errorAlert = this.page.getByRole('alert');
  }
}
