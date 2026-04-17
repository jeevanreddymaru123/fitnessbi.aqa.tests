 Feature: Adhoc Reports functionality

   Background:
     Given I navigate to the login page
     And I login with valid credentials
     And I search and select "Forma Gym" workspace

   Scenario: Create a new Adhoc Report
     When I navigate to the "Ad Hoc Reports" page
     And I click on the "Create Report" button
     And I select the option "Club & Members" in the "Category" dropdown
     And I select the option "Club & Members" in the "Sub-Category" dropdown
     And I go to the data fields "Values" tab
     And I search for "sales" in the search bar
     And I drag "Club Acct Sales" to the values area
     And I go to the data fields "Dimensions" tab
     And I search for "city" in the search bar
     And I drag "city" to the values area
     And I click on the "Save" button
     And I enter the report name as "JeevanTest10122026"
     And I click on the "Save & Exit" button
     Then I should see the notification as 'Report "JeevanTest10122026" successfully created.'

   Scenario: Apply filters to an Adhoc Report
     When I navigate to the "Ad Hoc Reports" page
     And I click on the quick action button for "JeevanTest10122026"
     And I select quick action "Edit" option
     And I click on "Filters" tab of report parameters
     And I go to the data fields "Dimensions" tab
     And I search for "city" in the search bar
     And I drag "city" to the filters area
     And I enter "San Jose" in the filter value input
     And I click on the "Save" button
     And I click on the "Save & Exit" button
    Then I should see the notification as 'Report "JeevanTest10122026" successfully updated.'

   Scenario: Share an Adhoc Report
     When I navigate to the "Ad Hoc Reports" page
     And I click on the quick action button for "JeevanTest10122026"
     And I select quick action "View" option
     And I click on the "Report" actions dropdown
     And I select report actions "Share report" option
     And I search for "jeevanred" in the share search bar
     And I select the first user in the search results
     And I click on the "Save" button
     Then I should see the notification as "List of invited users successfully updated!"

   Scenario: Schedule, edit and delete an Adhoc Report email
     When I navigate to the "Ad Hoc Reports" page
     And I click on the quick action button for "JeevanTest10122026"
     And I select quick action "View" option
     And I click on the "Report" actions dropdown
     And I select report actions "Report schedules" option
     And I click on the Add Schedule button
     And I fill today's date in the start date input field
     And I fill "TestToday" in the Email Subject input field
     And I search for "JeevanTest" in the subscribers field
     And I wait for the subscribers list to load
     And I click on the "Save" button
     Then I should see the notification as "Schedule successfully created."
     And I click on the edit icon of the schedule
     And I change the date to tomorrow's date
     And I click on the "Save" button
     Then I should see the notification as "Schedule successfully updated."
     And I click on the delete icon of the schedule
     And I confirm to delete the schedule
     Then I should see the notification as "Schedule successfully deleted."

   Scenario: Copy an Adhoc Report to another workspace
     When I navigate to the "Ad Hoc Reports" page
     And I click on the quick action button for "JeevanTest10122026"
     And I select quick action "View" option
     And I click on the "Administrative" actions dropdown
     And I select report actions "Copy to" option
     And I wait for the destination workspace to load
     And I select the Destination workspace "4life fitness"
     And I click on the "Confirm" button
     Then I should see the notification as 'Report "JeevanTest10122026" successfully copied to destination workspace "4life fitness".'

   Scenario: Delete an Adhoc Report 
     When I navigate to the "Ad Hoc Reports" page
     And I click on the quick action button for "JeevanTest10122026"
     And I select quick action "Delete" option
     And I click on the "Confirm" button
     Then I should see the notification as 'Report "JeevanTest10122026" successfully deleted.'
     When I navigate to the "Home" page
     And I search and select "4life fitness" workspace
     When I navigate to the "Ad Hoc Reports" page
     And I click on the quick action button for "JeevanTest10122026"
     And I select quick action "Delete" option
     And I click on the "Confirm" button
     Then I should see the notification as 'Report "JeevanTest10122026" successfully deleted.'
