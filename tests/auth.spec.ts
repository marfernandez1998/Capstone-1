import { createRegistrationData, invalidLoginCases } from '../test-data/test-data';
import { expect, test } from './fixtures/test';

test.describe('account management', () => {
  test('registers, logs out, logs back in, and deletes the account', async ({
    authPage,
    page,
  }) => {
    const user = createRegistrationData();

    await authPage.open();
    await authPage.signUp(user);
    await authPage.completeRegistration(user);
    await expect(page.getByRole('heading', { name: 'Account Created!' })).toBeVisible();
    await authPage.continueAfterAccountAction();
    await expect(authPage.loggedInAs(user.name)).toBeVisible();

    await authPage.logout();
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
    await authPage.login(user.email, user.password);
    await expect(authPage.loggedInAs(user.name)).toBeVisible();

    await authPage.deleteAccount();
    await expect(page.getByRole('heading', { name: 'Account Deleted!' })).toBeVisible();
  });

  for (const credentials of invalidLoginCases) {
    test(`rejects invalid login for ${credentials.email}`, async ({ authPage, page }) => {
      await authPage.open();
      await authPage.login(credentials.email, credentials.password);
      await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
    });
  }
});
