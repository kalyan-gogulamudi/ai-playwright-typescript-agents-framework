import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('5. Session and Negative Coverage', () => {
  test('5.1 Invalid credentials are rejected', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await loginPage.login('invalid_user', 'invalid_password');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.errorAlert).toContainText('Username and password do not match');
    await expect(page.locator('.inventory_item')).toHaveCount(0);
  });

  test('5.2 Direct inventory navigation requires authentication', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(loginPage.loginButton).toBeVisible();
    await expect(page).not.toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('.inventory_item')).toHaveCount(0);
  });
});
