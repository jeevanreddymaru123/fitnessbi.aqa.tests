Feature: Dashboards functionality

  Background:
    Given I navigate to the login page
    And I login with valid credentials
    And I search and select "Forma Gym" workspace

## Analyze mode
  Scenario: Add and remove tag for an analyze dashboard
   When I navigate to the "Dashboards" page
   And I click on the "Attrition Analysis" quick action button
   And I select quick action "Add to tag" option
   And I select the "Cornell" tag
   Then I should see the notification as "Tag successfully added!"
   Then I should wait until assertion complete
   And I unselect the "Cornell" tag
   Then I should see the notification as "Tag successfully deleted!"

    Scenario: Save and delete an analyze dashboard
     When I navigate to the "Dashboards" page
     And I click on the "Attrition Analysis" dashboard
     And I click on the "Actions" dropdown
     Then I should wait until assertion complete
     And I select "Save PowerBi report"
     And I enter the dashboard name as "Attrition Analysis saved"
     Then I should see the notification as "Dashboard saved successfully!"
     And I click back to list
     And I go to the "Saved" tab
     And I search for the dashboard "Attrition Analysis saved"
     Then I should see the dashboard "Attrition Analysis saved"
     When I click on the "Attrition Analysis saved" quick action button
     And I select quick action "Delete" option
     Then I should wait until assertion complete
     And I select action "Confirm" option
     Then I should see the notification as "Saved dashboard successfully removed!"
    
    Scenario: View a saved dashboard in Analyze mode
      When I navigate to the "Dashboards" page
      And I select the "Analyze" tab
      And I go to the "Saved" tab
      And I search for the saved dashboard "Saved Analyze Attrition Analysis"
      And I view the saved dashboard named "Saved Analyze Attrition Analysis"     

    Scenario: View dashboards and their quick dates in Analyze mode
        When I select the "Customize" tab
        And I navigate to the "Dashboards" page
        And I search for the dashboard "Alex test picture"
        And I click on the "Alex test picture" quick action button
        Then I should see the "Add to tag and Delete" filter for the dashboard "Alex test picture"

   Scenario: View a saved dashboard in Customize mode
         When I navigate to the "Dashboards" page
          And I select the "Customize" tab
          And I go to the "Saved" tab
          And I search for the saved dashboard "Saved Analyze Attrition Analysis"
          And I view the saved dashboard named "Saved Analyze Attrition Analysis"
          Then I should see the dashboard title "Saved Analyze Attrition Analysis"

    Scenario: List all available saved dashboards
         When I navigate to the "Dashboards" page
         And I select the "Customize" tab
          And I go to the "Saved" tab
         Then I should see all available saved dashboards

     Scenario: Inspect dashboard page for title elements
          When I navigate to the "Dashboards" page
          And I select the "Customize" tab
          And I go to the "Saved" tab
          And I search for the saved dashboard "Saved Analyze Attrition Analysis"
          And I view the saved dashboard named "Saved Analyze Attrition Analysis"
          Then I should inspect the page for title elements
