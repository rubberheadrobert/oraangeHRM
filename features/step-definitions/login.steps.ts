import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { expect } from '@playwright/test';

When(
  'I enter username {string} and password {string}',
  async function (username: string, password: string) {
    await this.loginPage.usernameInput.fill(username);
    await this.loginPage.passwordInput.fill(password);
  }
);

Then('I see Invalid Credentials error', async function () {
  await expect(this.loginPage.errorAlert).toBeVisible();
});

When('I logout', async function () {
  await this.dashboardPage.profileArea.click();

  await expect(this.dashboardPage.logoutBtn).toBeVisible();
  await this.dashboardPage.logoutBtn.click();
});

Then('I see login page', async function () {
  this.loginPage = new LoginPage(this.page);
  await expect(this.loginPage.loginHeader).toBeVisible();
  await expect(this.loginPage.loginHeader).toHaveText('Login');
});
