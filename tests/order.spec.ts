import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

test.describe('Order Completion', () => {
  test('complete an order and verify totals', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const informationPage = new CheckoutInformationPage(page);
    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await informationPage.fillInformation('Test', 'User', '12345');
    await informationPage.continue();

    await expect(overviewPage.cartItem('Sauce Labs Backpack')).toContainText('$29.99');
    await expect(page.getByText('SauceCard #31337', { exact: true })).toBeVisible();
    await expect(page.getByText('Free Pony Express Delivery!', { exact: true })).toBeVisible();
    await expect(page.getByText('Item total: $29.99', { exact: true })).toBeVisible();
    await expect(page.getByText('Tax: $2.40', { exact: true })).toBeVisible();
    await expect(page.getByText('Total: $32.39', { exact: true })).toBeVisible();

    await overviewPage.finish();
    await expect(completePage.heading).toBeVisible();
    await expect(completePage.thankYouHeading).toBeVisible();
    await expect(completePage.dispatchText).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
    await expect(completePage.backHomeButton).toBeVisible();
    await expect(completePage.generatePdfButton).toBeVisible();

    await completePage.backHome();
    await expect(inventoryPage.heading).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });

  test('prevent protected pages after logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.logout();
    await expect(loginPage.loginButton).toBeVisible();

    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(loginPage.loginButton).toBeVisible();
    await expect(page).not.toHaveURL(/\/inventory\.html$/);

    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.heading).toBeVisible();
  });
});
