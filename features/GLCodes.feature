Feature: GL Codes management

    Background:
        Given I navigate to the login page
        And I login with valid credentials
        And I click the profile action button
        And I select the workspace settings option from the menu
        And I move to "GL Codes" tab

    Scenario: Search and edit a GL code
        When I search GL Codes with "000"
        And I click on edit icon for the first GL code row
        And I update the GL Code with "0001"
        And I save GL code changes
        Then I should see the notification that "Gl codes successfully updated!"
        When I search GL Codes with "0001"
        And I click on edit icon for the first GL code row
        And I update the GL Code with "000"
        And I save GL code changes
        Then I should see the notification that "Gl codes successfully updated!"


    Scenario: Search and clear changes on a GL code
        When I search GL Codes with "000"
        And I click on edit icon for the first GL code row
        And I update the GL Code with "0001"
        And I clear GL code changes
        Then I confirm to clear GL code changes


