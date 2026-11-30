import type { Locator, Page } from '@playwright/test';

export class ProductsPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/products');
  }

  async search(term: string): Promise<void> {
    await this.page.locator('#search_product').fill(term);
    await this.page.locator('#submit_search').click();
  }

  get productCards(): Locator {
    return this.page.locator('.features_items .product-image-wrapper');
  }

  async firstProductName(): Promise<string> {
    return (await this.page.locator('.features_items .productinfo p').first().innerText()).trim();
  }

  async addProductToCart(name: string): Promise<void> {
    const product = this.productCards.filter({ hasText: name }).first();
    await product.hover();
    await product.locator('.productinfo .add-to-cart').click();
    await this.page.getByRole('button', { name: 'Continue Shopping' }).click();
  }

  async openCartFromHeader(): Promise<void> {
    await this.page.locator('a[href="/view_cart"]').first().click();
  }
}
