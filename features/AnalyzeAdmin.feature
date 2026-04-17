Feature: Analyze Admin functionality

  Background:
    Given I navigate to the login page
    And I login as "Analyze Admin"

  Scenario: Verify visible items in left menu and tab sections
    Then I should see the following left menu items:
      | Home             |
      | Favorites        |
      | Recent           |
      | Exported reports |

    When I click on the "Analyze" tab
    Then I should see the following under the Analyze tab:
      | Dashboards  |
      | Reports     |
      | Ad Hoc Reports |

    When I click on the "Customize" tab
    Then I should see the following under the Customize tab:
      | Quick Facts |
      | Dashboards  |
      | Reports     |

  Scenario: Verify user profile dropdown menu items
    When I click on the user profile menu
    Then I should see the following user options:
      | Profile            |
      | Workspace settings |
      | Logout             |

  Scenario: Verify Home page sections
    Given I navigate to the "Home" page
    Then I should see the "Recent Dashboards" section
    And I should see the "Recent Reports" section
    And I should see the "Favorite Dashboards" section
    And I should see the "Favorite Reports" section
