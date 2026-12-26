import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';

test.describe('2. Catalog and Navigation', () => {
  test('2.1 Inventory catalog and product details are usable', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const detailPage = new ProductDetailPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.inventoryItems()).toHaveCount(6);

    for (const itemName of [
      'Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)',
    ]) {
      const item = inventoryPage.inventoryItem(itemName);
      await expect(item).toBeVisible();
      await expect(item.locator('img')).toBeVisible();
      await expect(item.getByText(/\$/)).toBeVisible();
      await expect(item.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    }

    await inventoryPage.openProductDetails('Sauce Labs Backpack');
    await expect(detailPage.productName('Sauce Labs Backpack')).toBeVisible();
    await expect(detailPage.description).toBeVisible();
    await expect(detailPage.price).toHaveText('$29.99');
    await expect(detailPage.backToProductsButton).toBeVisible();

    await detailPage.backToProducts();
    await expect(inventoryPage.heading).toBeVisible();
  });

  test('2.2 All catalog sorting options produce ordered results', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.sortDropdown).toHaveValue('az');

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

  test('2.3 Menu actions and reset app state behave correctly', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addToCart('Sauce Labs Backpack');

    await inventoryPage.openMenu();
    await expect(inventoryPage.allItemsLink).toBeVisible();
    await expect(inventoryPage.aboutLink).toBeVisible();
    await expect(inventoryPage.logoutButton).toBeVisible();
    await expect(inventoryPage.resetAppStateButton).toBeVisible();

    await inventoryPage.resetAppState();
    await inventoryPage.closeMenu();
    await page.reload();
    await expect(inventoryPage.cartLink).toHaveAccessibleName('Cart, empty');
    await expect(inventoryPage.inventoryItem('Sauce Labs Backpack').getByRole('button', { name: 'Add to cart' })).toBeVisible();

    await inventoryPage.openMenu();
    await inventoryPage.allItemsLink.click();
    await expect(inventoryPage.heading).toBeVisible();
  });
});
