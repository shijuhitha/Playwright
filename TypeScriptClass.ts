class typescript{                      //constructor is mandatory for creating a class on typescript
    version:string                     //here version is global variable
    constructor(version:string){        //here version is local varible
        this.version=version            //for refering local and global variable
    }
   // constructor(){. --Multiple constructor implementation is not possible

   // }
    displayinfo():void{                 //for displaying the data .nothing to return ,hence void 
        console.log(this.version)
    }
        

}
const info=new typescript("6.0.3")         //parameterised constructor
info.displayinfo()

// non parameterized constructor and return type method


class fruits{
    variety_1 :string
    variety_2:string
    constructor(){
        this.variety_1="Apple"
        this.variety_2="Banana"
    }
    displaydetails():string{
        return("first variety"+ this.variety_1 + "Second variety"+ this.variety_2)
       // console.log("first variety"+ this.variety_1)
       // console.log("Second variety"+ this.variety_2)
       
    }
}
const fruit=new fruits()
console.log(fruit.displaydetails())                         //here values are printing 

