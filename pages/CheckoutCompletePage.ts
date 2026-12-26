import { Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly page: Page;
  readonly heading: Locator;
  readonly thankYouHeading: Locator;
  readonly dispatchText: Locator;
  readonly backHomeButton: Locator;
  readonly generatePdfButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByText('Checkout: Complete!', { exact: true });
    this.thankYouHeading = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.dispatchText = page.getByText('Your order has been dispatched', { exact: false });
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
    this.generatePdfButton = page.getByRole('button', { name: 'Generate PDF order' });
  }

  async backHome(): Promise<void> { await this.backHomeButton.click(); }
}
