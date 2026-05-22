//collection if objects/ blue print of objects

class Student{
    constructor(name,id){
        this.name=name
        this.id=id
    }
    details(){
        console.log("name is "+this.name)
        console.log("id is "+this.id)
    }
}
const student1=new Student("anu",1299)    //calling constructor
student1.details()     //calling 'details function using objects
const student2=new Student("Ammu",1290)
student2.details()


//non parameterised constructor

class Teacher{
    
    constructor(){
        this.name="ammu"
        this.id=1999
        this.dept="CSE"
    
    }
    Techerdetails(){
        console.log("name is"+this.name)
        console.log("id is"+this.id)
        console.log("dept is"+this.dept)
    }
}
const teacher1=new Teacher()
teacher1.Techerdetails()
