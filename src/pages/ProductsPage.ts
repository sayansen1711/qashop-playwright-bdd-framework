import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  // Header & Badges
  readonly cartBadge: Locator;
  readonly wishlistBadge: Locator;

  // Search, Filters & Sort Controls
  readonly searchInput: Locator;
  readonly clearSearchButton: Locator;
  readonly categorySelect: Locator;
  readonly inStockCheckbox: Locator;
  readonly sortSelect: Locator;
  readonly resetFiltersButton: Locator;

  // Catalog Grid & States
  readonly skeletonLoaders: Locator;
  readonly productCards: Locator;
  readonly emptyStateContainer: Locator;
  readonly errorStateContainer: Locator;
  readonly retryButton: Locator;

  // Pagination
  readonly prevPageButton: Locator;
  readonly nextPageButton: Locator;

  constructor(page: Page) {
    super(page);

    this.cartBadge = page.locator('[data-testid="cart-badge"], header a[href*="cart"] span').first();
    this.wishlistBadge = page.locator('[data-testid="wishlist-badge"], header a[href*="wishlist"] span').first();

    this.searchInput = page.getByRole('searchbox').or(page.getByPlaceholder(/search/i)).first();
    this.clearSearchButton = page.getByRole('button', { name: /clear search/i });
    this.categorySelect = page
      .getByRole('combobox', { name: /category/i })
      .or(page.locator('select[name*="category" i]'))
      .first();
    this.inStockCheckbox = page.getByRole('checkbox', { name: /in stock/i });
    this.sortSelect = page
      .getByRole('combobox', { name: /sort/i })
      .or(page.locator('select[name*="sort" i]'))
      .first();
    this.resetFiltersButton = page.getByRole('button', { name: /reset filters|clear all/i });

    this.skeletonLoaders = page.locator('[data-testid="product-skeleton"], .skeleton, [aria-busy="true"]');
    this.productCards = page.locator('[data-testid="product-card"], article');
    this.emptyStateContainer = page.getByText(/no products found/i);
    this.errorStateContainer = page.getByText(/something went wrong|failed to load|error/i);
    this.retryButton = page.getByRole('button', { name: /retry|try again/i });

    this.prevPageButton = page.getByRole('button', { name: /previous|prev/i });
    this.nextPageButton = page.getByRole('button', { name: /next/i });
  }

  async open(): Promise<void> {
    await this.navigateTo('/qashop/products');
  }

  async searchFor(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async clearSearch(): Promise<void> {
    if (await this.clearSearchButton.isVisible()) {
      await this.clearSearchButton.click();
    } else {
      await this.searchInput.fill('');
    }
  }

  async selectCategory(category: string): Promise<void> {
    if (await this.categorySelect.isVisible()) {
      await this.categorySelect.selectOption({ label: category });
    } else {
      await this.page.getByRole('button', { name: new RegExp(`^${category}$`, 'i') }).click();
    }
  }

  async toggleInStockOnly(checked: boolean): Promise<void> {
    if (await this.inStockCheckbox.isVisible()) {
      if (checked) {
        await this.inStockCheckbox.check();
      } else {
        await this.inStockCheckbox.uncheck();
      }
    }
  }

  async sortBy(optionLabel: string): Promise<void> {
    await this.sortSelect.selectOption({ label: optionLabel });
  }

  getAddToCartButton(card: Locator): Locator {
    return card.getByRole('button', { name: /add .* to cart|add to cart/i });
  }

  getWishlistButton(card: Locator): Locator {
    return card.getByRole('button', { name: /wishlist|favorite/i });
  }

  getFirstInStockCard(): Locator {
    return this.productCards.filter({ hasNotText: /out of stock/i }).first();
  }

  getFirstOutOfStockCard(): Locator {
    return this.productCards.filter({ hasText: /out of stock/i }).first();
  }

  async getDisplayedPrices(): Promise<number[]> {
    const priceTexts = await this.productCards.locator('[data-testid="product-price"], .price').allTextContents();
    return priceTexts
      .map((t) => parseFloat(t.replace(/[^0-9.]/g, '')))
      .filter((n) => !Number.isNaN(n));
  }

  async getCartCount(): Promise<number> {
    if (!(await this.cartBadge.isVisible())) return 0;
    const text = (await this.cartBadge.textContent())?.trim() || '0';
    return parseInt(text, 10) || 0;
  }

  async openFirstInStockProductDetail(): Promise<string> {
    const inStockCard = this.getFirstInStockCard();
    const titleLocator = inStockCard.locator('h2, h3, [data-testid="product-title"]').first();
    const title = (await titleLocator.textContent())?.trim() || '';
    await titleLocator.click();
    return title;
  }
}
