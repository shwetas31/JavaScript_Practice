//Map

const num1 = [1, 2, 3, 4, 5];

const num2 =  num1.map((num)=> num*2); //callback function for every element returns new array
console.log(num2);


const user1 = [
    { id: 1, name: "Shweta", age: 22 },
    { id: 2, name: "Siddhi", age: 23 },
    { id: 3, name: "Sneha", age: 21 }
];

const user2 = user1.map((user) => user.name );
console.log(user2);// returns new array containing user name only



//Filter

const num3 = [10, 20, 30, 40, 50];

const num4 = num3.filter((num) => num > 25 );//checks every element if condition statisfy then returns new array containing only elements which statisfy the condition
console.log(num4);



const user3 = [
    { id: 1, name: "Shweta", age: 30 },
    { id: 2, name: "Siddhi", age: 22 },
    { id: 3, name: "Sneha", age: 19 }
];

const user4 = user3.filter((user) => user.age > 20);
console.log(user4);// returns new array containing age greater than 20


//Reduce

const num5 = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const num6 = num5.reduce((acc, curr) => {
    return acc + curr;
}, 0);

console.log(num6);

