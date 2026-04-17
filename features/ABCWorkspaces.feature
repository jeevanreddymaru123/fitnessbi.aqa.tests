Feature: ABC Workspaces
    As an admin
    I want to manage ABC Workspaces
    So that I can control workspace access and configurations

    Background:
        Given I navigate to the login page
        And I login as "Global Admin"
        And I navigate to "Admin Panel"
        And I move to "ABC Workspaces" tab

    Scenario: Disable InsightsAnalyze and verify Ad Hoc Reports is hidden
        When I click on quick action button for "PRO FIT"
        And I click on "Details" option
        And I navigate to "Admin Panel"
        And I move to "ABC Workspaces" tab
        When I uncollapse the dropdown for "PRO FIT"
        And I switch off "InsightsAnalyze"
        And I click on save
        And I reload the page
        Then the "Ad Hoc Reports" menu item should be "not visible"
        When I uncollapse the dropdown for "PRO FIT"
        And I switch on "InsightsAnalyze"
        And I click on save
        And I reload the page
        Then the "Ad Hoc Reports" menu item should be "visible"

    Scenario: Disable InsightsCustomize and verify Customize tab is hidden
        When I click on quick action button for "PRO FIT"
        And I click on "Details" option
        And I navigate to "Admin Panel"
        And I move to "ABC Workspaces" tab
        When I uncollapse the dropdown for "PRO FIT"
        And I switch off "InsightsCustomize"
        And I click on save
        And I reload the page
        Then the "Customize" tab should be "not visible"
        When I uncollapse the dropdown for "PRO FIT"
        And I switch on "InsightsCustomize"
        And I click on save
        And I reload the page
        Then the "Customize" tab should be "visible"
