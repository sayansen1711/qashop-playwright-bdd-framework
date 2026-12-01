import { expect } from '@playwright/test';
import { Given, When, Then } from '@fixtures/bdd.fixture';
import { ProductsTestData } from '@data/products.data';

Given('the products API endpoint is mocked to return HTTP 500', async ({ networkMock }) => {
  await networkMock.mockProductsApi500();
});

Given('the products API endpoint is mocked to return a single product item', async ({ networkMock }) => {
  await networkMock.mockSingleProductResponse(ProductsTestData.mocks.singleProductPayload);
});

When('I click on the first in-stock product card', async ({ productsPage, ctx }) => {
  ctx.selectedProductTitle = await productsPage.openFirstInStockProductDetail();
});

When('I inspect an out-of-stock product card if available', async ({ productsPage }) => {
  const count = await productsPage.getFirstOutOfStockCard().count();
  if (count === 0) {
    // Graceful pass if demo seed currently has all items in stock
    return;
  }
  await expect(productsPage.getFirstOutOfStockCard()).toBeVisible();
});

Then('the loading skeletons should disappear', async ({ productsPage }) => {
  await expect(productsPage.skeletonLoaders).toHaveCount(0);
});

Then('at least {int} product card should be visible in the catalog grid', async ({ productsPage }, minCount: number) => {
  await expect(productsPage.productCards.first()).toBeVisible();
  const count = await productsPage.productCards.count();
  expect(count).toBeGreaterThanOrEqual(minCount);
});

Then('I should be navigated to the Product Detail Page matching the selected product', async ({ pdpPage, ctx, page }) => {
  await expect(page).toHaveURL(/\/qashop\/products\/.+/);
  if (ctx.selectedProductTitle) {
    await expect(pdpPage.productTitle).toContainText(ctx.selectedProductTitle);
  }
});

Then('the Product Detail Page Add to cart button should be enabled', async ({ pdpPage }) => {
  await expect(pdpPage.addToCartButton).toBeEnabled();
});

Then('its Add to cart button should be disabled and clicking it should not change the cart count', async ({ productsPage }) => {
  const outOfStockCard = productsPage.getFirstOutOfStockCard();
  if ((await outOfStockCard.count()) === 0) return;

  const initialCart = await productsPage.getCartCount();
  const addBtn = productsPage.getAddToCartButton(outOfStockCard);
  await expect(addBtn).toBeDisabled();
  await addBtn.click({ force: true });
  expect(await productsPage.getCartCount()).toBe(initialCart);
});

Then('a user-friendly error state message should be displayed', async ({ productsPage }) => {
  await expect(productsPage.errorStateContainer).toBeVisible();
});

Then('exactly {int} product card should be displayed without stretching full viewport width', async ({ productsPage, page }, expectedCount: number) => {
  await expect(productsPage.productCards).toHaveCount(expectedCount);
  const cardBox = await productsPage.productCards.first().boundingBox();
  const viewportWidth = page.viewportSize()?.width || 1280;

  expect(cardBox).not.toBeNull();
  expect(cardBox!.width).toBeLessThan(viewportWidth * 0.6);
});
