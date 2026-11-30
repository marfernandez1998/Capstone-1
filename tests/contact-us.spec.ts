import { expect, test } from './fixtures/test';

test('submits the contact form successfully', async ({ contactUsPage, page }) => {
  await contactUsPage.open();
  await contactUsPage.submit(
    'Playwright Tester',
    'playwright@example.com',
    'Automation framework feedback',
    'This message verifies the contact form submission flow.',
  );

  await expect(
    page.locator('#contact-page').getByText('Success! Your details have been submitted successfully.'),
  ).toBeVisible();
});
