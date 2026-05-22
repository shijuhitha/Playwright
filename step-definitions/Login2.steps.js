import { Given,When,Then } from "@cucumber/cucumber";        //given,when,then  are keywords from feature bdd file
import { chromium } from "playwright";                //chromium--engine name of web site . we are importing the cromium so the features are also aailable in this file .page fixture is not valid here
import assert from 'assert'         
let browser;                 //globaly declared browser and page
let page;
Given('user is on login page',async function(){
    browser=await chromium.launch({headless:false})                 //for launching the crome browser. launch should be visibly available
    const context=await browser.newContext()
    page=await context.newPage()
    await page.goto('https://www.saucedemo.com/',{timeout:50000}) ///wait

})
//here we have to execute multiple test cases hence we need to launch browser first. in Cucumber we don't have multiple workers. we need to declare each details like browser names


When('user entered valid username {string} and password {string}',async function(username,password){
    await page.fill("//input[@id='user-name']",username)
    await page.fill("//input[@id='password']",password)
    await page.click("//input[@id='login-button']")
   // await page.click('#login-button')

})
When('user entered Invalid username {string} and password {string}',async function(username,password){
    await page.fill("//input[@id='user-name']",username)
    await page.fill("//input[@id='password']",password)
    await page.click("//input[@id='login-button']")
   // await page.click('#login-button')

})

Then('user should see inventory page',async function(){
   // await page.waitForSelector('.inventory_list')               //class -inventory_list`.
    const title=await page.title()                            //assertion
    assert.ok(title.includes('Swag Labs'))                       //function for checking assertio is true or false
    await browser.close()                      //browser close command

    //OR
    //const URL=await page.url()
    //assert.ok(URL.includes('https://www.saucedemo.com/inventory.html')
   // await browser.close()

})


Then('user should see error message',async function(){
    const error=await page.locator('[data-test="error"]').textContent()             //attribute type and attribute value   added                        
    assert.ok(error.includes('Epic sadface: Username and password do not match any user in this service'))                     
    await browser.close()   
})


//in this program login parameters are passing to the Login2.steps. without hard coding the details 
//cucumber is too case sensitive hence space, spelling mistakes , wrong file names everythings will be affects the results.