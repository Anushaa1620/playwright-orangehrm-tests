import { Page, expect } from '@playwright/test';

export class UsersPage {
  constructor(private page: Page) {}

  async navigateToAdmin() {
    await this.page.getByRole('link', { name: 'Admin' }).click();
    await expect(this.page.locator('h6')).toHaveText('System Users');
  }

  async addUser(username: string) {
    await this.page.getByRole('button', { name: 'Add' }).click();
    await this.page.getByLabel('User Role').click();
    await this.page.getByRole('option', { name: 'ESS' }).click();
    await this.page.getByPlaceholder('Type for hints...').fill('Linda');
    await this.page.getByText('Linda Anderson').click();
    await this.page.getByLabel('Status').click();
    await this.page.getByRole('option', { name: 'Enabled' }).click();
    await this.page.getByLabel('Username').fill(username);
    await this.page.getByLabel('Password').fill('P@ssw0rd123');
    await this.page.getByLabel('Confirm Password').fill('P@ssw0rd123');
    await this.page.getByRole('button', { name: 'Save' }).click();
    await expect(this.page.locator('div.oxd-toast')).toContainText('Success');
  }

  async searchUser(username: string) {
    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByRole('button', { name: 'Search' }).click();
  }

  async editFirstUser(newName: string) {
    await this.page.locator('i.bi-pencil-fill').first().click();
    await this.page.getByLabel('Username').fill(newName);
    await this.page.getByRole('button', { name: 'Save' }).click();
  }

  async deleteFirstUser() {
    await this.page.locator('i.bi-trash').first().click();
    await this.page.getByRole('button', { name: 'Yes, Delete' }).click();
    await expect(this.page.locator('div.oxd-toast')).toContainText('Success');
  }

  async verifyUserInResults(username: string) {
    await expect(this.page.locator('div.oxd-table-cell').nth(3)).toContainText(username);
  }
}