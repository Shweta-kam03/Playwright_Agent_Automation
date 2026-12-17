import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Core shopping operations', () => {
  test('Add, review, and remove products in the cart', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Start fresh, sign in, and add Sauce Labs Backpack to the cart.
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 1 items');
    await expect(inventoryPage.productCard('Sauce Labs Backpack').getByRole('button', { name: 'Remove' })).toBeVisible();

    // 2. Add Sauce Labs Bike Light and review both items in the cart.
    await inventoryPage.addProduct('Sauce Labs Bike Light');
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 2 items');
    await inventoryPage.openCart();
    const cartPage = new CartPage(page);
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
    await expect(cartPage.itemQuantities).toHaveText(['1', '1']);

    // 3. Continue shopping and remove the Backpack from the catalog.
    await cartPage.continueShopping();
    await inventoryPage.removeProduct('Sauce Labs Backpack');
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 1 items');
    await expect(inventoryPage.productCard('Sauce Labs Backpack').getByRole('button', { name: 'Add to cart' })).toBeVisible();

    // 4. Reopen the cart and verify only the Bike Light remains.
    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Bike Light']);
    await expect(cartPage.itemQuantities).toHaveText(['1']);
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
  });
});