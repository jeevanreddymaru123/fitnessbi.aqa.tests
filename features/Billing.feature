Feature: Billing management

    Background:
        Given I navigate to the login page
        And I login as "Global Admin"
        And I search and select "Forma Gym" workspace
        And I move to "Billing" tab

    Scenario: Edit billing plan
        When I click on change plan
        And I set the clubs slider to "5"
        And I fill in the monthly fee field with "400"
        And I click on the "Submit" button
        Then I should see the notification that "Plan information successfully changed!"
        When I click on change plan
        And I set the clubs slider to "4"
        And I fill in the monthly fee field with "500"
        And I click on the "Submit" button
        Then I should see the notification that "Plan information successfully changed!"

    Scenario: Edit billing date
        And I click on the "Start Date" field
        And I set the "Start Date" to today's date
        Then I should see the notification that "Billing start date successfully changed!"
        When I click on the "End Date" field
        And I set the "End Date" to next year's today's date
        Then I should see the notification that "Billing end date successfully changed!"