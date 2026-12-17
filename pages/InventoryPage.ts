import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly sortProducts: Locator;
  readonly cartButton: Locator;

  constructor(readonly page: Page) {
    this.productCards = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.sortProducts = page.getByRole('combobox', { name: 'Sort products' });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
  }

  productCard(name: string): Locator {
    return this.productCards.filter({ hasText: name });
  }

  async addProduct(name: string): Promise<void> {
    await this.productCard(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProduct(name: string): Promise<void> {
    await this.productCard(name).getByRole('button', { name: 'Remove' }).click();
  }

  async openProductDetails(name: string): Promise<void> {
    await this.page.getByRole('button', { name: 'View details for ' + name }).last().click();
  }

  async openCart(): Promise<void> {
    await this.cartButton.click();
  }

  async getProductNames(): Promise<string[]> {
    return (await this.productNames.allTextContents()).map((name) => name.trim());
  }
}