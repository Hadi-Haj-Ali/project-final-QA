import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async addItemByName(itemName: string) {
    const item = this.page.locator('.inventory_item').filter({
      hasText: itemName,
    });

    await item.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeItemByName(itemName: string) {
    const item = this.page.locator('.inventory_item').filter({
      hasText: itemName,
    });

    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async goToCart() {
    await this.page.locator('.shopping_cart_link').click();
  }

  async expectCartBadgeCount(count: number) {
    await expect(this.page.locator('.shopping_cart_badge')).toHaveText(String(count));
  }

  async expectCartBadgeHidden() {
    await expect(this.page.locator('.shopping_cart_badge')).toHaveCount(0);
  }

  async sortBy(option: string) {
    await this.page.locator('[data-test="product-sort-container"]').selectOption(option);
  }

  async getItemNames() {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }

  async getItemPrices() {
    const prices = await this.page.locator('.inventory_item_price').allTextContents();

    return prices.map((price) => Number(price.replace('$', '')));
  }
}