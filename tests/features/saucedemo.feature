Feature: test login functionality
Scenario Outline: check login in successfull with
Given chrome browser is open
And user is on login Page
When user enters <username> and <password>
And user clicks on login
Then user is navigated to home page

Examples:
         |username|password|
         |standard_user|secret_sauce|
         