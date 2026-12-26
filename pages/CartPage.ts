import { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByText('Your Cart', { exact: true });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  cartItem(productName: string): Locator {
    return this.page.locator('.cart_item').filter({ has: this.page.getByText(productName, { exact: true }) });
  }

  async removeProduct(productName: string): Promise<void> {
    await this.cartItem(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async checkout(): Promise<void> { await this.checkoutButton.click(); }
  async continueShopping(): Promise<void> { await this.continueShoppingButton.click(); }
}
