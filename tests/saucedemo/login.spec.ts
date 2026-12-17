import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Core shopping operations', () => {
  test('Sign in and handle invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Start in a fresh browser session and navigate to the login page.
    await loginPage.goto();
    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // 2. Submit an unrecognized username with the demo password.
    await loginPage.login('unknown_user', 'secret_sauce');
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
    await expect(loginPage.loginButton).toBeVisible();
    await page.waitForTimeout(5000);

    // 3. Replace the credentials with the standard demo user and sign in.
    await loginPage.login('standard_user', 'secret_sauce');
    await page.waitForTimeout(5000);
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
    await page.waitForTimeout(2000);
  });
});