import{test,expect} from '@playwright/test'
test('Mouse actions in playwright',async({page})=>{
    await page.goto("https://selenium.qabible.in/")
    const otherkey =await page.locator('#others')
    await otherkey.hover()                     //mouse hover
   // await otherkey.click()                   //normal click
  // await otherkey.dblclick()                //double click 
   await otherkey.click({button:'right'})     //right click 


})