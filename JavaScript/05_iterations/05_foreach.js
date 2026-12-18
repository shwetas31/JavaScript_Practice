const arr1 = ['js', 'java', 'python', 'ruby', 'ts', 'ruby'];

// arr1.forEach(function (item){
// console.log(item);

// } )

// arr1.forEach((e)=>{
//     console.log(e);
    
// })

function print(e){
    console.log(e);    
}
arr1.forEach(print);

arr1.forEach((e, index, arr) => {
console.log(e, index, arr);

})


const arr2 = [
    {
        languageName : "JavaScript",
        language : "js"
    },
    {
        languageName : "ReactNative",
        language : "rn"
    },
    {
        languageName : "Java",
        language : "jv"
    },
    {
        languageName : "TypeScript",
        language : "ts"
    },
    {
        languageName : "Python",
        language : "py"
    }
];

const values = arr2.forEach( (item) =>{
    console.log(item.languageName);
    
})

console.log(values);//undefined

/*
For Each method does not return any thing it works on existing 
array element.  
*/
