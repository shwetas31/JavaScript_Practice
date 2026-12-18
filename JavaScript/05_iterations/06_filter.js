//Filter

const num1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const num2 = num1.filter( (num) => num > 5);
console.log(num2); //returns new array according to the condition



//Arrow fucntion with return 
const num3 = num1.filter ( (num) => {
    return num > 4;
})
console.log("With Filter method : ", num3);//shorter way


const num4 = [];
num1.forEach( (num) =>{
    if(num > 4){
        num4.push(num);
    }
})
console.log("With For Each method : ", num4);//more code 


let books = [
    {
        title: "Atomic Habits",
        genre: "Self-help",
        publish: 2018,
        edition: 1
    },
    {
        title: "The Alchemist",
        genre: "Fiction",
        publish: 1988,
        edition: 2
    },
    {
        title: "Ikigai",
        genre: "Philosophy",
        publish: 2016,
        edition: 1
    },
    {
        title: "Rich Dad Poor Dad",
        genre: "Finance",
        publish: 1997,
        edition: 3
    },
    {
        title: "1984",
        genre: "Dystopian",
        publish: 1949,
        edition: 2
    }
];

const genres = books.filter((book) => book.genre === 'Fiction');
console.log(genres);

const years = books.filter ( (book) => {
    return book.publish >= 2000 && book.genre === 'Philosophy'});
console.log(years);
