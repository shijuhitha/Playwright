class Animal {    //parent class
    constructor(name)
    {
       
        this.name=name   //this is used for calling the current class variables
  
    }

sound()    //parent function 
{
    console.log(this.name+" dog is barking")
}
}
//dog class inherits propertiesfrom animal class
class Dog extends Animal{    //child class Dog
    constructor(name1,breed){
        super(name1)        //it denotes parent constructor.calling the parent constructor and it'd functions 
        this.breed=breed
    }

breedtype(){
    console.log(this.name+" "+this.breed)
}
}
let animal=new Dog("jimmy","pug")
animal.breedtype()
animal.sound()
//--------------------------------Practice 

class Father{
    constructor(Housename,place){
        this.Housename=Housename
        this.place=place

    }
    details(){
        console.log(this.Housename+ " is my housename" )
    }
}
class Son extends Father{
    constructor(Housename,place,name){
        super(Housename,place)
        this.name=name
    }
    sondetails(){
console.log("My name is "+this.name+" my place is "+this.place)
    }
}
const son1 =new Son("chulliyil","Manalur","Anu")
son1.sondetails()
son1.details()