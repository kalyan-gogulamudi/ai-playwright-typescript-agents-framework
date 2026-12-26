import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
  });
});
