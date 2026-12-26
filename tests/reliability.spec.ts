// spec: spec/saucedemo-regression-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('8. Network, console, and security edge checks', () => {
  test('8.1 Refresh and session stability', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await page.reload();
    await inventoryPage.openCart();
    await expect(new CartPage(page).cartItem('Sauce Labs Backpack')).toHaveCount(1);
  });

  test('8.2 Direct URL route tampering has safe fallbacks', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    for (const url of [
      'https://www.saucedemo.com/cart.html?test=1',
      'https://www.saucedemo.com/inventory-item.html?id=',
      'https://www.saucedemo.com/checkout-step-two.html/extra',
    ]) {
      await page.goto(url);
      await expect(page.getByText('Internal Server Error', { exact: false })).toBeHidden();
      await expect(page.locator('body')).not.toContainText('Stack trace');
    }
  });

  test('8.3 Standard-user happy path has no uncaught JavaScript exceptions', async ({ page }) => {
    const uncaught: string[] = [];
    page.on('pageerror', (error) => uncaught.push(error.message));

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy('Price (high to low)');
    await inventoryPage.openCart();
    await new CartPage(page).continueShopping();
    await inventoryPage.openMenu();
    await inventoryPage.logout();

    expect(uncaught).toEqual([]);
  });

  test('8.4 Customer data is not placed in URLs', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await new CartPage(page).checkout();

    await page.getByRole('textbox', { name: 'First Name' }).fill('Ada');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Lovelace');
    await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('90210');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page).not.toHaveURL(/Ada|Lovelace|90210/);
  });

  test('8.5 Rapid checkout navigation produces one confirmation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await new CartPage(page).checkout();
    await page.getByRole('textbox', { name: 'First Name' }).fill('Ada');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Lovelace');
    await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('90210');
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Finish' }).dblclick();
    await expect(page).toHaveURL(/checkout-complete\.html$/);
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toHaveCount(1);
  });
});
