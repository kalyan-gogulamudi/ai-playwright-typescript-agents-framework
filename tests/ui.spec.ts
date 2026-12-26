// spec: spec/saucedemo-regression-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('7. Responsive and accessibility regression', () => {
  test('7.1 Desktop layout baseline', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.heading).toBeVisible();
    await expect(inventoryPage.sortDropdown).toBeVisible();
  });

  test('7.2 Common tablet and mobile layouts', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);

    for (const viewport of [{ width: 1280, height: 720 }, { width: 768, height: 1024 }, { width: 375, height: 812 }]) {
      await page.setViewportSize(viewport);
      await expect(inventoryPage.sortDropdown).toBeVisible();
      await inventoryPage.openMenu();
      await expect(inventoryPage.allItemsLink).toBeVisible();
      await inventoryPage.closeMenu();
    }
  });

  test('7.3 Keyboard-only happy path', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.usernameInput.focus();
    await page.keyboard.type('standard_user');
    await page.keyboard.press('Tab');
    await page.keyboard.type('secret_sauce');
    await page.keyboard.press('Enter');
    await expect(new InventoryPage(page).heading).toBeVisible();
  });

  test('7.4 Screen reader names and semantics', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(loginPage.usernameInput).toHaveAccessibleName('Username');
    await expect(loginPage.passwordInput).toHaveAccessibleName('Password');
    await expect(loginPage.loginButton).toHaveAccessibleName('Login');
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(new InventoryPage(page).sortDropdown).toHaveAccessibleName('Sort products');
  });

  test('7.5 Zoom and text scaling remain usable', async ({ page }) => {
    await page.setViewportSize({ width: 960, height: 540 });
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.sortDropdown).toBeVisible();
    await inventoryPage.openCart();
  });
});
