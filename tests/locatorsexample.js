//To locate id 
await page.locator('//div[#id="abc"]')
//By Class
await page.locator('.form-control')
//By name
await page.locator('[name="viewport"]')
//By css selector [combination of id and attributes]
//syntax----  tagname[attributename="attribute_value"]  slash will not be used in front of css selector
await page.locator('button[data-toggle="collapse"]')
//link text and link role 
 //getByRole .. getByRole(role,{name:'test'})
    await page.goto("https://groceryapp.uniqassosiates.com/admin/list-admin")
    await page.getByRole('button',{name:'Active'}).nth(0).click()
  
 //getBytext 
    await page.getByText('Active').nth(0).click()

//to locate text using xpath
await page.locator("//button[text()='Show Message']")

//dynamic Xpath    [if the attribute values are changing all time dynamically, then we can use 'Contains' functions . here arguments can be able to pass full 'attribute name' and attribute value can be add partially]
await page.locator('//button[contains(@id,"butt")]')

//By Index        ..index valiues are starting from 1,2,3...
await page.locator("(//input[@type='text'])[3]")           //using attribute name =attribute value .. we can use this methord, when we have multiple items and we need to find out  one among them [example add to cart]
await page.locator("(//button[text()='Add to cart')[1]")  // using text

//how to locatae the values inseated of index -- axes methord
// Axes methord - Parent
await page.locator("//input[@id='single-input-field']/parent::div")

//axes methord - Child
await page.locator('//div[@class="form-group"]//child::input[@id="single-input-field"]')

//axes mothord -sibilings [first one is lablel and input so siblings]
await page.locator("//label[text()='Enter Message']/following-sibling::input")

//Axes methord ancestor
await page.locator("//input[@id='single-input-field']/ancestor::div[@class='card']")
