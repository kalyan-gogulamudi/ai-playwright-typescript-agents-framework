import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('1. Authentication', () => {
  test('1.1 Valid login navigates to the inventory page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    await loginPage.goto();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(page.getByText('Accepted usernames are:', { exact: true })).toBeVisible();
    await expect(page.getByText('Password for all users:', { exact: true })).toBeVisible();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.heading).toBeVisible();
    await expect(inventoryPage.inventoryItems()).toHaveCount(6);
    await expect(inventoryPage.cartLink).toHaveAccessibleName('Cart, empty');
  });

  test('1.2 Blank credentials show required-field validation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.submitEmptyForm();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.errorAlert).toBeVisible();
    await expect(loginPage.errorAlert).toContainText('Username is required');
  });

  test('1.3 Locked-out user cannot access inventory', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.errorAlert).toContainText('Sorry, this user has been locked out');
    await expect(page.locator('.inventory_item')).toHaveCount(0);
  });

  test('1.4 Logout returns to login and prevents stale session access', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.usernameInput).toHaveValue('');
    await expect(loginPage.passwordInput).toHaveValue('');
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(loginPage.loginButton).toBeVisible();
    await expect(page).not.toHaveURL(/\/inventory\.html$/);
  });
});
