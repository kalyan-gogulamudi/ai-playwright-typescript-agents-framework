import { Locator, Page } from '@playwright/test';

export type ProductSort = 'Name (A to Z)' | 'Name (Z to A)' | 'Price (low to high)' | 'Price (high to low)';

export class InventoryPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly sortDropdown: Locator;
  readonly cartLink: Locator;
  readonly openMenuButton: Locator;
  readonly closeMenuButton: Locator;
  readonly allItemsLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutButton: Locator;
  readonly resetAppStateButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByText('Products', { exact: true });
    this.sortDropdown = page.getByRole('combobox', { name: 'Sort products' });
    this.cartLink = page.getByRole('button', { name: /Cart/ });
    this.openMenuButton = page.locator('#react-burger-menu-btn');
    this.closeMenuButton = page.locator('#react-burger-cross-btn');
    this.allItemsLink = page.locator('#inventory_sidebar_link');
    this.aboutLink = page.locator('#about_sidebar_link');
    this.logoutButton = page.locator('#logout_sidebar_link');
    this.resetAppStateButton = page.locator('#reset_sidebar_link');
  }

  inventoryItems(): Locator { return this.page.locator('.inventory_item'); }
  inventoryItem(productName: string): Locator { return this.inventoryItems().filter({ has: this.page.getByText(productName, { exact: true }) }); }
  async sortBy(option: ProductSort): Promise<void> { await this.sortDropdown.selectOption({ label: option }); }
  async openProductDetails(productName: string): Promise<void> { await this.inventoryItem(productName).getByRole('button', { name: 'View details for ' + productName }).first().click(); }
  async addToCart(productName: string): Promise<void> { await this.inventoryItem(productName).getByRole('button', { name: 'Add to cart' }).click(); }
  async openCart(): Promise<void> { await this.cartLink.click(); }
  async openMenu(): Promise<void> { await this.openMenuButton.click(); }
  async closeMenu(): Promise<void> { await this.closeMenuButton.click(); }
  async resetAppState(): Promise<void> { await this.resetAppStateButton.click(); }
  async logout(): Promise<void> {
    await this.openMenu();
    await this.logoutButton.evaluate((element: HTMLElement) => element.click());
  }
  async getProductNames(): Promise<string[]> { return this.page.locator('.inventory_item_name').allTextContents(); }
}
