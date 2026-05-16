import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('login and save browser state', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(
    process.env.SAUCE_USERNAME as string,
    process.env.SAUCE_PASSWORD as string
  );

  await loginPage.expectLoginSuccess();

  await page.context().storageState({
    path: 'playwright/.auth/user.json',
  });
});