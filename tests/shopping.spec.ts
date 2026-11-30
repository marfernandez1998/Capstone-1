import { createRegistrationData, productSearchTerms, testPayment } from '../test-data/test-data';
import { expect, test } from './fixtures/test';

for (const term of productSearchTerms) {
  test(`searches products for "${term}"`, async ({ page, productsPage }) => {
    await productsPage.open();
    await productsPage.search(term);

    await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
    await expect(productsPage.productCards.first()).toBeVisible();
    await expect(productsPage.productCards.first()).toContainText(new RegExp(term, 'i'));
  });
}

test('adds a product to the cart and removes it', async ({ cartPage, page, productsPage }) => {
  await productsPage.open();
  const productName = await productsPage.firstProductName();
  await productsPage.addProductToCart(productName);
  await productsPage.openCartFromHeader();

  await expect(cartPage.productRow(productName)).toBeVisible();
  await cartPage.removeProduct(productName);
  await expect(cartPage.productRow(productName)).toHaveCount(0);
});

test('completes checkout and places an order', async ({
  authPage,
  cartPage,
  checkoutPage,
  page,
  productsPage,
}) => {
  const user = createRegistrationData();

  await authPage.open();
  await authPage.signUp(user);
  await authPage.completeRegistration(user);
  await expect(page.getByRole('heading', { name: 'Account Created!' })).toBeVisible();
  await authPage.continueAfterAccountAction();

  await productsPage.open();
  const productName = await productsPage.firstProductName();
  await productsPage.addProductToCart(productName);
  await productsPage.openCartFromHeader();
  await cartPage.proceedToCheckout();
  await expect(page.getByRole('heading', { name: 'Address Details' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Review Your Order' })).toBeVisible();
  await expect(page.locator('#address_delivery')).toContainText(user.firstName);

  await checkoutPage.placeOrder(testPayment);
  await expect(page.getByRole('heading', { name: 'Order Placed!' })).toBeVisible();
  await authPage.deleteAccount();
  await expect(page.getByRole('heading', { name: 'Account Deleted!' })).toBeVisible();
});
