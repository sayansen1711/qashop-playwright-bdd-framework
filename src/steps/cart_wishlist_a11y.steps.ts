import { expect } from '@playwright/test';
import { When, Then } from '@fixtures/bdd.fixture';

When('I click Add to cart on the first in-stock product card', async ({ productsPage }) => {
  const card = productsPage.getFirstInStockCard();
  await productsPage.getAddToCartButton(card).click();
});

When('I rapidly click Add to cart {int} times on the first in-stock product card', async ({ productsPage }, clickCount: number) => {
  const addBtn = productsPage.getAddToCartButton(productsPage.getFirstInStockCard());
  for (let i = 0; i < clickCount; i++) {
    await addBtn.click();
  }
});

Then('the header cart badge count should be {int}', async ({ productsPage }, expectedCount: number) => {
  expect(await productsPage.getCartCount()).toBe(expectedCount);
});

Then('the header cart badge count should remain {int}', async ({ productsPage }, expectedCount: number) => {
  expect(await productsPage.getCartCount()).toBe(expectedCount);
});

When('I set the Product Detail Page quantity to {int} using stepper buttons', async ({ pdpPage }, targetQty: number) => {
  await pdpPage.setQuantityByButtons(targetQty);
});

When('I click Add to cart on the Product Detail Page', async ({ pdpPage }) => {
  await pdpPage.addToCartButton.click();
});

Then('the Product Detail Page quantity should be {int}', async ({ pdpPage }, expectedQty: number) => {
  expect(await pdpPage.getCurrentQuantity()).toBe(expectedQty);
});

Then('the Product Detail Page decrement button should be disabled', async ({ pdpPage }) => {
  await expect(pdpPage.decrementQtyButton).toBeDisabled();
});

When('I click the wishlist button on the first product card', async ({ productsPage }) => {
  const wishlistBtn = productsPage.getWishlistButton(productsPage.productCards.first());
  await wishlistBtn.click();
});

Then('the first product card wishlist button should be active', async ({ productsPage }) => {
  const wishlistBtn = productsPage.getWishlistButton(productsPage.productCards.first());
  await expect(wishlistBtn).toHaveAttribute('aria-pressed', 'true');
});

Then('the first product card wishlist button should remain active', async ({ productsPage }) => {
  const wishlistBtn = productsPage.getWishlistButton(productsPage.productCards.first());
  await expect(wishlistBtn).toHaveAttribute('aria-pressed', 'true');
});

Then('the first product card wishlist button should be inactive', async ({ productsPage }) => {
  const wishlistBtn = productsPage.getWishlistButton(productsPage.productCards.first());
  await expect(wishlistBtn).toHaveAttribute('aria-pressed', 'false');
});

Then('every product card Add to cart button should have a unique accessible name', async ({ productsPage }) => {
  const addButtons = productsPage.productCards.getByRole('button', { name: /add .* to cart|add to cart/i });
  const count = await addButtons.count();
  expect(count).toBeGreaterThan(1);

  const accessibleNames = new Set<string>();
  for (let i = 0; i < count; i++) {
    const ariaLabel = await addButtons.nth(i).getAttribute('aria-label');
    const name = ariaLabel || (await addButtons.nth(i).textContent())?.trim() || '';
    accessibleNames.add(name);
  }
  expect(accessibleNames.size).toBe(count);
});

When('I focus the search input and press Tab', async ({ productsPage, page }) => {
  await productsPage.searchInput.focus();
  await expect(productsPage.searchInput).toBeFocused();
  await page.keyboard.press('Tab');
});

Then('keyboard focus should advance to the next interactive control', async ({ page }) => {
  const activeTag = await page.evaluate(() => document.activeElement?.tagName.toLowerCase());
  expect(['input', 'select', 'button', 'a']).toContain(activeTag);
});
