import{test,expect} from '@playwright/test'
test.beforeEach('Launching browser in playwright',async({page})=>{       // 'test beforeeach' function used for launching the same browser again and again. means same function can be reusable... hooks
    await page.goto("https://www.saucedemo.com/")
})
const valid_data= require('../Util/Testdatacredentials.json')                    
//for same folder './filename'  and if different folder ../foldername/filename
test.only("Login with valid cridentials",async({page})=>{
    const username=valid_data.username
    const password=valid_data.password
    const credentials=page.locator("//input[@placeholder='Username']")
    await credentials.fill(username)
    const credentials2 =page.locator("//input[@id='password']")
    await credentials2.fill(password)
    const loginbutton=page.locator("//input[@id='login-button']")
    await loginbutton.click()

   // await expect(page.locator("//div[text()='Swag Labs']")).toHaveText('Swag Labs')       //tohave text means what we are expecting   
   await expect(page).toHaveTitle('Swag Labs')       //assertion using title

})

test("Login with Invaldi credentials",async({page})=>{
    const username1 =page.locator("//input[@placeholder='Username']")
    await username.fill("user")
    const password1=page.locator("//input[@id='password']")
    await password.fill("pass")
    const login =page.locator("//input[@id='login-button']")
    await login.click()
    await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    //await expect(page.locator("//div[text()='Swag Labs']")).toHaveText
})

