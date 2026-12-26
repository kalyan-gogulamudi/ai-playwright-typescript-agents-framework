// spec: spec/saucedemo-regression-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('4. Cart', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('4.2 Add multiple distinct items', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();

    const cartPage = new CartPage(page);
    await expect(cartPage.cartItem('Sauce Labs Backpack')).toHaveCount(1);
    await expect(cartPage.cartItem('Sauce Labs Bike Light')).toHaveCount(1);
  });

  test('4.3 Repeated add prevents duplicate rows', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openProductDetails('Sauce Labs Backpack');
    await page.goBack();
    await inventoryPage.openCart();

    const cartPage = new CartPage(page);
    await expect(cartPage.page.locator('.cart_item')).toHaveCount(1);
  });

  test('4.4 Remove one item and re-add it', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();

    const cartPage = new CartPage(page);
    await cartPage.removeProduct('Sauce Labs Backpack');
    await expect(cartPage.cartItem('Sauce Labs Backpack')).toHaveCount(0);
    await cartPage.continueShopping();
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await expect(cartPage.cartItem('Sauce Labs Backpack')).toHaveCount(1);
  });

  test('4.5 Empty cart remains safe', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.openCart();
    const cartPage = new CartPage(page);
    await expect(cartPage.page.locator('.cart_item')).toHaveCount(0);
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await cartPage.continueShopping();
    await expect(inventoryPage.heading).toBeVisible();
  });

  test('4.7 Cart refresh and browser history remain consistent', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await page.reload();

    const cartPage = new CartPage(page);
    await expect(cartPage.cartItem('Sauce Labs Backpack')).toHaveCount(1);
    await page.goBack();
    await expect(inventoryPage.heading).toBeVisible();
  });

  test('4.8 Cart item name opens matching detail page', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();

    const cartPage = new CartPage(page);
    await cartPage.cartItem('Sauce Labs Backpack').getByRole('button', { name: 'View details for Sauce Labs Backpack' }).click();
    await expect(page).toHaveURL(/inventory-item\.html\?id=4$/);
  });
});
