//Primitive Data Types

/*
7 types : String, Number, Boolean, Null, Undefined, Symbol, BigInt
Stores a single value
Copied by value
Immutable values
Compared by value
Generally stored directly as values
Stack Memory is used 

*/

let name = "Shweta Shinde"; //String
let age = 30; //Number
let female = true; //Boolean
let salaryExpectation = 23456789000098765n; //Big Int
let job = null; //Null
let profile ; //Undefined
let uniqueId = Symbol("id"); // Symbol


console.log("Name : ",typeof(name));
console.log("Age : ",typeof(age));
console.log("Female",typeof(female));
console.log("Salary Expectation : ",typeof(salaryExpectation));
console.log("Job : ",typeof(job));
console.log("Profile : ",typeof(profile));
console.log("Unique ID : ", typeof(uniqueId));


//Non Primitive Data Types

/*
Array, Objects, Functions
Stores complex data or collections
Reference is copied on assignment
Objects can be modified
Objects compared by reference
Variables hold references to objects
Heap Memory is used

*/

let employee = {
    name: "Shweta Shinde",
    age: 30
};

let skills = ["JavaScript", "Node.js", "React"];

function greet() {
    console.log("Hello Shweta");
}

console.log("Object : ",typeof(student)); // undefined
console.log("Array : ",typeof(skills));  // object
console.log("Function : ",typeof(greet));   // function

