Feature: Employee Management

@Login
Scenario: Add a new employee
    Given I am on the Admin page
    When I add a new employee with valid details
    Then the new employee should appear in the employee list