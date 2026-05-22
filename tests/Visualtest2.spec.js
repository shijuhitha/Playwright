import{test,expect} from '@playwright/test'
test ('Visual Test in playwright',async({page})=>{       // 'test beforeeach' function used for launching the same browser again and again. means same function can be reusable
    await page.goto("https://selenium.qabible.in/")
    await page.waitForLoadState("networkidle")
    await page.locator('.carousel.slide').evaluate((element)=>{       // elements are included in div tag so 'element' is a fixed value .   '.carousel.slide'-- this is class name . the spce should repplace with dot(.)
    element.style.display='none'                                      //to hide the element wich is dynamic nature. here banner is a dynamic field so we removed the banner by adding this step .hence it will not include the screen shots
     }) 
     await expect(page).toHaveScreenshot('Qabible.png',{threshold:0.02})               
})