import { chromium } from 'playwright';
import { LoginPage } from '../../pages/LoginPage';

export async function saveAuthState() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Navigate and log in
  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  );
  const loginPage = new LoginPage(page);
  await loginPage.usernameInput.fill('Admin');
  await loginPage.passwordInput.fill('admin123');
  await loginPage.loginBtn.click();

  // Wait until dashboard is visible
  await page.waitForSelector('h6:has-text("Dashboard")');

  // Save storage state
  await page.context().storageState({ path: 'auth.json' });

  await browser.close();
}
