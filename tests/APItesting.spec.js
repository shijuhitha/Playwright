import {test, expect } from '@playwright/test'
test('Get request fetch users  in Playwright',async({request})=>{                     // request 
    const response= await  request.get("https://jsonplaceholder.typicode.com/users")   //send a request to API endpoints
    expect(response.ok()).toBeTruthy()            //response storeed in the response variable and checking the stsus code is 200 or not
    const data =await response.json()            //responce convert into json format and stored in the dta variable [keyvalue pair]
    console.log(data)                            //printinng data 
    expect(data.length).toBeGreaterThan(0)      // assertion -- we need to check the data is greater than zero or not.
})

test('Post request to creste user',async({request})=>{
    const response= await  request.post("https://jsonplaceholder.typicode.com/users",{
        data:{
            name: "Anu",
            email:"Anu@gmail.com",
            phone: "2345676554"
        }
    })
    expect(response.status()).toBe(201)
    const data =await response.json()
    console.log(data)
    expect(data.name).toBe("Anu")


})

test('put request update user',async({request})=>{
     const response= await  request.put("https://jsonplaceholder.typicode.com/users/9",{
        data:{ "id": 10,
    "name": " Hitha",
    "username": "Moriah.Stanton",
    "email": "ABC@gmail.com",

    "address": {
      "street": "Kattie Turnpike",
      "suite": "Suite 198",
      "city": "Lebsackbury",
      "zipcode": "31428-2261",
      "geo": {
        "lat": "-38.2386",
        "lng": "57.2232"
      }
    },
    "phone": "024-648-3804",
    "website": "ambrose.net",
    "company": {
      "name": "Hoeger LLC",
      "catchPhrase": "Centralized empowering task-force",
      "bs": "target end-to-end models"
    }
  }
  
     })
     expect(response.status()).toBe(200)
     const data=await response.json()
     console.log(data)

      //const response1= await  request.get("https://jsonplaceholder.typicode.com/users")    /// we tried to display all data with recent chnages but it is not possible 
   // expect(response1.ok()).toBeTruthy()           
   // const data1 =await response.json()          
    //console.log(data1)           
    
})

test('patch request update user',async({request})=>{
     const response= await  request.patch("https://jsonplaceholder.typicode.com/users/9",{
        data:{ 
           name:"DIYA",
           email: "diya@gmail.com"

        }
    })
    expect(response.status()).toBe(200)
    const data=await response.json()
     expect(data.name).toBe("DIYA")
     expect(data.email).toBe("diya@gmail.com")
     console.log(data)
})

test('Delete request update user',async({request})=>{
     const response= await  request.delete("https://jsonplaceholder.typicode.com/users/4",{
       
    })
    expect(response.status()).toBe(200)
    const data=await response.json()
    console.log(data)

  })

