const arr1 = [1, 2, 3, 4, 5];
const arr2 = ["Shweta", "Siddhi", "Sneha" ];
const arr3 = new Array(1, 2, 3, 4, 5) ;

console.log(arr1[0]);


//Methods of arrays
arr1.push(6);// add the element at the end
console.log(arr1);
arr1.pop()// reamoves element from the end 
console.log(arr1);
arr1.unshift(-1);// adds the element in the start
console.log(arr1);
arr1.shift();// removes the first element 
console.log(arr1);


console.log(arr1.includes(6));
console.log(arr1.indexOf(3));// If value is not present it will return -1

let arr4 = arr1.join();
console.log(arr4);
console.log(typeof arr4);// String -> join converts the array into the string 


let arr5 = arr1.slice(1,3);
console.log("Result1 : ",arr1); //Result1 :  [ 1, 2, 3, 4, 5 ]
console.log("Slice : ",arr5);// excludes last range element //Slice :  [ 2, 3 ]

let arr6 = arr1.splice(1,3);
console.log("Result2 : ",arr1);// Make changes in original array //Result2 :  [ 1, 5 ]
console.log("Splice : ",arr6);// includes last range element also //Splice :  [ 2, 3, 4 ]

console.log("Before : ",arr2);
let arr11 = arr2.splice(1, 2, "Tambe", "Shinde"); // extracts the range element and added new element
console.log("Result3 : ",arr2);
console.log("Spliced : ",arr11);

const arr7 = [10, 20, 30];
console.log(arr7.toString()); // "10,20,30"


let arr8 = [5, 2, 8, 1, 4];
arr8.sort();
console.log(arr8);

let arr9 = [10, 5, 100, 25];
arr9.sort((a, b) => a - b);
console.log(arr9);

let arr10 = [10, 20, 30, 40];
const some = arr10.some((num)=> num>20);//at least ONE element satisfies a condition
console.log(some);

const every = arr10.every((num)=>num>20);//ALL elements satisfy a condition
console.log(every);





