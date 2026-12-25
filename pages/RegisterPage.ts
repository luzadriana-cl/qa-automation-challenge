import { Page } from '@playwright/test';

export class RegisterPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/register');
  }

  async register(firstName: string, lastName: string, email: string, password: string) {
    await this.page.locator('#FirstName').fill(firstName);
    await this.page.locator('#LastName').fill(lastName);
    await this.page.locator('#Email').fill(email);
    await this.page.locator('#Password').fill(password);
    await this.page.locator('#ConfirmPassword').fill(password);
    await this.page.locator('#register-button').click();
  }
}