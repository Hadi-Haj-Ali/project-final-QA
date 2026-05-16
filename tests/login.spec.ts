import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Feature', () => {
  test('should login successfully with valid username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
     process.env.SAUCE_USERNAME as string,
      process.env.SAUCE_PASSWORD as string
    );

    await loginPage.expectLoginSuccess();
  });
});