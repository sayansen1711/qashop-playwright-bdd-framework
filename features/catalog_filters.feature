@filters
Feature: QA Shop Filtering & URL State Persistence
  As a shopper narrowing down products
  I want filters to combine accurately and persist across page reloads via URL parameters

  @TC_PROD_012 @positive @high
  Scenario: Single category filter narrows product grid accurately
    Given I am on the loaded QA Shop products catalog
    When I filter products by category "Electronics"
    Then all displayed product cards should belong to category "Electronics"

  @TC_PROD_013 @positive @high
  Scenario: Multiple filters combine with Boolean AND semantics
    Given I am on the loaded QA Shop products catalog
    When I filter products by category "Electronics"
    And I enable the In Stock Only filter if available
    And I search for "pro" in the product search box
    Then all displayed product cards should match category "Electronics" and keyword "pro"

  @TC_PROD_014 @positive @high
  Scenario: Active filter and search state persists across browser page reload via URL params
    Given I am on the loaded QA Shop products catalog
    When I filter products by category "Electronics"
    And I search for "pro" in the product search box
    And I reload the current page
    Then the search box should retain the value "pro"
    And the filtered product results should remain intact

  @TC_PROD_015 @negative @medium
  Scenario: Tampered URL query parameters degrade gracefully without crashing
    When I navigate directly to tampered URL "/qashop/products?category=INVALID_CAT&page=-5&sort=unknown"
    Then the page body should remain visible
    And no unhandled page runtime errors should occur

  @TC_PROD_016 @edge @medium
  Scenario: Mutually exclusive filters yield empty state and Reset Filters restores catalog
    Given I am on the loaded QA Shop products catalog
    And I record the initial product card count
    When I filter products by category "Books"
    And I search for "Mechanical Keyboard" in the product search box
    Then the empty state message should be visible
    When I click the Reset Filters button
    Then the product card count should match the initial catalog count
