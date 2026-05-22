let greet=()=>
    {
        greet=20
        a=20
    console.log("hello world "+greet+" "+a) 
}
greet()

//Parameterized function 

const multiply=(a,b)=>
{
    console.log(a*b)
}
multiply(2,6)

//same parameterized function in another way
const newmultiple=(a,b)=> a*b
console.log(newmultiple(3,5))

//return type function 

let value =(m,n)=>
{
return m-n
}
console.log(value(5,4))
