import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async expectItemVisible(itemName: string) {
    await expect(this.page.getByText(itemName)).toBeVisible();
  }

  async expectItemNotVisible(itemName: string) {
    await expect(this.page.getByText(itemName)).toHaveCount(0);
  }

  async expectCartItemsCount(count: number) {
    await expect(this.page.locator('.cart_item')).toHaveCount(count);
  }

  async removeItemByName(itemName: string) {
    const item = this.page.locator('.cart_item').filter({
      hasText: itemName,
    });

    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async checkout() {
    await this.page.locator('[data-test="checkout"]').click();
  }
}