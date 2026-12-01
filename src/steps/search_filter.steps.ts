import { expect } from '@playwright/test';
import { When, Then } from '@fixtures/bdd.fixture';
import { ProductsTestData } from '@data/products.data';

When('I search for {string} in the product search box', async ({ productsPage }, query: string) => {
  await productsPage.searchFor(query);
});

When('I clear the product search box', async ({ productsPage }) => {
  await productsPage.clearSearch();
});

When('I enter a 1000-character overflow string into the search box', async ({ productsPage }) => {
  await productsPage.searchFor(ProductsTestData.search.overflow1000Chars);
});

When('I filter products by category {string}', async ({ productsPage }, category: string) => {
  await productsPage.selectCategory(category);
});

When('I enable the In Stock Only filter if available', async ({ productsPage }) => {
  await productsPage.toggleInStockOnly(true);
});

When('I navigate directly to tampered URL {string}', async ({ productsPage }, tamperedUrl: string) => {
  await productsPage.navigateTo(tamperedUrl);
});

When('I click the Reset Filters button', async ({ productsPage }) => {
  await productsPage.resetFiltersButton.click();
});

Then('the displayed product cards should contain {string} case-insensitively', async ({ productsPage }, keyword: string) => {
  const texts = await productsPage.productCards.allTextContents();
  expect(texts.length).toBeGreaterThan(0);
  for (const text of texts) {
    expect(text.toLowerCase()).toContain(keyword.toLowerCase());
  }
});

Then('the product card count should match the initial catalog count', async ({ productsPage, ctx }) => {
  expect(ctx.initialProductCount).toBeDefined();
  await expect(productsPage.productCards).toHaveCount(ctx.initialProductCount!);
});

Then('{int} product cards should be displayed', async ({ productsPage }, expectedCount: number) => {
  await expect(productsPage.productCards).toHaveCount(expectedCount);
});

Then('the empty state message should be visible', async ({ productsPage }) => {
  await expect(productsPage.emptyStateContainer).toBeVisible();
});

Then('no browser alert dialog should be triggered', async ({ ctx }) => {
  expect(ctx.dialogTriggered).toBe(false);
});

Then('the catalog should display either all initial products or an empty state without errors', async ({ productsPage, ctx }) => {
  const count = await productsPage.productCards.count();
  expect(count === ctx.initialProductCount || count === 0).toBeTruthy();
});

Then('the page should not have horizontal viewport overflow', async ({ page }) => {
  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(hasOverflow).toBe(false);
});

Then('all displayed product cards should belong to category {string}', async ({ productsPage }, category: string) => {
  const texts = await productsPage.productCards.allTextContents();
  expect(texts.length).toBeGreaterThan(0);
  for (const text of texts) {
    expect(text.toLowerCase()).toContain(category.toLowerCase());
  }
});

Then('all displayed product cards should match category {string} and keyword {string}', async ({ productsPage }, category: string, keyword: string) => {
  const texts = await productsPage.productCards.allTextContents();
  for (const text of texts) {
    expect(text.toLowerCase()).toContain(category.toLowerCase());
    expect(text.toLowerCase()).toContain(keyword.toLowerCase());
  }
});

Then('the search box should retain the value {string}', async ({ productsPage }, expectedValue: string) => {
  await expect(productsPage.searchInput).toHaveValue(expectedValue);
});

Then('the filtered product results should remain intact', async ({ productsPage }) => {
  expect(await productsPage.productCards.count()).toBeGreaterThan(0);
});

Then('the page body should remain visible', async ({ page }) => {
  await expect(page.locator('body')).toBeVisible();
});
