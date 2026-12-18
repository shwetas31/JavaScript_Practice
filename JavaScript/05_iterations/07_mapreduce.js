//Map


const num1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const num2 = num1.map( (num) => num + 10 );
console.log(num2);



// Chaining
const num3 = num1.map((num) => num * 10)
.map((num) => num + 1)
.filter((num) => num >= 50);
console.log(num3);



//Reduce

const num4 = num1.reduce( (acc, currVal) => {
    console.log(`Accumulator value is ${acc} and Current value is ${currVal}`);
    return acc + currVal;
}, 0)// here 0 is accumulator initial value
console.log(num4); 



let books = [
    {
        title: "Atomic Habits",
        genre: "Self-help",
        publish: 2018,
        edition: 1,
        price : 599,
    },
    {
        title: "The Alchemist",
        genre: "Fiction",
        publish: 1988,
        edition: 2,
        price : 499,
    },
    {
        title: "Ikigai",
        genre: "Philosophy",
        publish: 2016,
        edition: 1,
        price : 399,
    },
    {
        title: "Rich Dad Poor Dad",
        genre: "Finance",
        publish: 1997,
        edition: 3,
        price : 299,
    },
    {
        title: "1984",
        genre: "Dystopian",
        publish: 1949,
        edition: 2,
        price : 199,
    }
];

const bill = books.reduce((acc, currVal) => acc + currVal.price , 0);
console.log("Total Bill amount : ", bill);


const genres = books.reduce((acc, book) => {

    acc[book.genre] = (acc[book.genre] || 0) + 1;

    return acc;
}, {});

console.log(genres);

/*
If initial accumulator value is not provided then JS takes the first
element as accumulator*/