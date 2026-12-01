import { test as base, createBdd } from 'playwright-bdd';
import { ProductsPage } from '@pages/ProductsPage';
import { ProductDetailPage } from '@pages/ProductDetailPage';
import { NetworkMockHelper } from '@utils/network.mock';

export interface ScenarioContext {
  initialProductCount?: number;
  selectedProductTitle?: string;
  savedUrl?: string;
  page1FirstCardText?: string | null;
  dialogTriggered?: boolean;
  runtimeErrors: string[];
}

export type BddFixtures = {
  productsPage: ProductsPage;
  pdpPage: ProductDetailPage;
  networkMock: NetworkMockHelper;
  ctx: ScenarioContext;
};

export const test = base.extend<BddFixtures>({
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  pdpPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },
  networkMock: async ({ page }, use) => {
    await use(new NetworkMockHelper(page));
  },
  ctx: async ({ page }, use) => {
    const context: ScenarioContext = {
      dialogTriggered: false,
      runtimeErrors: [],
    };
    page.on('dialog', () => {
      context.dialogTriggered = true;
    });
    page.on('pageerror', (err) => {
      context.runtimeErrors.push(err.message);
    });
    await use(context);
  },
});

export const { Given, When, Then } = createBdd(test);
