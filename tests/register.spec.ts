import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';

test('AUT-REG-01 - Registro exitoso con datos válidos', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const email = `qa${Date.now()}@example.com`;

  await registerPage.goto();
  await registerPage.register('Laura', 'Test', email, 'Test1234');

  await expect(page.locator('.result')).toHaveText('Your registration completed');
});
test('AUT-REG-02 - Registro con email existente', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const email = `duplicate${Date.now()}@example.com`;

  await registerPage.goto();
  await registerPage.register('Laura', 'Test', email, 'Test1234');

  await expect(page.locator('.result')).toHaveText('Your registration completed');

  await page.locator('.ico-logout').click();

  await registerPage.goto();
  await registerPage.register('Laura', 'Test', email, 'Test1234');

  await expect(page.locator('.validation-summary-errors'))
    .toContainText('The specified email already exists');
});