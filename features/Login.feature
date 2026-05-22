Feature:Login functionality 
Scenario: valid Login
Given user is on login page
When user entered valid username and password           
Then user should see inventory page

@validation              
Scenario: Invalid Login
Given user is on login page
When user entered Invalid username and password 
Then user should see error message
