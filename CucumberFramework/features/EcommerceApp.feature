
Feature: Client App to Add Item to cart

  Scenario: Place the Order
    Given Login to the Client App with "Username" and "Password"
    When Add "ZARA COAT 3" to the item List
    Then Verify the item "ZARA COAT 3" added to the cart
    When Enter the valid details and checkout
    Then validate the Order present in orderhistory page
