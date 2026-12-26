import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('3. Cart', () => {
  test('3.1 Add, update, and remove cart items', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.cartLink).toHaveAccessibleName('Cart, empty');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartLink).toContainText('1');
    await expect(inventoryPage.inventoryItem('Sauce Labs Backpack').getByRole('button', { name: 'Remove' })).toBeVisible();
    await inventoryPage.openCart();
    await expect(cartPage.heading).toBeVisible();
    await expect(cartPage.cartItem('Sauce Labs Backpack')).toContainText('1');
    await expect(cartPage.cartItem('Sauce Labs Backpack')).toContainText('$29.99');
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
    await cartPage.removeProduct('Sauce Labs Backpack');
    await expect(cartPage.cartItem('Sauce Labs Backpack')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });

  test('3.2 Continue shopping preserves cart contents', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();
    await expect(cartPage.cartItem('Sauce Labs Bike Light')).toContainText('1');
    await cartPage.continueShopping();
    await expect(inventoryPage.heading).toBeVisible();
    await expect(inventoryPage.inventoryItem('Sauce Labs Bike Light').getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(inventoryPage.cartLink).toContainText('1');
  });
});
