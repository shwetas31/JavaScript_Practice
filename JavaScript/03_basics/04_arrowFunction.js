//This is Object

const user1 = {
    userName : "Shweta",
    age : 30,
    greetMsg : function(){
        console.log(`${this.userName}, Welcome to Javascript`);
        console.log(this);
                
    }
}
user1.greetMsg();
user1.userName = 'Siddhi';
user1.greetMsg();


/* Note : 
In node environment this current context refers to empty object
In browser environment this refers to window oject, hence we can access all methods like click, etc

*/

// console.log(this); //{}Empty Object



//This in Function Declaration
function user2(){
    let userName = "Shweta";
    console.log(this);
    // console.log(this.userName);//undefined, In function this context is not working only works in object.
    
    
}
user2();



//This is Function Expression
const user3 = function (){
     let userName = "Shweta";
    console.log(this);
    console.log(this.userName);//undefined
    
}
user3();



//This in Arrow Function
const user4 = () => {  
    let userName = "Shweta";
    console.log(this);
    console.log(this.userName);
    
} 
user4();



/*Note :
If we use curly braces then we should write return keyword
If parentheses are used then we dont need to write return keyword */


//Explicit Return
const addOne = (num1, num2) => {
    return num1 + num2;

}
console.log(addOne(2, 5));


//Implicit Return
const addTwo = (num1, num2) => num1 + num2;
console.log(addTwo(2, 4));

const addThree = (num1, num2) => (num1 + num2);//used parentheses
console.log(addThree(2, 6));

const user5 = (name ) => ({userName : name});//When we want to return object use parentheses
console.log(user5("Shweta"));
