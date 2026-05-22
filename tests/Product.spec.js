import{test,expect} from '@playwright/test'
import {LoginPage} from '../Pages/loginpage'
import { ProductcheckOut } from '../Pages/product'


test.only('Product page test',async({page})=>{
    const login = new LoginPage(page)                           
    await login.goto()
    await login.login("standard_user","secret_sauce")
    await login.clickforlogin()
    const product=new ProductcheckOut(page)
    await product.AddtoCart()
    await product.viewCart()
    await product.checkoutbutton()
    await product.checkoutinfo("anu","p.s","1234543")
    await product.continue()
    await product.finish()
     await expect(page.locator("//h2[@data-test='complete-header']")).toHaveText("Thank you for your order!")

})