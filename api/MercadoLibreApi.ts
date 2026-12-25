import { APIRequestContext } from '@playwright/test';

export class MercadoLibreApi {
  constructor(private request: APIRequestContext) {}

  async getDepartments() {
    return await this.request.get(
      'https://www.mercadolibre.com.ar/menu/departments'
    );
  }
}