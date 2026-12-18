const descriptor = Object.getOwnPropertyDescriptor(Math, "PI")
// console.log(descriptor);

Object.defineProperty(descriptor, "value",{
    value: 68,
    writable : true,
    enumerable : true,
    configurable : true
})

console.log(Math.PI);





// const shweta = {
//     name : "Shweta Shinde",
//     age : 30,
//     isLoggedIn : true,

//     func : function(){
//         console.log("user not found");
        
//     }
// }

// console.log(shweta);
// console.log(Object.getOwnPropertyDescriptor(shweta,"name"));


// // Object.defineProperty(shweta, "name", {
// //     writable : false,
// //     enumerable : false
// // })

// // console.log(Object.getOwnPropertyDescriptor(shweta,"name"));


// for(let [key, value] of Object.entries(shweta)){
//     if(typeof value !== 'function'){
//     console.log(`${key} : ${value}`);
//     }
// }