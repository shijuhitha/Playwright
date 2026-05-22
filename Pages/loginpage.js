export class LoginPage
{
constructor(page)               //page by page 
{
    this.page=page
    this.username=page.locator("//input[@id='user-name']") //locating all 
    this.password=page.locator("//input[@id='password']")
    this.loginbutton=page.locator("//input[@id='login-button']")
}
    async goto(){                   //for url
        await this.page.goto("https://www.saucedemo.com/")
    }
    async login(username,password)                                            //passing parameters and feaching username and password
    {
        await this.username.fill(username)
        await this.password.fill(password)
    }
   
    
    async clickforlogin()
    {
        await this.loginbutton.click()
    }

}