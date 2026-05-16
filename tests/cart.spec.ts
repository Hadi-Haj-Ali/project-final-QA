import { test } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Add to Cart Feature', () => {
  test.beforeEach(async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.goto();
  });

  test('should add one item and check it in the cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.expectCartBadgeCount(1);

    await inventoryPage.goToCart();

    await cartPage.expectCartItemsCount(1);
    await cartPage.expectItemVisible('Sauce Labs Backpack');
  });

  test('should add multiple items and check them in the cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.addItemByName('Sauce Labs Bike Light');

    await inventoryPage.expectCartBadgeCount(2);

    await inventoryPage.goToCart();

    await cartPage.expectCartItemsCount(2);
    await cartPage.expectItemVisible('Sauce Labs Backpack');
    await cartPage.expectItemVisible('Sauce Labs Bike Light');
  });
});