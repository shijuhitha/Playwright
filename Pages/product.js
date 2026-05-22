export class ProductcheckOut{
    constructor (page)
    {
        this.page=page
        this.AddtoCartbutton=page.locator("//button[@id='add-to-cart-sauce-labs-backpack']")
        this.viewCartbutton=page.locator("//div[@id='shopping_cart_container']")
        this.cbutton=page.locator("//button[@class='btn btn_action btn_medium checkout_button ']")
        this.fname=page.locator("//input[@id='first-name']")
        this.lname=page.locator("//input[@id='last-name']")
        this.Postalcode=page.locator("//input[@id='postal-code']")
        this.button_continue=page.locator("//input[@id='continue']")
        this.button_finish=page.locator("//button[@id='finish']")
    
    }
   
    async AddtoCart()
    {
       await this.AddtoCartbutton.click()
    }
    async viewCart(){
        await this.viewCartbutton.click()
    }
    async checkoutbutton(){
        await this.cbutton.click()

    }
    async checkoutinfo(fname,lname,Postalcode){
        await this.fname.fill(fname)
        await this.lname.fill(lname)
        await this.Postalcode.fill(Postalcode)

    }
    async continue(){
        await this.button_continue.click()

    }
    async finish(){
        await this.button_finish.click()
    }

}