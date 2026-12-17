import { type Locator, type Page } from '@playwright/test';

export class LogoutPage {
  readonly openMenuButton: Locator;
  readonly logoutButton: Locator;

  constructor(readonly page: Page) {
    this.openMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  async logout(): Promise<void> {
    await this.openMenuButton.click();
    await this.logoutButton.click();
  }

  async visitInventoryDirectly(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
  }
}