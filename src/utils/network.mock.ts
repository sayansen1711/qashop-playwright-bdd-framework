import { Page } from '@playwright/test';

export class NetworkMockHelper {
  constructor(private readonly page: Page) {}

  /**
   * Simulates an HTTP 500 Internal Server Error for product feed API calls (TC_PROD_004)
   */
  async mockProductsApi500(): Promise<void> {
    await this.page.route('**/api/**/products**', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal Server Error' }),
      });
    });
  }

  /**
   * Simulates a catalog feed returning exactly 1 product item (TC_PROD_005)
   */
  async mockSingleProductResponse(payload: unknown): Promise<void> {
    await this.page.route('**/api/**/products**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(payload),
      });
    });
  }
}
