import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';
import { LogoutPage } from '../../pages/LogoutPage';

test.describe('Core shopping operations', () => {
  test('Log out and block access to authenticated pages', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const logoutPage = new LogoutPage(page);

    // 1. Start in a fresh browser session, navigate to Sauce Demo, and sign in.
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(inventoryPage.productCards).toHaveCount(6);

    // 2. Open the navigation menu and select Logout.
    await logoutPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();
    await expect(loginPage.username).toHaveValue('');
    await expect(loginPage.password).toHaveValue('');

    // 3. Navigate directly to the inventory route after logout.
    await logoutPage.visitInventoryDirectly();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();
    await expect(inventoryPage.productCards).toHaveCount(0);
  });
});