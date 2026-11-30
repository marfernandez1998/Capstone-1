import { expect, test } from './fixtures/test';

test('uses a mocked product search API response', async ({ page }) => {
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());

    if (url.pathname === '/api/searchProduct' && route.request().method() === 'POST') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          responseCode: 200,
          products: [
            {
              id: 101,
              name: 'Mocked Playwright Top',
              price: '$500',
              brand: 'Playwright',
              category: { usertype: { usertype: 'Women' }, category: 'Tops' },
            },
          ],
        }),
      });
      return;
    }

    if (url.hostname === 'automationexercise.mock') {
      await route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Mock store</title>' });
      return;
    }

    await route.continue();
  });

  await page.goto('https://automationexercise.mock/');
  const result = await page.evaluate(async () => {
    const response = await fetch('/api/searchProduct', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'search_product=Playwright',
    });
    return { status: response.status, payload: await response.json() };
  });

  expect(result.status).toBe(200);
  expect(result.payload.products[0].name).toBe('Mocked Playwright Top');
});
