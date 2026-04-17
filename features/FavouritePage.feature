Feature: Favourite page functionality
    Background:
        Given I navigate to the login page
        And I login with valid credentials
        And I search and select "Forma Gym" workspace

    Scenario: Add, verify, and remove favorites for Reports
        When I add the following entities to favorites:
            | entityType     | entityName         |
            | Reports        | All Members        |
            | Reports        | Billing Statement  |
        Then I should see the notification that "Favorite successfully added!"
        And I navigate to the "Favorites" page
        Then I should see the following favorites:
            | entityType     | entityName         |
            | Reports        | All Members        |
            | Reports        | Billing Statement  |
         When I remove the following entities from favorites:
             | entityType     | entityName         |
             | Reports        | All Members        |
             | Reports        | Billing Statement  |
         Then I should see the notification that "Favorite successfully removed!"

    Scenario: Add, verify, and remove favorites for Dashboards
        When I add the following entities to favorites:
            | entityType     | entityName         |
            | Dashboards     | Attrition Analysis |
            | Dashboards     | Check-In Alerts    |
        Then I should see the notification that "Favorite successfully added!"
        And I navigate to the "Favorites" page
        Then I should see the following favorites:
            | entityType     | entityName         |
            | Dashboards     | Attrition Analysis |
            | Dashboards     | Check-In Alerts    |
        When I remove the following entities from favorites:
            | entityType     | entityName         |
            | Dashboards     | Attrition Analysis |
            | Dashboards     | Check-In Alerts    |
        Then I should see the notification that "Favorite successfully removed!"

    Scenario: Add, verify, and remove favorites for Adhoc Reports
        When I add the following entities to favorites:
            | entityType     | entityName  |
            | Ad Hoc Reports | SAMPLEGYM |
            | Ad Hoc Reports | JeevanTest10122024 |
        Then I should see the notification that "Favorite successfully added!"
        And I navigate to the "Favorites" page
      #  And I should see the "Adhoc Reports" tab is active
        Then I should see the following favorites:
            | entityType     | entityName  |
            | Ad Hoc Reports | SAMPLEGYM |
            | Ad Hoc Reports | JeevanTest10122024 |
        When I remove the following entities from favorites:
            | entityType     | entityName |
            | Ad Hoc Reports | SAMPLEGYM |
            | Ad Hoc Reports | JeevanTest10122024 |
        Then I should see the notification that "Favorite successfully removed!"

