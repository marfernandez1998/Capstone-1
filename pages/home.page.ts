import type { Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async openLogin(): Promise<void> {
    await this.page.goto('/login');
  }

  async openProducts(): Promise<void> {
    await this.page.goto('/products');
  }

  async openCart(): Promise<void> {
    await this.page.goto('/view_cart');
  }

  async openContactUs(): Promise<void> {
    await this.page.goto('/contact_us');
  }
}
