import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async addProduct() {
    await this.page.goto('/computing-and-internet');
    await this.page.locator('.add-to-cart-button').click();
    await this.page.locator('.bar-notification.success').waitFor();
  }

  async goto() {
    await this.page.goto('/cart');
  }

  async removeProduct() {
    await this.page.locator('[name="removefromcart"]').check();
    await this.page.locator('[name="updatecart"]').click();
  }
}