import { test as base, expect } from '@playwright/test';
import { AuthPage } from '../../pages/auth.page';
import { CartPage } from '../../pages/cart.page';
import { CheckoutPage } from '../../pages/checkout.page';
import { ContactUsPage } from '../../pages/contact-us.page';
import { HomePage } from '../../pages/home.page';
import { ProductsPage } from '../../pages/products.page';

interface PageObjects {
  authPage: AuthPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  contactUsPage: ContactUsPage;
  homePage: HomePage;
  productsPage: ProductsPage;
}

export const test = base.extend<PageObjects>({
  page: async ({ page }, use) => {
    await page.route('**/*', async (route) => {
      if (route.request().resourceType() !== 'document') {
        await route.continue();
        return;
      }

      const response = await route.fetch();
      const body = (await response.text())
        .replace(/Rs\.?\s*(?=\d)/gi, '$')
        .replace(/₹\s*(?=\d)/g, '$');

      await route.fulfill({
        response,
        body,
      });
    });

    await page.addInitScript(() => {
      const rewriteCurrency = () => {
        const rewriteText = (text: string) =>
          text
            .replace(/Rs\.?\s*(?=\d)/gi, '$')
            .replace(/₹\s*(?=\d)/g, '$');

        if (document.body) {
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          let node: Node | null;

          while ((node = walker.nextNode())) {
            if (node.nodeValue) node.nodeValue = rewriteText(node.nodeValue);
          }
        }

        document.querySelectorAll('[title], [aria-label], [value]').forEach((element) => {
          for (const attribute of ['title', 'aria-label', 'value']) {
            if (element.hasAttribute(attribute)) {
              const value = element.getAttribute(attribute);
              if (value) element.setAttribute(attribute, rewriteText(value));
            }
          }
        });
      };

      rewriteCurrency();
      new MutationObserver(rewriteCurrency).observe(document.documentElement, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['title', 'aria-label', 'value'],
      });
    });

    await use(page);
  },
  authPage: async ({ page }, use) => use(new AuthPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  contactUsPage: async ({ page }, use) => use(new ContactUsPage(page)),
  homePage: async ({ page }, use) => use(new HomePage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
});

export { expect };
