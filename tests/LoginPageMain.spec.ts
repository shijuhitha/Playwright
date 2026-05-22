import{test,expect} from '@playwright/test'
import{LoginPage} from '../Pages/LoginPageMain'
import{getdata} from '../Util/ExcelRead.js'

test.only('login page test',async({page})=>{

   const login = new LoginPage(page)                            //this line for calling constructor .. here login is a variable and login page is js file class name
    await login.goto()
    await login.login("standard_user","secret_sauce")
    await login.clickforlogin()
   //await expect(page).toHaveTitle('Swag Labs')
  // await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
   await expect(page.locator("//div[text()='Swag Labs']")).toHaveText("Swag Labs")


    //}
})