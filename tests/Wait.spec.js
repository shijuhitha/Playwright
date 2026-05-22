import{test,expect} from '@playwright/test' 
test('Waitin playwright Test',async({page})=>{ 
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    await page.waitForLoadState("networkidle")   //network idle is an atribute
    const showmessage=page.locator("//button[@id='button-one']")    //Xpath 
    await showmessage.click()
    
    
}) 
   