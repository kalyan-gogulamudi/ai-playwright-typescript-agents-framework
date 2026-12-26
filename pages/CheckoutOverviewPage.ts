import { Locator, Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByText('Checkout: Overview', { exact: true });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
  }

  cartItem(productName: string): Locator {
    return this.page.locator('.cart_item').filter({ has: this.page.getByText(productName, { exact: true }) });
  }

  async finish(): Promise<void> { await this.finishButton.click(); }
  async cancel(): Promise<void> { await this.cancelButton.click(); }
}
