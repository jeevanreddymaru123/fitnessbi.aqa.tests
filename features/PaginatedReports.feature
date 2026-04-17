Feature: Paginated Reports functionality

 Background:
    Given I navigate to the login page
    And I login with valid credentials

 Scenario: Open Paginated Report for a specific location
   When I navigate to the "Reports" page
   And I search for "Initial Invoices Projection" in search bar
   And I select the report "Initial Invoices ProjectionYes"
   And I open the location dropdown in the report iframe
   And I select the location from  dropdown in the report iframe
   And I submit the report parameters

   Scenario: Create a Paginated Report schedule with detailed steps
   When I navigate to the "Reports" page
   And I search for "Initial Invoices Projection" in search bar
   And I select the report "Initial Invoices ProjectionYes"
   And I click on the "Actions" button for paginated report
   And I select paginated report actions "Report schedules" option
   And I click on the Add Schedule button for paginated report
   And I select the option "Current Month" in the "Scheduling Cycle" dropdown for paginated report
   And I select the location "05538 - FORMA GYM" for paginated report
   And I click the location dropdown header to close it
   And I open the date picker and select date "23"
   And I fill "Test Report" in the textbox with name "Type text here"
   When I scroll down the navigation bar
   And I search for "Maru Jeevan" in the Subscribers field
   And I click on the "Save" button for paginated report
   Then I should see the notification as "Schedule"
   
    Scenario: Edit a Paginated Report schedule
     When I navigate to the "Reports" page
      And I search for "Initial Invoices Projection" in search bar
      And I select the report "Initial Invoices ProjectionYes"
      And I click on the "Actions" button for paginated report
      And I select paginated report actions "Report schedules" option
      And I click on the edit icon of the paginated report schedule
      And I change the date to tomorrow's date for paginated report
      And I click on the "Save" button for paginated report
      Then I should see the notification as "Schedule"

   Scenario: Delete a Paginated Report schedule
   Note: Delete functionality does not appear to be implemented in this version of the application
   When I navigate to the "Reports" page
   And I search for "Initial Invoices Projection" in search bar
   And I select the report "Initial Invoices ProjectionYes"
   And I click on the "Actions" button for paginated report
   And I select paginated report actions "Report schedules" option
   And I click on the delete icon of the paginated report schedule
   And I confirm to delete the paginated report schedule
   Then I should see the notification as "Schedule successfully deleted."

   Scenario: View tags for a Paginated Report
   When I navigate to the "Reports" page
   And I search for "Initial Invoices Projection" in search bar
   And I select quick action view option for paginated report
   And I should see the tags for the paginated report

 

 

 
   