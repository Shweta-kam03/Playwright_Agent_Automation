import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';

test.describe('Core shopping operations', () => {
  test('Browse products, sort the catalog, and inspect an item', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Start fresh, sign in, and verify the product catalog and sorting choices.
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.sortProducts).toBeVisible();
    await expect(inventoryPage.sortProducts.locator('option')).toHaveText([
      'Name (A to Z)',
      'Name (Z to A)',
      'Price (low to high)',
      'Price (high to low)',

    ]);
    await page.waitForTimeout(5000);

    // 2. Sort products by price from low to high.
    await inventoryPage.sortProducts.selectOption('lohi');
    await expect(await inventoryPage.getProductNames()).toEqual([
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);
    await page.waitForTimeout(5000);

    // 3. Open Sauce Labs Backpack details and verify its name, price, and actions.
    await inventoryPage.openProductDetails('Sauce Labs Backpack');
    const productDetailsPage = new ProductDetailsPage(page);
    await expect(productDetailsPage.productName).toHaveText('Sauce Labs Backpack');
    await expect(productDetailsPage.productPrice).toHaveText('$29.99');
    await expect(productDetailsPage.addToCartButton).toBeVisible();
    await expect(productDetailsPage.backToProductsButton).toBeVisible();
    await page.waitForTimeout(5000);

    // 4. Return to the product catalog.
    await productDetailsPage.backToProducts();
    await expect(inventoryPage.productCards).toHaveCount(6);
    await page.waitForTimeout(5000);
  });
});