@sort_pagination
Feature: QA Shop Sorting & Pagination Controls
  As a shopper browsing multi-page product catalogs
  I want sorting and pagination controls to order items accurately and respect page boundaries

  Background:
    Given I am on the loaded QA Shop products catalog

  @TC_PROD_017 @positive @medium
  Scenario: Sort products by Price Low to High and High to Low
    When I sort products by "Price: Low to High"
    Then displayed product prices should be ordered in ascending order
    When I sort products by "Price: High to Low"
    Then displayed product prices should be ordered in descending order

  @TC_PROD_018 @positive @medium
  Scenario: Navigate forward and backward across paginated catalog pages
    When I navigate to the next page if pagination is available
    Then the displayed products should update and returning to the previous page restores Page 1

  @TC_PROD_019 @edge @medium
  Scenario: Pagination boundary buttons are disabled on first and last pages
    Then the Previous page button should be disabled on Page 1 if pagination is available
    And navigating to the final page should disable the Next page button

  @TC_PROD_020 @edge @medium
  Scenario: Applying a filter while on Page 2 resets pagination back to Page 1
    When I navigate to Page 2 and search for "Wireless" if pagination is available
    Then pagination should reset to Page 1 with matching results
