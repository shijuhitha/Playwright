import {Page,Locator} from '@playwright/test'      //Page -class name ..this is an interface for interface with browsers
export class LoginPage
{
    page:Page
    username:Locator      //username,password,loginbbutton are locators . please refer steps 11,12,13 lines
    password:Locator
    loginbutton: Locator
constructor(page:Page)               //page by page 
{
    this.page=page
    this.username=page.locator("//input[@id='user-name']") //locating all 
    this.password=page.locator("//input[@id='password']")
    this.loginbutton=page.locator("//input[@id='login-button']")
}
    async goto(){                   //for url
        await this.page.goto("https://www.saucedemo.com/")
    }
    async login(username:string,password:string)   //username and password are strings                                          //passing parameters and feaching username and password
    {
        await this.username.fill(username)
        await this.password.fill(password)
    }
   
    
    async clickforlogin()
    {
        await this.loginbutton.click()
    }

}