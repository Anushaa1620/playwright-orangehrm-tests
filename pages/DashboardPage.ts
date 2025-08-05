import { Page, expect } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async takeScreenshot() {
    await this.page.screenshot({ path: 'dashboard.png' });
  }
}