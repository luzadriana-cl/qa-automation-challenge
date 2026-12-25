import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';

test('AUT-CAR-01 - Agregar un producto al carrito', async ({ page }) => {
  const cartPage = new CartPage(page);

  await cartPage.addProduct();
  await cartPage.goto();

  await expect(page.locator('.cart-item-row .product-name'))
    .toHaveText('Computing and Internet');

  await expect(page.locator('.qty-input')).toHaveValue('1');
});
test('AUT-CAR-02 - Eliminar un producto del carrito', async ({ page }) => {
  const cartPage = new CartPage(page);

  await cartPage.addProduct();
  await cartPage.goto();

  await expect(page.locator('.cart-item-row .product-name'))
    .toHaveText('Computing and Internet');

  await cartPage.removeProduct();

  await expect(page.locator('.order-summary-content'))
    .toContainText('Your Shopping Cart is empty!');
});