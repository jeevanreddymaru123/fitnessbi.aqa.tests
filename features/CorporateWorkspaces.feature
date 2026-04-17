Feature: Corporate Workspaces
    As an admin
    I want to manage Corporate Workspaces
    So that I can control workspace access and configurations

    Background:
        Given I navigate to the login page
        And I login as "Global Admin"
        And I navigate to "Admin Panel"
        And I move to "Corporate Workspaces" tab

    Scenario: Disable InsightsAnalyze and verify Ad Hoc Reports is hidden
        When I click on the quick action button for "AQA Test Franchisor"
        And I click on "Details" option
        And I navigate to "Admin Panel"
        And I move to "Corporate Workspaces" tab
        When I uncollapse the dropdown for "AQA Test Franchisor"
        And I switch off "InsightsAnalyze"
        And I click on save
        And I reload the page
        Then the "Ad Hoc Reports" menu item should be "not visible"
        When I uncollapse the dropdown for "AQA Test Franchisor"
        And I switch on "InsightsAnalyze"
        And I click on save
        And I reload the page
        Then the "Ad Hoc Reports" menu item should be "visible"

    Scenario: Disable InsightsCustomize and verify Customize tab is hidden
        When I click on the quick action button for "AQA Test Franchisor"
        And I click on "Details" option
        And I navigate to "Admin Panel"
        And I move to "Corporate Workspaces" tab
        When I uncollapse the dropdown for "AQA Test Franchisor"
        And I switch off "InsightsCustomize"
        And I click on save
        And I reload the page
        Then the "Customize" tab should be "not visible"
        When I uncollapse the dropdown for "AQA Test Franchisor"
        And I switch on "InsightsCustomize"
        And I click on save
        And I reload the page
        Then the "Customize" tab should be "visible"