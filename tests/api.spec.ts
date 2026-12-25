import { test, expect } from '@playwright/test';
import { MercadoLibreApi } from '../api/MercadoLibreApi';

test('API-001 - Validar que la respuesta contenga departments', async ({ request }) => {
  const mercadoLibreApi = new MercadoLibreApi(request);

  const response = await mercadoLibreApi.getDepartments();

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body).toHaveProperty('departments');
});