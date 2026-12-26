// spec: spec/saucedemo-regression-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

 test.describe('1. Login and session management', () => {
  test('1.3 Missing password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.usernameInput.fill('standard_user');
    await loginPage.loginButton.click();
    await expect(loginPage.errorAlert).toContainText('Password is required');
    await expect(loginPage.usernameInput).toHaveValue('standard_user');
    await expect(loginPage.passwordInput).toBeEmpty();
  });

  test('1.4 Missing username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.passwordInput.fill('secret_sauce');
    await loginPage.loginButton.click();
    await expect(loginPage.errorAlert).toContainText('Username is required');
  });

  test('1.7 Special-user login matrix', async ({ page }) => {
    const loginPage = new LoginPage(page);
    for (const username of ['problem_user', 'performance_glitch_user', 'error_user', 'visual_user']) {
      await loginPage.goto();
      await loginPage.login(username, 'secret_sauce');
      await expect(page).toHaveURL(/\/inventory\.html$/);
      await expect(page.getByText(username, { exact: true })).toBeHidden();
    }
  });
});
