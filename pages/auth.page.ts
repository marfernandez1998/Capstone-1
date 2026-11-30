import type { Page } from '@playwright/test';
import type { RegistrationData } from '../test-data/test-data';

export class AuthPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/login');
  }

  async signUp(data: RegistrationData): Promise<void> {
    await this.page.locator('[data-qa="signup-name"]').fill(data.name);
    await this.page.locator('[data-qa="signup-email"]').fill(data.email);
    await this.page.locator('[data-qa="signup-button"]').click();
  }

  async completeRegistration(data: RegistrationData): Promise<void> {
    await this.page.locator('#id_gender1').check();
    await this.page.locator('[data-qa="password"]').fill(data.password);
    await this.page.locator('[data-qa="days"]').selectOption('10');
    await this.page.locator('[data-qa="months"]').selectOption('5');
    await this.page.locator('[data-qa="years"]').selectOption('1990');
    await this.page.locator('[data-qa="first_name"]').fill(data.firstName);
    await this.page.locator('[data-qa="last_name"]').fill(data.lastName);
    await this.page.locator('[data-qa="address"]').fill('123 Test Street');
    await this.page.locator('[data-qa="country"]').selectOption({ label: data.country });
    await this.page.locator('[data-qa="state"]').fill(data.state);
    await this.page.locator('[data-qa="city"]').fill(data.city);
    await this.page.locator('[data-qa="zipcode"]').fill(data.zipcode);
    await this.page.locator('[data-qa="mobile_number"]').fill(data.mobileNumber);
    await this.page.locator('[data-qa="create-account"]').click();
  }

  async continueAfterAccountAction(): Promise<void> {
    await this.page.locator('[data-qa="continue-button"]').click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.page.locator('[data-qa="login-email"]').fill(email);
    await this.page.locator('[data-qa="login-password"]').fill(password);
    await this.page.locator('[data-qa="login-button"]').click();
  }

  async logout(): Promise<void> {
    await this.page.locator('a[href="/logout"]').click();
  }

  async deleteAccount(): Promise<void> {
    await this.page.locator('a[href="/delete_account"]').click();
  }

  loggedInAs(name: string) {
    return this.page.getByText(`Logged in as ${name}`, { exact: true });
  }
}
