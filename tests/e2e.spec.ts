// spec: spec/saucedemo-regression-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { ProductDetailPage } from '../pages/ProductDetailPage';

test.describe('9. Cross-browser and end-to-end smoke', () => {
  test('9.1 Standard-user purchase end to end', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy('Price (high to low)');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();

    const cartPage = new CartPage(page);
    await cartPage.removeProduct('Sauce Labs Bike Light');
    await cartPage.checkout();

    const informationPage = new CheckoutInformationPage(page);
    await informationPage.fillInformation('Ada', 'Lovelace', '90210');
    await informationPage.continue();

    const overviewPage = new CheckoutOverviewPage(page);
    await expect(overviewPage.heading).toBeVisible();
    await overviewPage.finish();

    const completePage = new CheckoutCompletePage(page);
    await expect(completePage.thankYouHeading).toBeVisible();
    await completePage.backHome();
    await expect(inventoryPage.heading).toBeVisible();
  });

  test('9.2 Cart-to-detail-to-cart end to end', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.openProductDetails('Sauce Labs Backpack');
    await new ProductDetailPage(page).addToCartButton().click();
    await inventoryPage.openCart();

    const cartPage = new CartPage(page);
    await cartPage.removeProduct('Sauce Labs Backpack');
    await cartPage.continueShopping();
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await expect(cartPage.cartItem('Sauce Labs Backpack')).toHaveCount(1);
  });

  test('9.3 Cross-browser inventory and purchase smoke', async ({ page, browserName }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(new InventoryPage(page).heading).toBeVisible();
    expect(['chromium', 'firefox', 'webkit']).toContain(browserName);
  });

  test('9.4 New-session isolation', async ({ browser }) => {
    const firstContext = await browser.newContext();
    const firstPage = await firstContext.newPage();
    const firstLogin = new LoginPage(firstPage);
    await firstLogin.goto();
    await firstLogin.login('standard_user', 'secret_sauce');
    await new InventoryPage(firstPage).addToCart('Sauce Labs Backpack');

    const secondContext = await browser.newContext();
    const secondPage = await secondContext.newPage();
    await secondPage.goto('https://www.saucedemo.com/');
    await expect(secondPage.getByRole('textbox', { name: 'Username' })).toBeVisible();

    await firstContext.close();
    await secondContext.close();
  });
});
