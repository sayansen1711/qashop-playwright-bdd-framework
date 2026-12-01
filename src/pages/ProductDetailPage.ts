import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailPage extends BasePage {
  readonly productTitle: Locator;
  readonly incrementQtyButton: Locator;
  readonly decrementQtyButton: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = page.getByRole('heading', { level: 1 });
    this.incrementQtyButton = page.getByRole('button', { name: /increase|increment|\+/i });
    this.decrementQtyButton = page.getByRole('button', { name: /decrease|decrement|-/i });
    this.quantityInput = page
      .getByRole('spinbutton')
      .or(page.locator('input[type="number"], [data-testid="quantity-value"]'))
      .first();
    this.addToCartButton = page.getByRole('button', { name: /add to cart/i });
  }

  async setQuantityByButtons(targetQty: number): Promise<void> {
    while ((await this.getCurrentQuantity()) < targetQty) {
      await this.incrementQtyButton.click();
    }
    while ((await this.getCurrentQuantity()) > targetQty) {
      await this.decrementQtyButton.click();
    }
  }

  async getCurrentQuantity(): Promise<number> {
    const tagName = await this.quantityInput.evaluate((el) => el.tagName.toLowerCase());
    if (tagName === 'input') {
      return parseInt(await this.quantityInput.inputValue(), 10) || 1;
    }
    return parseInt((await this.quantityInput.textContent()) || '1', 10) || 1;
  }
}
