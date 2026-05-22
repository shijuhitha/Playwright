import{test,expect} from '@playwright/test'
test('Dropdwonworksheet Playwright Test',async({page})=>{
    await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
   const dropdown1= page.locator("//select[@id='dropdowm-menu-1']")
   // await dropdown1.selectOption({value:'c#'}) --- this is first method using value 
   await dropdown1.selectOption({label:'SQL'})     //this is second option using label

   
    

})
