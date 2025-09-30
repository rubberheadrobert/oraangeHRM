import { Before, After } from '@cucumber/cucumber';
import { Page, chromium } from 'playwright';

// Before({ tags: '@login' }, async function () {
//   this.browser = await chromium.launch();
//   const context = await this.browser.newContext();
//   this.page = await context.newPage();

//   // Automatic login
//   await this.page.goto('https://example.com/login');
//   await this.page.fill('#username', 'Admin');
//   await this.page.fill('#password', 'admin123');
//   await this.page.click('#loginButton');
// });

Before(async function () {
  await this.openBrowser();
});

Before({ tags: '@login' }, async function () {
  await this.openBrowser('auth.json');
});

After(async function () {
  await this.closeBrowser();
});
