let employee={
    firstname:"paul",
    lastname:"CJ",
    id:1000,
    fullname:function() {

        return this.firstname+ " "+this.lastname    //retun is the last keyword.
        
    } 
}
console.log(employee.firstname)
console.log(employee.lastname)
console.log(employee.fullname())     //'dot notation' for calling function 

//bracket notation 
/*console.log(employee["firstname"])
console.log(employee["lastname"])*/


//Adding new properties
employee.gender="male"
console.log(employee.gender)

//Removing a property
//delete employee.gender
//console.log(employee.gender)


//Using 'for in' loop
for(const key in employee)    //all values are stored in KEy variable 
{
    if(typeof employee[key]==="function")
    {
        console.log(key+":" ,employee[key]())
    }
    else{
        console.log(key+":" ,employee[key])
    }
}

