//Object Literlas -> An object is a collection of key-value pairs. (Non-singleton Object)
//When an object is created using constructor / Object.create() (Singleton Object)

let sym1 = Symbol("id");

const user1 = {
    name : "Shweta",
    "Full Name" : "Shweta Aniket Shinde",
    [sym1] : 10101, //Here if we dont declare symbol with brzckets it will return string 
    profile : "Mobile App Developer",
    age : 30,
    location : "Mumbai",
    working : true,
    hobbies : ["Sketching", "Cooking"]
}

console.log(user1.name); //Dot Notation
console.log(user1["profile"]);//Square Bracket Notation When accessing useing square brackets we need to put key in string.
console.log(user1["Full Name"]);//If key contains spaces/ stored in variables/ want to access symbol then also we use square brackets
console.log(user1[sym1]);

//function
user1.greet = function(){
    console.log(`Hello ${this.name}.... Welcome😊`);    
}
// console.log(user1.greet); //[Function (anonymous)] not executing function only returning refernce
console.log(user1.greet());




user1.email = "tambeshweta@gmail.com";
console.log(user1.email);
user1.language = "Hindi";
console.log(user1);
delete user1.language;
Object.freeze(user1); //prevents an object's existing properties from being added, removed, or modified.
user1.email = "shindeshweta@gmail.com";
console.log(user1);



/*
Note : 
Like Freeze there is one more method seal
freeze() - Cannot add, delete or modify properties.
seal() - Cannot add or delete, but can modify existing 
*/




