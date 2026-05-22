"use strict";
function message() {
    console.log("hello");
}
message();
function Data(name) {
    console.log(name);
}
Data("hi");
function Addition(a, b) {
    return (a + b);
}
let result = Addition(5, 2);
console.log(result);
//console.log(Addition(5,3))
function throwError(message) {
    throw new Error(message); //error is an inbult funcntion
}
throwError("this is an error message");
