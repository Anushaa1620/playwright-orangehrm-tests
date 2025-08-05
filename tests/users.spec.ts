import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { UsersPage } from '../pages/UsersPage';

test('User Table Operations', async ({ page }) => {
  const login = new LoginPage(page);
  const users = new UsersPage(page);

  await login.goto();
  await login.login(process.env.USERNAME!, process.env.PASSWORD!);
  await users.navigateToAdmin();

  const testUsername = 'testuser' + Date.now().toString().slice(-4);

  // Add
  await users.addUser(testUsername);

  // Search
  await users.searchUser(testUsername);
  await users.verifyUserInResults(testUsername);

  // Delete
  await users.deleteFirstUser();
});