import { test } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Feature', () => {
  test.beforeEach(async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.goto();
  });

  test('should checkout one item successfully', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    await cartPage.expectCartItemsCount(1);
    await cartPage.checkout();

    await checkoutPage.fillInformation(
      process.env.FIRST_NAME as string,
      process.env.LAST_NAME as string,
      process.env.POSTAL_CODE as string
    );

    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderCompleted();
  });

  test('should checkout multiple items successfully', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.addItemByName('Sauce Labs Bike Light');

    await inventoryPage.goToCart();

    await cartPage.expectCartItemsCount(2);
    await cartPage.checkout();

    await checkoutPage.fillInformation(
      process.env.FIRST_NAME as string,
      process.env.LAST_NAME as string,
      process.env.POSTAL_CODE as string
    );

    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderCompleted();
  });
});