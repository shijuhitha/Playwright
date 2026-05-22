import{test,expect} from '@playwright/test'
test.beforeEach('Launching browser in playwright',async({page})=>{       // 'test beforeeach' function used for launching the same browser again and again. means same function can be reusable
    await page.goto("https://www.saucedemo.com/")
})

test("@smoke Login with Valid credentials",async({page})=>{
    const username =page.locator("//input[@placeholder='Username']")
    await username.fill("standard_user")
    const password=page.locator("//input[@id='password']")
    await password.fill("secret_sauce")
    const login =page.locator("//input[@id='login-button']")
    await login.click()
   // await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    //await expect(page.locator("//div[text()='Swag Labs']")).toHaveText
})

test("@smoke Login with Valid username and invalid Password ",async({page})=>{
    const username =page.locator("//input[@placeholder='Username']")
    await username.fill("standard_user")
    const password=page.locator("//input[@id='password']")
    await password.fill("code")
    const login =page.locator("//input[@id='login-button']")
    await login.click()
  //  await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    //await expect(page.locator("//div[text()='Swag Labs']")).toHaveText
})

test("Login with invalid  username and valid password ",async({page})=>{
    const username =page.locator("//input[@placeholder='Username']")
    await username.fill("user")
    const password=page.locator("//input[@id='password']")
    await password.fill("secret_sauce")
    const login =page.locator("//input[@id='login-button']")
    await login.click()
  //  await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    //await expect(page.locator("//div[text()='Swag Labs']")).toHaveText
})
test("Login with Invaldi credentials",async({page})=>{
    const username =page.locator("//input[@placeholder='Username']")
    await username.fill("user")
    const password=page.locator("//input[@id='password']")
    await password.fill("code")
    const login =page.locator("//input[@id='login-button']")
    await login.click()
   // await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    //await expect(page.locator("//div[text()='Swag Labs']")).toHaveText
})