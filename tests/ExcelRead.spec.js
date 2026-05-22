import{test,expect} from '@playwright/test'
import{LoginPage} from '../Pages/loginpage'
import{getdata} from '../Util/ExcelRead.js'

const credentials=getdata()
test('login page test',async({page})=>{
    for (const data of credentials){

    const login = new LoginPage(page)                           
    await login.goto()
    await login.login(data.username,data.password)
    await login.clickforlogin()
   //await expect(page).toHaveTitle('Swag Labs')
  // await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
   //await expect(page.locator("//div[text()='Swag Labs']")).toHaveText("Swag Labs")
    }
    
})




    