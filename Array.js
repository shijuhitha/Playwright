let num=[1,2,3,4,5,6]    //array literal form  or declaration form 
console.log(num)

let num1= Array(1,2,2,3,4)     //array constructor
console.log(num1)

let num2=new Array(23,45,3,4,5,3)   //New keyword using constructor
console.log(num2)

let num3=Array(3)
num3[0]=5
num3[1]=4
num3[2]=6
console.log(num3)

//push methord. Add a value to the end of the array.
num3.push(10)
console.log(num3)


let Flowers=["rose","Dalia","Jasmine"]
console.log(Flowers)

//Filter function.n-variable name
let number=[1,2,3,4,5,6,7,8]
let filternumber=number.filter(n=> n>3)
console.log(filternumber)

//Helps in arrainging elements of an array in a specific order.either ascending/decending

let numberarray=[2,4,6,7,3,8,9,1,0]
numberarray.sort((a,b)=> a-b)   //if result is 'negative' a comes before b , if it's 'positive' b comes before a , if 'Zero' order will be same.
console.log(numberarray)

let numberarray2=[6,3,5,2,9,6,0,8]
numberarray2.sort((a,b)=> b-a)
console.log(numberarray2)

//Strings in Acending order 
let stringarray=["black","red","orange"]
stringarray.sort()
console.log(stringarray)

//reverse string
stringarray.sort().reverse()
console.log(stringarray)