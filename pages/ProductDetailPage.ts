import { Locator, Page } from '@playwright/test';

export class ProductDetailPage {
  readonly page: Page;
  readonly backToProductsButton: Locator;
  readonly description: Locator;
  readonly price: Locator;

  constructor(page: Page) {
    this.page = page;
    this.backToProductsButton = page.getByRole('button', { name: 'Back to products' });
    this.description = page.locator('.inventory_details_desc');
    this.price = page.locator('.inventory_details_price');
  }

  productName(name: string): Locator { return this.page.getByText(name, { exact: true }); }
  addToCartButton(): Locator { return this.page.locator('.inventory_details').getByRole('button', { name: 'Add to cart' }); }
  async backToProducts(): Promise<void> { await this.backToProductsButton.click(); }
}
