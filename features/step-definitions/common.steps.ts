import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { expect } from '@playwright/test';
import { Page } from '@playwright/test';

Given('I open login page', async function () {
  await this.page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  );

  this.loginPage = new LoginPage(this.page);
  await expect(this.loginPage.loginHeader).toHaveText('Login');
});

When('I enter username and password', async function () {
  await this.loginPage.usernameInput.fill('Admin');
  await this.loginPage.passwordInput.fill('admin123');
});

When('I login', async function () {
  await this.loginPage.loginBtn.click();
});

Then('I see Dashboard', async function () {
  this.dashboardPage = new DashboardPage(this.page);
  await expect(this.dashboardPage.dashboardHeader).toHaveText('Dashboard');
});

Given('I open {string} page', async function (page: string) {
  const pageUrl = `https://opensource-demo.orangehrmlive.com/web/index.php${page}`;
  const response = await this.page.goto(pageUrl, {
    waitUntil: 'domcontentloaded',
  });
  expect(response).not.toBeNull();
});
