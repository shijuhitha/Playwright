import{test,expect} from '@playwright/test'      // It is official test runner of playwright
test('Browser Context Playwright Test', async({browser})=>{      //here browser is a fixture . fixture browser is calling through async fucntion
    const context=await browser.newContext()                // then fixture 'browser'.newcontext() is stored in context varible
    const page=await context.newPage()                      // then child of browser fixture -context.newpage() is stored in page varible
    await page.goto("https://selenium.qabible.in/")        // Goto is used for passing a page url
})


test.only('Page Palywright Test',async({page})=>{          // using fixture 'page' is the easy way. here test.only -- means user can run this function individually
    await page.goto("https://selenium.qabible.in/")
    const title=await page.title()                         //expected value
    console.log(title)
    await expect (page).toHaveTitle("Obsqura Testing")      //Actual value. Assertion
})

