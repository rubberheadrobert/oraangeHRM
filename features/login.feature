Feature: Login functionality


Scenario: Login with valid credentials
    Given I open login page
    When I enter username and password
    And I login
    Then I see Dashboard

Scenario Outline: Login with invalid credentials
    Given I open login page
    When I enter username "<username>" and password "<password>"
    And I login
    Then I see Invalid Credentials error
    
    Examples: 
        | username  | password  |
        | Admin1    | admin123  |
        | Admin1    | admin12   |
        | admin     | admin     |


Scenario: Login and logout successfully
    Given I open login page
    When I enter username and password
    And I login
    Then I see Dashboard
    When I logout
    Then I see login page

@test
Scenario Outline: Restricted page access
    Given I open "<page>" page
    Then I see login page

    Examples: 
        | page              |
        | /dashboard/index  |
        | /pim/viewPersonalDetails/empNumber/7        |
        | /maintenance/purgeEmployee       |
        | /admin/viewSystemUsers  |

