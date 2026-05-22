import{test,expect} from '@playwright/test'
test('frames in playwright',async({page})=>{

    await page.goto("https://demoqa.com/frames")
    const frame1=page.frameLocator("#frame1")      //switched to frame using framelocator function
    console.log(await frame1.locator("#sampleHeading").textContent())


})

test.only('worksheet frames in playwright',async({page})=>{
    await page.goto("https://demoqa.com/frames")
    const worksheetframes=page.frameLocator("#frame2")
    console.log(await worksheetframes.locator("#sampleHeading").textContent())
})