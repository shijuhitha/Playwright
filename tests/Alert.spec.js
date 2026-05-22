import { test,expect } from "@playwright/test"
test('Alert Handling in Playwright',async({page,context})=>{         
   await page.goto("https://selenium.qabible.in/javascript-alert.php")
  // await page.waitForLoadState("networkidle")
   page.on('dialog',async dialog =>{              //To listens for the alert popup using dialog event                     
    expect(dialog.message()).toBe('I am a Javascript alert box!')
    await dialog.accept()                                               // Accept means ok
   })
   const clickbutton = await page.locator("//button[@onclick='jsAlert()']")
   await clickbutton.click()

   
})

test.only('Prompt alet',async({page}) =>{
   await page.goto("https://selenium.qabible.in/javascript-alert.php")
   page.on('dialog',async dialog =>{            //dialog is an event
      // console.log(dialog.message()) 
       await dialog.accept('Hello')
      // await dialog.dismiss()                 //  to cancel the popup

 })
  const promptalert= await page.locator("//button[text()='Click for Prompt Box']").click()
  
 
})