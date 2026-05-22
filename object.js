const student={
    name:"Amaya",
    rollno:55,
   // details:function()    //normal methord
    details:()=>            ///anonymous function
    {
        console.log("hello")
    }
}
console.log(student.name+" "+student.rollno)
student.details()

//default value is const.

const add={
    num:(a,b)=>{
        console.log(a+b)
    }
}
add.num(3,8)
//After Es6 version- we can use short hand method also. [key value method is not mandatory. We can call normally]

const employee={
    sample:"hello",
    test1(){
        console.log("Hello world"+" "+this.sample)    //this keyword used for pointing the current variable

    }
}
employee.test1()
//console.log("Hello world"+" "+this.sample).   ---- we can't call this keyword after function . we can only refer objectname.propertyname