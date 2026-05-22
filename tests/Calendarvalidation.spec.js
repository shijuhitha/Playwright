import{test,expect} from '@playwright/test'
test('Calendar validation',async({page})=>{

    await page.goto("https://selenium.qabible.in/date-picker.php")
    const enterdate=page.locator('#single-input-field')         //id is available
    await enterdate.click()
    const target_year=1995
    await expect(page.locator('.datepicker-dropdown')).toBeVisible()      //here full data ticker table is opened and selelcted drop down for selectng the date
    const switch_button = page.locator('.datepicker-switch:visible')
    await switch_button.click()   //change to month
    await switch_button.click() //change to year
    let attempts=10
    while(attempts -- )
        {
            const decade=await switch_button.innerText()       //["2020","2029"]
            const start_year=parseInt(decade.split('-')[0].trim())   //2020-2029                  //parseint--convert string to integer
            if(target_year>=start_year&&target_year<=start_year+9) break   //1997>=1990      terget year -1997  start_year-1990
                 //(1995>=2020 && 1995<=[1990+9] )
           await page.locator('.prev:visible').click()
         }
         await page.locator('.year:visible').filter({hasText:'1995'}).click()                    //.visible is used for waiting some time before the next step
         await page.locator('.month:visible').filter({hasText:'May'}).click() 
         await page.locator('.day:visible').filter({hasText:'11'}).click()
         await page.locator('#button-one').click()




})



//this program is for 'automating the datepicker tool 