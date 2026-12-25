import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';

test('Falla intencional - Cantidad incorrecta en el carrito @demo', async ({ page }) => {
  const cartPage = new CartPage(page);

  await cartPage.addProduct();
  await cartPage.goto();

  // Falla intencional para demostrar la generación de reportes y capturas.
  // Se agrega una unidad, pero se esperan dos deliberadamente.
  await expect(page.locator('.qty-input')).toHaveValue('2');
});