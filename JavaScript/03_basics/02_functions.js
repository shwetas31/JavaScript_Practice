//Named Function 
//Function which has name called named function.
function greet1() {
    console.log("Hello Shweta");
}
greet1();

//Anonymous Function
//Function without name is called as anonymous function.
const greet2 = function (){
     console.log("Hello Shweta");
}
greet2();

//Expression Function
//When function stored inside a vairable, it is called function expression.
const greet3 = function (firstName, lastName){
    console.log(`Hello!!! My name is ${firstName} ${lastName}`); 
}
greet3("Shweta","Shinde");

//Arrow Function
//Shorter syntax for writing functions.
const greet4 = (name1, name2) => {
    console.log(`Hello !!! ${name1}, Your surname is ${name2}.`);    
}
greet4();

//Immediately Invoked Function Expression (IIFE)
//Function that executes immediately after it is created.
(function (){
    console.log("Hello Javascript..");
    
})();

//Callback Function
//Fucntion which is passed as an argument to another function.
function greet5(name){
    console.log(`Hello ${name } !!! Welcome 😊`);
    
}
function userDetails(callback){
    const name = "Shweta";
    callback(name);
}
userDetails(greet5);

//Higher-Order Function
/*If any fucntion takes another fucntion as an argument or 
returns another function then it is called Higher-Order Function
 */

function greet6(named){
    console.log(named("Shweta"));
    
}
function userDetail(name){
    return name;
}
userDetail(greet6);

//Recursive Function
//Function that calls itself is called as recursive fucntion.
function countDown(num){
    if ( num === 0 ){
        return;
    }
    console.log(num);
    countDown(num-1);

}
countDown(5);

//Default Parameter Function 
//Function where parameters have predefined default values.
function greet7 (name = 'User'){
    console.log(` Hello ... ${name}`);
    
}
greet7("Shweta");
greet7();

//Generator Function
//Function can pause its execution and resume its later.
function* numbers(){
    yield 1;
    yield 2;
    yield 3;

}
const result = numbers();
console.log(result.next());
console.log(result.next());
console.log(result.next());
console.log(result.next());


//Async Function
//Function allows to work with asynchronous operations.
async function greet8() {
    return "Hello Shweta";
}

greet8().then((result) => {
    console.log("Wooo",result);
});