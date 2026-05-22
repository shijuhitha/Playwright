class Person{
    id=1200
    Age=20
    get location(){     //getter function name
        return "India"
    }
    constructor(firstname,lastname){
        this.firstname=firstname
        this.lastname=lastname
    }
    
    fullname()
    {
        console.log(this.firstname+" "+this.lastname)
    }
}
const person1=new Person("ammu","N.J")
person1.fullname()
console.log(person1.Age)
console.log(person1.location)      //Calling getter  function