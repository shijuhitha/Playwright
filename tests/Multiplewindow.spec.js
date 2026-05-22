import { test,expect } from "@playwright/test"
test('Multiple window Handling in Playwright',async({page,context})=>{         
   await page.goto("https://demo.guru99.com/popup.php")
    const waitpopup = context.waitForEvent('page')                      // waiting time for new window/page 
    const popup=page.locator("//a[text()='Click Here']")
    await popup.click()
    const childpage= await waitpopup 
    await childpage.waitForLoadState()        //  wait for new page to load, ensure the page is fully loading before interacting
    const email= childpage.locator("//input[@name='emailid']")
    await email.fill("shijuhitha@gmail.com")
    const submitbutton = childpage.locator("//input[@value='Submit']")
    await submitbutton.click()

    //Retry mechanism - for re execute the test cases /flaky test cases 



})


