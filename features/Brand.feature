Feature: Brand management navigation

    Background:
        Given I navigate to the login page
        And I login with valid credentials
        And I click the profile action button
        And I select the workspace settings option from the menu
        And I move to "Brand" tab

    Scenario: Create a brand label for Forma Gym and assign to user
        When I click on the Create Label button
        And I enter the brand label name "test label 1"
        And I select the brand club "- FORMA GYM"
        And I select the brand user option "JeevanAnalyzeAdmin" using search "jeevan"
        And I click on the "Save" button
        Then I should see the notification that "Label successfully added!"

    Scenario: Edit an existing brand label and assign additional club and user
        When I search brand labels with "test label 1"
        And I open edit for brand label
        And I select the brand club "- AFORMA"
        And I select the brand user option "jeevanred" using search "jeevan"
        And I click on the "Save" button
        Then I should see the notification that "Label successfully updated!"

    Scenario: Delete an existing brand label
        When I search brand labels with "test label 1"
        And I click on the delete icon for the brand label
        And I confirm to delete the brand label
        Then I should see the notification that "Label successfully deleted!"

