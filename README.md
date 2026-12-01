# QA Shop Products — Playwright + TypeScript BDD & POM Framework

Production-ready Behavior-Driven Development (BDD) automation framework built with **Playwright**, **TypeScript**, **playwright-bdd (Cucumber/Gherkin)**, and the **Page Object Model (POM)** architecture.

Covers all **28 functional test cases** (`TC_PROD_001` through `TC_PROD_028`) for `https://playground.qatools.dev/qashop/products` across Positive, Negative, and Edge scenarios.

## Architecture Overview

```text
qashop-playwright-bdd-framework/
├── features/                       # Gherkin .feature files mapped to TC_PROD_001..028
│   ├── catalog_rendering.feature   # TC_PROD_001 – TC_PROD_005
│   ├── catalog_search.feature      # TC_PROD_006 – TC_PROD_011
│   ├── catalog_filters.feature     # TC_PROD_012 – TC_PROD_016
│   ├── catalog_sort_page.feature   # TC_PROD_017 – TC_PROD_020
│   ├── catalog_cart.feature        # TC_PROD_021 – TC_PROD_024
│   └── catalog_wishlist_a11y.feature # TC_PROD_025 – TC_PROD_028
├── src/
│   ├── data/
│   │   └── products.data.ts        # Externalized test data mapped to TD-01..TD-06
│   ├── fixtures/
│   │   └── bdd.fixture.ts          # Custom playwright-bdd World & POM fixture injection
│   ├── pages/
│   │   ├── BasePage.ts             # Shared navigation, storage & browser utilities
│   │   ├── ProductsPage.ts         # /qashop/products catalog, search, filters, sort, pagination
│   │   └── ProductDetailPage.ts    # /qashop/products/:id PDP & quantity stepper
│   ├── steps/
│   │   ├── common.steps.ts         # Shared Given/When/Then navigation & state steps
│   │   ├── rendering.steps.ts      # Catalog rendering, PDP, out-of-stock & mock API steps
│   │   ├── search_filter.steps.ts  # Search, security payloads, filters & URL persistence steps
│   │   ├── sort_pagination.steps.ts# Sorting & pagination boundary steps
│   │   └── cart_wishlist_a11y.steps.ts # Cart, stepper, wishlist & accessibility steps
│   └── utils/
│       └── network.mock.ts         # Route interception helpers (HTTP 500, single-item feed)
├── .vscode/                        # Preconfigured IDE settings & recommended extensions
├── .github/workflows/              # CI pipeline for automated BDD execution
├── package.json
├── tsconfig.json
└── playwright.config.ts
```

## Quick Start

1. Open the extracted folder directly in **VS Code** (or WebStorm/IntelliJ).
2. Install dependencies and Playwright browsers:
   ```bash
   npm install
   npx playwright install --with-deps
   ```
3. Generate Gherkin specs and execute the full BDD suite:
   ```bash
   npm test
   ```
4. Execute specific tag suites:
   ```bash
   npm run test:smoke      # Runs @positive scenarios
   npm run test:negative   # Runs @negative scenarios
   npm run test:edge       # Runs @edge scenarios
   ```
5. Open the HTML execution report:
   ```bash
   npm run report
   ```
