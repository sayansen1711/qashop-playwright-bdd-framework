import { expect } from '@playwright/test';
import { When, Then } from '@fixtures/bdd.fixture';

When('I sort products by {string}', async ({ productsPage }, sortLabel: string) => {
  await productsPage.sortBy(sortLabel);
});

Then('displayed product prices should be ordered in ascending order', async ({ productsPage }) => {
  const prices = await productsPage.getDisplayedPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

Then('displayed product prices should be ordered in descending order', async ({ productsPage }) => {
  const prices = await productsPage.getDisplayedPrices();
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});

When('I navigate to the next page if pagination is available', async ({ productsPage, ctx }) => {
  if (!(await productsPage.nextPageButton.isVisible())) return;
  ctx.page1FirstCardText = await productsPage.productCards.first().textContent();
  await productsPage.nextPageButton.click();
});

Then('the displayed products should update and returning to the previous page restores Page 1', async ({ productsPage, ctx }) => {
  if (!(await productsPage.prevPageButton.isVisible())) return;
  const page2FirstCard = await productsPage.productCards.first().textContent();
  expect(page2FirstCard).not.toBe(ctx.page1FirstCardText);

  await productsPage.prevPageButton.click();
  expect(await productsPage.productCards.first().textContent()).toBe(ctx.page1FirstCardText);
});

Then('the Previous page button should be disabled on Page 1 if pagination is available', async ({ productsPage }) => {
  if (!(await productsPage.prevPageButton.isVisible())) return;
  await expect(productsPage.prevPageButton).toBeDisabled();
});

Then('navigating to the final page should disable the Next page button', async ({ productsPage }) => {
  if (!(await productsPage.nextPageButton.isVisible())) return;
  while (await productsPage.nextPageButton.isEnabled()) {
    await productsPage.nextPageButton.click();
  }
  await expect(productsPage.nextPageButton).toBeDisabled();
});

When('I navigate to Page 2 and search for {string} if pagination is available', async ({ productsPage }, query: string) => {
  if (!(await productsPage.nextPageButton.isVisible()) || !(await productsPage.nextPageButton.isEnabled())) return;
  await productsPage.nextPageButton.click();
  await productsPage.searchFor(query);
});

Then('pagination should reset to Page 1 with matching results', async ({ productsPage }) => {
  if (await productsPage.prevPageButton.isVisible()) {
    await expect(productsPage.prevPageButton).toBeDisabled();
  }
  expect(await productsPage.productCards.count()).toBeGreaterThan(0);
});
