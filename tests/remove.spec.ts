import { test } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Remove from Cart Feature', () => {
  test.beforeEach(async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.goto();
  });

  test('should add one item, remove it, and verify cart is empty', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.expectCartBadgeCount(1);

    await inventoryPage.goToCart();

    await cartPage.expectCartItemsCount(1);
    await cartPage.expectItemVisible('Sauce Labs Backpack');

    await cartPage.removeItemByName('Sauce Labs Backpack');

    await cartPage.expectCartItemsCount(0);
    await cartPage.expectItemNotVisible('Sauce Labs Backpack');
  });

  test('should add multiple items, remove them one by one, and verify cart status', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.addItemByName('Sauce Labs Bike Light');

    await inventoryPage.expectCartBadgeCount(2);

    await inventoryPage.goToCart();

    await cartPage.expectCartItemsCount(2);
    await cartPage.expectItemVisible('Sauce Labs Backpack');
    await cartPage.expectItemVisible('Sauce Labs Bike Light');

    await cartPage.removeItemByName('Sauce Labs Backpack');

    await cartPage.expectCartItemsCount(1);
    await cartPage.expectItemNotVisible('Sauce Labs Backpack');
    await cartPage.expectItemVisible('Sauce Labs Bike Light');

    await cartPage.removeItemByName('Sauce Labs Bike Light');

    await cartPage.expectCartItemsCount(0);
    await cartPage.expectItemNotVisible('Sauce Labs Bike Light');
  });
});