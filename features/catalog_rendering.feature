@rendering
Feature: QA Shop Product Catalog Rendering & UI States
  As a shopper visiting QA Shop
  I want the product catalog to render accurately across normal, out-of-stock, and error states
  So that I can browse products reliably

  @TC_PROD_001 @positive @high
  Scenario: Initial catalog loads and transitions cleanly from skeleton to product cards
    Given I navigate to the QA Shop products catalog
    Then the loading skeletons should disappear
    And at least 1 product card should be visible in the catalog grid

  @TC_PROD_002 @positive @high
  Scenario: Navigate from a product card to its Product Detail Page
    Given I am on the loaded QA Shop products catalog
    When I click on the first in-stock product card
    Then I should be navigated to the Product Detail Page matching the selected product
    And the Product Detail Page Add to cart button should be enabled

  @TC_PROD_003 @negative @high
  Scenario: Out-of-stock product displays badge and disables Add to cart button
    Given I am on the loaded QA Shop products catalog
    When I inspect an out-of-stock product card if available
    Then its Add to cart button should be disabled and clicking it should not change the cart count

  @TC_PROD_004 @negative @medium
  Scenario: Graceful error UI renders when product feed API returns HTTP 500
    Given the products API endpoint is mocked to return HTTP 500
    When I navigate to the QA Shop products catalog
    Then the loading skeletons should disappear
    And a user-friendly error state message should be displayed

  @TC_PROD_005 @edge @medium
  Scenario: Single-item product catalog feed renders properly without grid distortion
    Given the products API endpoint is mocked to return a single product item
    When I navigate to the QA Shop products catalog
    Then exactly 1 product card should be displayed without stretching full viewport width
