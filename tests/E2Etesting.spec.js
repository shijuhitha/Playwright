import {test, expect} from '@playwright/test'
test('End to end testing in playwright',async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    const username =page.locator("//input[@id='user-name']")
    await username.fill("standard_user")
    const password=page.locator("//input[@id='password']")
    await password.fill("secret_sauce")
    const login_button=page.locator("//input[@id='login-button']")
    await login_button.click()

    const add_to_cart=page.locator("//button[@id='add-to-cart-sauce-labs-backpack']")
    await add_to_cart.click()
    const check_cart=page.locator("//div[@id='shopping_cart_container']")
    await check_cart.click()
    const check_out=page.locator("//button[@class='btn btn_action btn_medium checkout_button ']")
    await check_out.click()

    const checkout_firstname=page.locator("//input[@id='first-name']")
    await checkout_firstname.fill("Anu")
    const checkout_lastname= page.locator("//input[@id='last-name']")
    await checkout_lastname.fill("P.S")
    const checkout_postal=page.locator("//input[@id='postal-code']")
    await checkout_postal.fill("680645")
    const button_continue=page.locator("//input[@id='continue']")
    await button_continue.click()
    const button_finish=page.locator("//button[@id='finish']")
    await button_finish.click()
   // const button_backtohome=page.locator()

   // await expect (page).toHaveTitle("Thank you for your order!") 

    await expect(page.locator("//h2[@data-test='complete-header']")).toHaveText("Thank you for your order!")
    





})







//create file
// user name and password ,click onlogin button , add to cart ,click , check out , first naem last name , pin contiue ,finish