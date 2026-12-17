import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import { CheckoutCompletePage } from '../../pages/CheckoutCompletePage';
import { CheckoutInformationPage } from '../../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../../pages/CheckoutOverviewPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Core shopping operations', () => {
  test('Place an order and verify confirmation', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Start fresh, sign in, add the Backpack, and proceed through checkout.
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.openCart();
    const cartPage = new CartPage(page);
    await cartPage.checkout();
    const checkoutInformationPage = new CheckoutInformationPage(page);
    await checkoutInformationPage.enterCustomerInformation('Alex', 'Tester', '10001');
    await checkoutInformationPage.continueToOverview();
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    await expect(checkoutOverviewPage.itemNames).toHaveText(['Sauce Labs Backpack']);
    await expect(checkoutOverviewPage.itemTotal).toHaveText('Item total: $29.99');
    await expect(checkoutOverviewPage.tax).toHaveText('Tax: $2.40');
    await expect(checkoutOverviewPage.total).toHaveText('Total: $32.39');

    // 2. Finish the order and verify the confirmation screen and empty cart.
    await checkoutOverviewPage.finish();
    await expect(page).toHaveURL(/checkout-complete\.html$/);
    const checkoutCompletePage = new CheckoutCompletePage(page);
    await expect(checkoutCompletePage.confirmationHeading).toBeVisible();
    await expect(checkoutCompletePage.dispatchMessage).toBeVisible();
    await expect(checkoutCompletePage.cartButton).toHaveAccessibleName('Cart, empty');
    await expect(checkoutCompletePage.backHomeButton).toBeVisible();

    // 3. Return home and verify the clean catalog state.
    await checkoutCompletePage.backHome();
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
  });
});