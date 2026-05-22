"use strict";
class typescript {
    version; //here version is global variable
    constructor(version) {
        this.version = version; //for refering local and global variable
    }
    displayinfo() {
        console.log(this.version);
    }
}
const info = new typescript("6.0.3"); //parameterised constructor
info.displayinfo();
// non parameterized constructor and return type method
class fruits {
    variety_1;
    variety_2;
    constructor() {
        this.variety_1 = "Apple";
        this.variety_2 = "Banana";
    }
    displaydetails() {
        return ("first variety" + this.variety_1 + "Second variety" + this.variety_2);
        // console.log("first variety"+ this.variety_1)
        // console.log("Second variety"+ this.variety_2)
    }
}
const fruit = new fruits();
console.log(fruit.displaydetails());
