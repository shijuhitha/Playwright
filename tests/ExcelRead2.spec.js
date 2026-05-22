import{test,expect} from '@playwright/test'
import { getdata } from '../Util/ExcelRead2.js'

test.only("Login with Invalid credentials",async({page})=>{
    await page.goto("https://www.saucedemo.com/")     //----newly added

    const username=getdata('Loginpage',2,1)        //exact positon of the data 2 is row and 1 ia column and login page is the sheet name
    const password=getdata('Loginpage',2,2)

    const username1 =page.locator("//input[@placeholder='Username']")
    await username1.fill(username)
    const password1=page.locator("//input[@id='password']")
    await password1.fill(password)
    const login =page.locator("//input[@id='login-button']")
    await login.click()
   // await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    //await expect(page.locator("//div[text()='Swag Labs']")).toHaveText
})
