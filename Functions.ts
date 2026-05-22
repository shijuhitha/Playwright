function message():void{                    //void means nothing to return
    console.log("hello")

}
message()

function Data(name:string):void{               //non parameterized
    console.log(name)

}
Data("hi")


function  Addition(a:number,b:number):number{       //parameterized
   return (a+b)
}
let result=Addition(5,2)
console.log(result)

//console.log(Addition(5,3))

//if we need to throw an expception then this function can be use
function throwError(message:string):never{       //never is a function
    throw new Error (message)                         //error is an inbult funcntion

}
throwError("this is an error message")




   

