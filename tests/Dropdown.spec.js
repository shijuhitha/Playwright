import {test,expect} from '@playwright/test'  
/*test('Dropdown Playwright Test', async({page})=>{      //here browser is a fixture . fixture browser is calling through async fucntion
     await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    // await page.waitForLoadState("networkidle")
     const drop_down = page.locator("//select[@id='dropdown-menu-1']")
     //await drop_down.selectOption({value:'python'})
     //await drop_down.selectOption({label:'Python'})
     //await drop_down.selectOption("Python") //alternative simple way
     await drop_down.selectOption({index:2})



})*/


//selectionOption using value
//selection Option using label/text
//selection option using index
//drop down field tag name is always 'select'


test('Checkbox testing Playwright',async({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const checkbox1= page.locator("//input[@value='option-1']")
    //await checkbox1.click()
    await checkbox1.check()
    await checkbox1.uncheck()
    // click () / check() function can be use for check box automation
     console.log(await checkbox1.isChecked())

})