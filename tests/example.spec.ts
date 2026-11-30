import { expect, test } from './fixtures/test';

test('shows US dollar currency on public pages', async ({ page }) => {
  test.setTimeout(60_000);
  const routes = ['/', '/products', '/login', '/view_cart', '/contact_us', '/test_cases', '/api_list'];

  for (const route of routes) {
    await page.goto(route);
    await page.waitForTimeout(100);
    await expect(page.locator('body')).not.toContainText(/Rs\.?\s*\d|₹\s*\d/);
  }

  await page.goto('/products');
  await expect(page.locator('.features_items .productinfo h2').first()).toContainText(/^\$\d/);
});

test('shows every product price in US dollars', async ({ page }) => {
  test.setTimeout(60_000);

  await page.goto('/products');
  await expect(page.locator('.features_items .productinfo h2').first()).toBeVisible();

  const productPrices = page.locator('.features_items .productinfo h2');
  expect(await page.locator('body').innerText()).not.toMatch(/Rs\.?\s*\d|₹\s*\d/);

  for (const price of await productPrices.all()) {
    await expect(price).toContainText(/^\$\d+(?:\.\d{2})?$/);
  }
});