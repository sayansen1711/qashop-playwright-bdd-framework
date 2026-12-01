import { expect } from '@playwright/test';
import { Given, When, Then } from '@fixtures/bdd.fixture';

Given('I navigate to the QA Shop products catalog', async ({ productsPage }) => {
  await productsPage.open();
});

Given('I am on the loaded QA Shop products catalog', async ({ productsPage }) => {
  await productsPage.open();
  await expect(productsPage.productCards.first()).toBeVisible();
});

Given('I start with a clean browser storage state on the QA Shop products catalog', async ({ productsPage }) => {
  await productsPage.open();
  await productsPage.resetDemoStorage();
  await productsPage.reload();
  await expect(productsPage.productCards.first()).toBeVisible();
});

Given('I record the initial product card count', async ({ productsPage, ctx }) => {
  ctx.initialProductCount = await productsPage.productCards.count();
});

When('I reload the current page', async ({ productsPage }) => {
  await productsPage.reload();
});

Then('no unhandled page runtime errors should occur', async ({ ctx }) => {
  expect(ctx.runtimeErrors).toHaveLength(0);
});
