/* Note : 
Var does not understand any scope It will always change value*/
var c = 300;
if(true){
    let a = 10;
    const b = 20;
    var c = 30;
}

// console.log(a);
// console.log(b);
console.log(c);


//let scope
let d = 300;
const e = 30;
if(true){
  let d = 30;  
  console.log("Block Scope ",d);
  
}
console.log("Global Scope ",d);


/*In Nested function child function can access parent fucntion vaiable
cause parent function is global scope for child function*/
function one(){
    const userName = "Shweta";
    function two(){
        const website = "Javascript";
        console.log(userName);//We can call this variable inside child scope from parent scope
        
    }
    // console.log(website);//We can not access outside the scope
    two();
    
}
one();

//Nested IF
if(true){
    const userName = "Shweta";
    if(userName === 'Shweta'){
        const website = "javascript";
        console.log(userName , " ", website);//child can access parent variable
        
    }
    // console.log(website);//We can not access here out of the scope
    
}
// console.log(userName); //We can not access here out of the scope



////////////////////////////

addOne(5);//Will execute before decalaration
// addTwo(5);//Initialization Error
function addOne(num){//Function Declaration
    return num + 1;
}

const addTwo = function(num){//Fucntion Expression
    return num + 1;
}

console.log(addOne(5));
console.log(addTwo(5));

