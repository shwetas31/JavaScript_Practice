const user = {
    userName : "Shweta",
    signedIn : true,
    age : 30,

    getUserData : function(){
        console.log("User data");
        console.log(`User Name : ${this.userName}`);
        
        
    }
}
console.log(user.userName);
console.log(user.getUserData());


//we will use constructor function instead of creating user again again

function User(userName, signedIn, age){
    this.userName = userName;
    this.signedIn = signedIn;
    this.age = age;

    this.greeting = function (){
        console.log(`Welcome ${this.userName}`);
        
    }
    return this;
}

const user1 = new  User("Siddhi", true, 12);
const user2 = new User("Sneha", false, 18);
/*
If  we dont use new keyword here user2 value will be overriden in user1.
Since new keyword is mandatory to create new empty object

1 - New keyword creates new empty object
2 - Constructor function calls here
3 - this keyword injects all value in object
4 - all value get in object.

*/
console.log(user1);
console.log(user2);

