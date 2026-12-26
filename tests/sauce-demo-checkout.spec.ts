import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

test.describe('4. Checkout', () => {
  test('4.1 Required checkout information is validated', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const informationPage = new CheckoutInformationPage(page);
    const overviewPage = new CheckoutOverviewPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();

    await expect(informationPage.heading).toBeVisible();
    await expect(informationPage.firstNameInput).toBeVisible();
    await expect(informationPage.lastNameInput).toBeVisible();
    await expect(informationPage.postalCodeInput).toBeVisible();
    await expect(informationPage.continueButton).toBeVisible();
    await expect(informationPage.cancelButton).toBeVisible();

    await informationPage.continue();
    await expect(informationPage.errorAlert).toContainText('Error: First Name is required');

    await informationPage.fillInformation('Alex', 'Tester', '10001');
    await informationPage.continue();
    await expect(page).toHaveURL(/checkout-step-two\.html$/);
    await expect(overviewPage.heading).toBeVisible();
  });

  test('4.2 Complete checkout and verify totals and confirmation', async ({ page }) => {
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

    await expect(informationPage.firstNameInput).toBeVisible();
    await informationPage.fillInformation('Alex', 'Tester', '10001');
    await informationPage.continue();

    await expect(overviewPage.cartItem('Sauce Labs Backpack')).toContainText('$29.99');
    await expect(page.locator('.summary_info_label', { hasText: 'Payment Information' })).toBeVisible();
    await expect(page.locator('.summary_info_label', { hasText: 'Shipping Information' })).toBeVisible();
    await expect(page.locator('.summary_subtotal_label')).toHaveText('Item total: $29.99');
    await expect(page.locator('.summary_tax_label')).toHaveText('Tax: $2.40');
    await expect(page.locator('.summary_total_label')).toHaveText('Total: $32.39');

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

  test('4.3 Cancel checkout returns to a safe previous page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const informationPage = new CheckoutInformationPage(page);
    const overviewPage = new CheckoutOverviewPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();

    await informationPage.cancel();
    await expect(cartPage.heading).toBeVisible();
    await expect(cartPage.cartItem('Sauce Labs Backpack')).toBeVisible();

    await cartPage.checkout();
    await informationPage.fillInformation('Alex', 'Tester', '10001');
    await informationPage.continue();
    await expect(overviewPage.heading).toBeVisible();

    await overviewPage.cancel();
    await expect(inventoryPage.heading).toBeVisible();
    await expect(inventoryPage.inventoryItem('Sauce Labs Backpack').getByRole('button', { name: 'Remove' })).toBeVisible();
  });
});
