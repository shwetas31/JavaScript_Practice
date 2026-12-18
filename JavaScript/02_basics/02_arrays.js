const arr1 = ["abc", "def", "ghi" ];
const arr2 = ["jkl", "mno", "pqr" ];


// arr1.push(arr2);s
console.log(arr1);// If we use push then array accepts any value with exisiting array



let arr3 = arr1.concat(arr2);// returns new array.
console.log(arr3);

const arr4 = [...arr1, ...arr2];
console.log("Spread Operator : ",arr4);

const arr5 = [1, 2, 3, 4, 5, [6, 7, 8, [9, 10, 11, [12, 13]]]];
const arr6 = arr5.flat(Infinity);
console.log(arr6);



console.log(Array.isArray("Shweta"));
console.log(Array.from("Shweta"));
console.log(Array.from({name:"Shweta"})); //we need to define for what array have to make



let score1 = 101;
let score2 = 102;
let score3 = 103;
let score4 = 104;

console.log(Array.of(score1, score2, score3, score4));
