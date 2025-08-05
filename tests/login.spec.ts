import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test('Login Workflow', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  await login.goto();
  await login.login(process.env.USERNAME!, process.env.PASSWORD!);
  await login.expectDashboardVisible();
  await dashboard.takeScreenshot();
});