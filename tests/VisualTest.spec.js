import{test,expect} from '@playwright/test'
test ('Visual Test in playwright',async({page})=>{       // 'test beforeeach' function used for launching the same browser again and again. means same function can be reusable
    await page.goto("https://selenium.qabible.in/")
    await page.waitForLoadState("networkidle")
    await expect(page).toHaveScreenshot('saucedemo.png',{threshold:0.02})      //saucedemo.png manually added name and extension 
//threshold is a percentage of pixcells that can be different between the base line and the current screen shot for the test pass
//in this case it allows for a 2% difference in pixcels.
})