import { Page, expect, Locator } from '@playwright/test';

export class DashboardPage {
  dashboardHeader: Locator;
  profileArea: Locator;
  profileText: Locator;
  logoutBtn: Locator;

  constructor(protected page: Page) {
    this.dashboardHeader = this.page.getByRole('heading', {
      name: 'Dashboard',
      level: 6,
    });
    this.profileArea = this.page.locator(
      '//div[@class="oxd-topbar-header-userarea"]'
    );
    this.profileText = this.profileArea.getByText('manda user');
    this.logoutBtn = this.page.getByRole('menuitem', { name: 'Logout' });
  }
}
