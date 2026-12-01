@cart
Feature: QA Shop Cart Operations from Catalog & Product Detail Page
  As a shopper adding items to my cart
  I want cart badge counts and quantity steppers to update accurately and enforce minimum limits

  Background:
    Given I start with a clean browser storage state on the QA Shop products catalog

  @TC_PROD_021 @positive @high
  Scenario: Clicking Add to cart on an in-stock product card increments header cart badge
    When I click Add to cart on the first in-stock product card
    Then the header cart badge count should be 1
    When I reload the current page
    Then the header cart badge count should remain 1

  @TC_PROD_022 @positive @high
  Scenario: Quantity stepper on Product Detail Page increments and decrements before adding to cart
    When I click on the first in-stock product card
    And I set the Product Detail Page quantity to 3 using stepper buttons
    Then the Product Detail Page quantity should be 3
    When I set the Product Detail Page quantity to 2 using stepper buttons
    And I click Add to cart on the Product Detail Page
    Then the header cart badge count should be 2

  @TC_PROD_023 @negative @medium
  Scenario: Quantity stepper cannot decrement below minimum value of 1
    When I click on the first in-stock product card
    Then the Product Detail Page quantity should be 1
    And the Product Detail Page decrement button should be disabled

  @TC_PROD_024 @edge @medium
  Scenario: Rapid consecutive clicks on Add to cart increment cart count accurately
    When I rapidly click Add to cart 5 times on the first in-stock product card
    Then the header cart badge count should be 5
