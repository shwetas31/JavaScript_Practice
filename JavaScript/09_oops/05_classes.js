
// class user{
//     constructor(username, email, password){
//         this.username = username;
//         this.email = email;
//         this.password = password;

    
//     }
//     encryptPassword(){
//         return `${this.password}abc`
//     }

//     changeUsername (){
//         return `${this.username.toUpperCase()}`
//     }

// }

// const shweta = new user ("Shweta", "shweta@gmail.com", "1234");
// console.log(shweta.encryptPassword());
// console.log(shweta.changeUsername());


//behind the scene

function user(username, email, password){
    this.username = username;
        this.email = email;
        this.password = password;
}

user.prototype.encryptPassword = function(){
    return`${this.password}abc`
}
user.prototype.changeUsername = function(){
    return`${this.username.toLowerCase()}`
}

const siddhi = new user ("Siddhi", "Siddhi@gmail.com", "1234");
console.log(siddhi.encryptPassword());
console.log(siddhi.changeUsername());
