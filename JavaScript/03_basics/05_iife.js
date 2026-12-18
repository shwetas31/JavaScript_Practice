//Immediately Invoked Function Expressions (IIFE)

(function user1(){
    console.log("Hello User !!!");    
})(); //We need to add semicolon that fucntion should know where to end execution.

((name)=>{
    console.log(`Hello ${name} !!!`);
    
})('Shweta')

/* 
IIFE is used when code need to invoke immediately after its defined.
When we want to avoid global scope pollution and create private scope.
*/