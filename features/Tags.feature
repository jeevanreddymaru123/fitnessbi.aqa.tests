Feature: Tags management functionality

    Background:
        Given I navigate to the login page
        And I login with valid credentials
        And I click the profile action button
        And I select the workspace settings option from the menu
        And I move to "Tags" tab

    Scenario: Create a new tag (Standard Dashboards/Reports + Custom Adhoc)
        When I click on the Create Tag button
        And I enter the tag name "Standard automated test tag"
        And I enter the tag description "Standard + Custom Adhoc"
        And I select the tag user "JeevanAnalyzeAdmin" using search "jeevan"
        And I select the tag dashboard "Attrition Analysis"
        And I select the tag report "All Members"
        And I select the tag quickfact "FitnessBIApp_TestUsers-"
        And I select the tag adhoc report "JeevanTest10122024" using search "jeevan"
        And I click on the "Save" button
        Then I should see the notification that "Tag successfully created!"

    Scenario: Edit tag to use Custom Dashboards/Reports + Custom Adhoc
        When I click on edit icon for tag "Standard automated test tag"
        And I update the tag name to "Custom automated test tag"
        And I enter the tag description "Custom + Custom Adhoc"
        And I remove the existing tag user
        And I select the tag user "JeevanAnalyzeAdmin" using search "jeevan"
        And I remove the existing tag dashboard
        And I select the tag dashboard "CloudTest Report"
        And I remove the existing tag report
        And I select the tag report "Member Changes"
        And I click on the "Save" button
        Then I should see the notification that "Tag successfully updated!"

    Scenario: Create a new tag (Corporate Dashboards/Reports + Predefined Adhoc)
        When I click on the Create Tag button
        And I enter the tag name "Corporate automated test tag"
        And I enter the tag description "Corporate + Predefined Adhoc"
        And I select the tag user "JeevanAnalyzeAdmin" using search "jeevan"
        And I select the tag dashboard "Attrition Analysis"
        And I select the tag report "All Members"
        And I select the tag quickfact "FitnessBIApp_TestUsers-"
        And I select the tag adhoc report "DEMO_Report_SH_demo_23" using search "DEMO"
        And I click on the "Save" button
        Then I should see the notification that "Tag successfully created!"

    Scenario: Delete the created tags
        When I click on delete icon for tag "Corporate automated test tag"
        And I confirm to delete the tag
        Then I should see the notification that "Tag successfully deleted!"
        When I click on delete icon for tag "Custom automated test tag"
        And I confirm to delete the tag
        Then I should see the notification that "Tag successfully deleted!"
