import{test,expect} from '@playwright/test'
const valid_data= require('../Util/Testdatacredentials.json')       //importing the credentials from util folder

test.beforeEach('Launching browser in playwright',async({page})=>{                                    // 'test beforeeach' function used for launching the same browser again and again. means same function can be reusable
    await page.goto("https://www.saucedemo.com/")
})
         
for(const data of valid_data){

test(`Login with Invalid credentials ${data.username} ${data.password}`,async({page})=>{                   //'backtick' means it means it will display dynamic data ,we can read dynamic data.  arguments are calling 
    const username =page.locator("//input[@placeholder='Username']")
    await username.fill(data.username)                                               //non parameterized 
    const password=page.locator("//input[@id='password']")
    await password.fill(data.password)
    const login =page.locator("//input[@id='login-button']")
    await login.click()
   // await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    //await expect(page.locator("//div[text()='Swag Labs']")).toHaveText
})
}