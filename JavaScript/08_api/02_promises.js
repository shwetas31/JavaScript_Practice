const promise1 = new Promise(function (resolve, reject) {
  setTimeout(function () {
    console.log("Api fetched successfully");
    resolve();
  }, 1000);
});
promise1.then(function () {
  console.log("Promise sucess...........");
});

new Promise(function (resolve, reject) {
  setTimeout(function () {
    console.log("Second Api fetched successfully");
    resolve();
  }, 1000);
}).then(function () {
  console.log("Second Promise sucess...........");
});


const promise2 = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({username: "Shweta31", email: "shweta@gmail.cpm"})
    },2000)
})

promise2.then(function(user){
    console.log(user);
    
})


const promise3 = new Promise (function(resolve, reject){
setTimeout(function(){
    let error = false;
    if(!error){
        resolve({username: 'shweta', password: '1234'})
    }else{
        reject('Something went wrong!!!!!!')
    }
},3000)
})

promise3.then((user)=>{
    console.log(user);
    return user.username    
}).then((username)=>{
    console.log(username); 
}).catch(function(error){
    console.log(error);
    
}).finally(function(){
    console.log('The promise is either resolved or rejected');
    
})


const promise4 = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = false;
        if(!error){
            resolve({language: 'javascript', password :'12334'})
        }else{
              reject(' Language error!!!!!!')
        }
    },4000)
})

async function promise4Result (){
    try{
    const response = await promise4;
    console.log(response);
    }catch(error){
        console.log(error);
        
    }
}

promise4Result();




// async function getAllUsers(){
//    try{
//      const response = await fetch('https://jsonplaceholder.typicode.com/users')
//     const data = await response.json();
//     console.log(data);
    
//    }catch(error){
//     console.log(error);
    
//    }

// }

// getAllUsers();//first way


fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{
    return response.json();

})
.then((data)=>{
    console.log(data);
    
})
.catch((error)=>{
    console.log(error);
    
})//second way