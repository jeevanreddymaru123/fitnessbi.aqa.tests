Feature: Global ABC Reports Bookmarks
    As an admin
    I want to manage Global ABC Reports Bookmarks
    So that I can control which ABC reports are available globally

    Background:
        Given I navigate to the login page
        And I login as "Global Admin"
        And I search and select "Forma Gym" workspace
        And I navigate to "Admin Panel"
        And I move to "Global ABC Reports Bookmarks" tab

    Scenario: Remove and add ABC report bookmark to verify favorites functionality
        When I remove "Club Account Sales and Collections (FDM)" from bookmarks
        Then I should see the notification that "Global report bookmark successfully removed!"
        When I navigate to "Favorites"
        And I go to "Reports" tab
        Then I should verify that "Club Account Sales and Collections (FDM)" is not in favorites
        When I navigate to "Admin Panel"
        And I move to "Global ABC Reports Bookmarks" tab
        And I add "Club Account Sales and Collections (FDM)" to bookmarks
        Then I should see the notification that "Global reports bookmark successfully added!"
        When I navigate to "Favorites"
        And I go to "Reports" tab
        Then I should verify that "Club Account Sales and Collections (FDM)" is present in favorites

    Scenario: Remove and add ABC dashboard bookmark to verify favorites functionality
        When I go to "Dashboards" tab
        And I remove "Attrition Analysis" from bookmarks
        Then I should see the notification that "Global report bookmark successfully removed!"
        When I navigate to "Favorites"
        And I go to "Dashboards" tab
        Then I should verify that "Attrition Analysis" is not in favorites
        When I navigate to "Admin Panel"
        And I move to "Global ABC Reports Bookmarks" tab
        And I go to "Dashboards" tab
        And I add "Attrition Analysis" to bookmarks
        Then I should see the notification that "Global report bookmark successfully added!"
        When I navigate to "Favorites"
        And I go to "Dashboards" tab
        Then I should verify that "Attrition Analysis" is present in favorites

    Scenario: Verify maximum limit of 5 global bookmarks (reports + dashboards)
        # By default, there are already 5 bookmarks, try to add one more
        When I go to "Reports" tab
        And I add "All Members" to bookmarks
        Then I should see the notification that "Cannot add more than 5 global bookmarks."
