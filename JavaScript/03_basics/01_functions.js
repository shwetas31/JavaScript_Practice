function addTwoNums (num1, num2){ //num1 and num2 are parameter
    // console.log(num1 + num2);
    return num1+num2;
    
}
addTwoNums();//NAN
addTwoNums(3, 4) //7 // 3,4 are arguments
addTwoNums(3, "4")//34
addTwoNums(3, "a")//3a
addTwoNums(3, null)//3

const add1 = addTwoNums(1, 1);
console.log(add1);

function addPrice(...num1){
    return num1;
}
console.log(`Total value is ${addPrice(200, 300, 500)}`);
 
const user1 = {
    name : "Shweta",
    age : 30, 
}
function callUser (object1){
    console.log(`Hello ${object1.name} !!!! Your age is ${object1.age}`);
    
} 

callUser(user1); // We can directly pass here object (object creation)

const arr1 = [200, 300, 400, 500];

function callArr (array1){
    console.log(array1[1]);
    
    return array1[1];
}

callArr(arr1);

const addTwoNum = function(num1, num2) {
    return num1 + num2;
};

console.log(addTwoNum(10, 20));