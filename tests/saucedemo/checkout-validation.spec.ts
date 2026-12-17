import { expect, test } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import { CheckoutInformationPage } from '../../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../../pages/CheckoutOverviewPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Core shopping operations', () => {
  test('Validate required checkout information and review the order', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Start fresh, sign in, add the Backpack, and begin checkout.
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.openCart();
    const cartPage = new CartPage(page);
    await cartPage.checkout();
    const checkoutInformationPage = new CheckoutInformationPage(page);
    await expect(checkoutInformationPage.firstName).toBeVisible();
    await expect(checkoutInformationPage.lastName).toBeVisible();
    await expect(checkoutInformationPage.postalCode).toBeVisible();

    // 2. Submit the checkout form with all required fields blank.
    await checkoutInformationPage.continueToOverview();
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.errorMessage).toContainText('First Name is required');

    // 3. Enter valid customer information and review the order summary.
    await checkoutInformationPage.enterCustomerInformation('Alex', 'Tester', '10001');
    await checkoutInformationPage.continueToOverview();
    await expect(page).toHaveURL(/checkout-step-two\.html$/);
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    await expect(checkoutOverviewPage.itemNames).toHaveText(['Sauce Labs Backpack']);
    await expect(checkoutOverviewPage.itemPrices).toHaveText(['$29.99']);
    await expect(checkoutOverviewPage.paymentInformation).toBeVisible();
    await expect(checkoutOverviewPage.shippingInformation).toBeVisible();
    await expect(checkoutOverviewPage.itemTotal).toHaveText('Item total: $29.99');
    await expect(checkoutOverviewPage.tax).toHaveText('Tax: $2.40');
    await expect(checkoutOverviewPage.total).toHaveText('Total: $32.39');
  });
});