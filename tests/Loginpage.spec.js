import{test,expect} from '@playwright/test'
import{LoginPage} from '../Pages/loginpage'
import{getdata} from '../Util/ExcelRead.js'

//const credentials=getdata()
test.only('login page test',async({page})=>{
   // for (const data of credentials){

   const login = new LoginPage(page)                            //this line for calling constructor .. here login is a variable and login page is js file class name
    await login.goto()
    await login.login("standard_user","secret_sauce")
    await login.clickforlogin()
   //await expect(page).toHaveTitle('Swag Labs')
  // await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
   await expect(page.locator("//div[text()='Swag Labs']")).toHaveText("Swag Labs")


    //}
})
test('Login with Invalid username and valid password',async({page})=>{
    const Invalidusername=new LoginPage(page)
    await Invalidusername.goto()
    await Invalidusername.loginwithInvalidUserPassword("user","secret_sauce")
    await Invalidusername.clickforlogin()
    await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service") 


    
})
test('Login with valid username and Invalid password',async({page})=>{
    const Invalidusername=new LoginPage(page)
    await Invalidusername.goto()
    await Invalidusername.loginwithInvalidUserPassword("standard_user","Password")
    await Invalidusername.clickforlogin()
    await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service") 


    
})