import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';

test.describe('Catalog', () => {
  test('browse inventory and open product details', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const detailPage = new ProductDetailPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(inventoryPage.sortDropdown).toHaveValue('az');

    await inventoryPage.openProductDetails('Sauce Labs Backpack');
    await expect(detailPage.productName('Sauce Labs Backpack')).toBeVisible();
    await expect(detailPage.addToCartButton()).toBeVisible();
    await expect(detailPage.backToProductsButton).toBeVisible();

    await detailPage.backToProducts();
    await expect(inventoryPage.heading).toBeVisible();
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });

  test('verify all product sorting modes', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.heading).toBeVisible();
    await expect(page.locator('.inventory_item')).toHaveCount(6);

    expect(await inventoryPage.getProductNames()).toEqual([
      'Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)',
    ]);

    await inventoryPage.sortBy('Name (Z to A)');
    expect(await inventoryPage.getProductNames()).toEqual([
      'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Onesie', 'Sauce Labs Fleece Jacket',
      'Sauce Labs Bolt T-Shirt', 'Sauce Labs Bike Light', 'Sauce Labs Backpack',
    ]);

    await inventoryPage.sortBy('Price (low to high)');
    expect(await inventoryPage.getProductNames()).toEqual([
      'Sauce Labs Onesie', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket',
    ]);

    await inventoryPage.sortBy('Price (high to low)');
    expect(await inventoryPage.getProductNames()).toEqual([
      'Sauce Labs Fleece Jacket', 'Sauce Labs Backpack', 'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Bike Light', 'Sauce Labs Onesie',
    ]);
  });
});
