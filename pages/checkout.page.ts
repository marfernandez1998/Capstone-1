import type { Page } from '@playwright/test';
import type { PaymentData } from '../test-data/test-data';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async placeOrder(payment: PaymentData): Promise<void> {
    await this.page.locator('a[href="/payment"]').click();
    await this.page.locator('[data-qa="name-on-card"]').fill(payment.nameOnCard);
    await this.page.locator('[data-qa="card-number"]').fill(payment.cardNumber);
    await this.page.locator('[data-qa="cvc"]').fill(payment.cvc);
    await this.page.locator('[data-qa="expiry-month"]').fill(payment.expiryMonth);
    await this.page.locator('[data-qa="expiry-year"]').fill(payment.expiryYear);
    await this.page.locator('[data-qa="pay-button"]').click();
  }
}
