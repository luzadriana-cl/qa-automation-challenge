import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';

test('AUT-LOG-01 - Login con credenciales válidas', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const loginPage = new LoginPage(page);
  const email = `login${Date.now()}@example.com`;
  const password = 'Test1234';

  await registerPage.goto();
  await registerPage.register('Laura', 'Test', email, password);

  await expect(page.locator('.result')).toHaveText('Your registration completed');
  await page.locator('.ico-logout').click();

  await loginPage.goto();
  await loginPage.login(email, password);

  await expect(page.locator('.header-links .account')).toHaveText(email);
});
test('AUT-LOG-02 - Login con contraseña incorrecta', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const loginPage = new LoginPage(page);
  const email = `invalidlogin${Date.now()}@example.com`;
  const password = 'Test1234';

  await registerPage.goto();
  await registerPage.register('Laura', 'Test', email, password);

  await expect(page.locator('.result')).toHaveText('Your registration completed');
  await page.locator('.ico-logout').click();

  await loginPage.goto();
  await loginPage.login(email, 'WrongPassword');

  await expect(page.locator('.validation-summary-errors'))
    .toContainText('The credentials provided are incorrect');
});