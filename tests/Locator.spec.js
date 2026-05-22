import{test,expect} from '@playwright/test' 
test('Locator Palywright Test',async({page})=>{        
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    const message =page.locator('#single-input-field')    // to locate id.. here the page ,locator is saved in this message variable
   // page.locator('.form-control')     // to locate using class attribute.  for class we use '.'   
    await message.type("Hello")       // type -- the message will display with the existing message     
    await message.fill("Hello world")  //Fill - existing message will clear first then the newly added message will be displayed
    
    //find show message button and click button
    //const buttonvalue =page.locator('#button-one')
   // await buttonvalue.click()
    const showmessage=page.locator("//button[@id='button-one']")    //Xpath 
    await showmessage.click()
})
  
   test.only('Special Locator Palywright Test',async({page})=>{        
    await page.goto("https://groceryapp.uniqassosiates.com/admin/login")
    const username= page.locator("//input[@placeholder='Username']")
    await username.fill("admin")
    const password = page.locator("//input[@placeholder='Password']")
    await password.fill("admin")
    const loginbutton=page.locator("//button[@type='submit']")
    await loginbutton.click()

    //getByRole .. getByRole(role,{name:'test'})
    await page.goto("https://groceryapp.uniqassosiates.com/admin/list-admin")
    await page.getByRole('button',{name:'Active'}).nth(0).click()
  
    //getBytext 
    await page.getByText('Active').nth(0).click()




})
