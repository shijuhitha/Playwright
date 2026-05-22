Feature:Login functionality 
Scenario: valid Login
Given user is on login page
When user entered valid username "standard_user" and password "secret_sauce"        
Then user should see inventory page


Scenario: Invalid Login
Given user is on login page
When user entered Invalid username "standard_u" and password "secret_sauc"
Then user should see error message


