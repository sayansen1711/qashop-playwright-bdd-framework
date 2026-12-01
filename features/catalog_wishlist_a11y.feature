@wishlist @a11y
Feature: QA Shop Wishlist & Accessibility Integrity
  As a shopper using wishlist features or assistive technologies
  I want wishlist state to persist across reloads and controls to expose accessible names and keyboard focus

  @TC_PROD_025 @TC_PROD_026 @wishlist @positive @medium
  Scenario: Toggle product wishlist state on and off with persistence across reload
    Given I start with a clean browser storage state on the QA Shop products catalog
    When I click the wishlist button on the first product card
    Then the first product card wishlist button should be active
    When I reload the current page
    Then the first product card wishlist button should remain active
    When I click the wishlist button on the first product card
    Then the first product card wishlist button should be inactive

  @TC_PROD_027 @a11y @positive @high
  Scenario: Per-card Add to cart buttons expose unique accessible names
    Given I am on the loaded QA Shop products catalog
    Then every product card Add to cart button should have a unique accessible name

  @TC_PROD_028 @a11y @edge @medium
  Scenario: Keyboard-only Tab navigation moves focus logically from search to interactive elements
    Given I am on the loaded QA Shop products catalog
    When I focus the search input and press Tab
    Then keyboard focus should advance to the next interactive control
