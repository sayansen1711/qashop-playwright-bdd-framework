@search
Feature: QA Shop Real-Time Product Search
  As a shopper looking for specific items
  I want real-time search to filter products accurately and handle edge or malicious inputs safely

  Background:
    Given I am on the loaded QA Shop products catalog

  @TC_PROD_006 @positive @high
  Scenario: Real-time search filters product grid by partial keyword
    When I search for "Wireless" in the product search box
    Then the displayed product cards should contain "Wireless" case-insensitively

  @TC_PROD_007 @positive @medium
  Scenario: Clearing search input restores full unfiltered product catalog
    Given I record the initial product card count
    When I search for "Wireless" in the product search box
    And I clear the product search box
    Then the product card count should match the initial catalog count

  @TC_PROD_008 @negative @high
  Scenario: Non-matching search keyword renders informative empty state
    When I search for "zzxq9981nonexistent" in the product search box
    Then 0 product cards should be displayed
    And the empty state message should be visible

  @TC_PROD_009 @negative @high
  Scenario Outline: Special characters and script injection payloads do not execute or crash
    When I search for "<payload>" in the product search box
    Then no browser alert dialog should be triggered
    And no unhandled page runtime errors should occur

    Examples:
      | payload                         |
      | <script>alert('XSS')</script>   |
      | ' OR 1=1 --                     |
      | " onmouseover="alert(1)         |
      | !@#$%^&*()_+~`|}{[]:;?><,./-=   |

  @TC_PROD_010 @edge @medium
  Scenario: Search handles leading and trailing whitespace and whitespace-only strings
    Given I record the initial product card count
    When I search for "   Mouse   " in the product search box
    Then at least 1 product card should be visible in the catalog grid
    When I search for "     " in the product search box
    Then the catalog should display either all initial products or an empty state without errors

  @TC_PROD_011 @edge @low
  Scenario: Pasting a 1000-character overflow string does not freeze UI or cause horizontal scroll
    When I enter a 1000-character overflow string into the search box
    Then the empty state message should be visible
    And the page should not have horizontal viewport overflow
