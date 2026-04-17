Feature: Workspace Access
    As an admin
    I want to manage workspace access
    So that I can control who can access different workspaces

    Background:
        Given I navigate to the login page
        And I login as "Global Admin"
        And I search and select "Forma Gym" workspace
        And I navigate to "Admin Panel"
        And I move to "Workspace Access" tab

    Scenario: Create a new workspace access tag with specific users and workspaces
        When I click on the Create Access button
        And I enter "AutomatedAccessTag" as the name
        And I enter "This is an Automated Access tag" as the description
        And I search for "jeevan" in the users and select the first result
        And I select "Forma Gym" as the "analyze" workspace
        And I select "ACAC 1" as the "customize" workspace
        And I select "JEEVAN TEST" as the "other" workspace
        And I click on the "Save" button
        Then I should see the notification that "Access tag successfully created."

    Scenario: Edit an existing workspace access tag
        When I click on edit icon for tag "AutomatedAccessTag"
        And I select "Planet Fit Studio" as the "analyze" workspace
        And I click on the "Save" button
        Then I should see the notification that "Access tag successfully updated."

    Scenario: Delete the created workspace access tag
        When I click on delete icon for tag "AutomatedAccessTag"
        And I confirm to delete the tag
        Then I should see the notification that "Access tag successfully deleted."
