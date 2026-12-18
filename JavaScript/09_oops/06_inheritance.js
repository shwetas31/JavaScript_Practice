class user{
    constructor(username){
        this.username = username;
    }

    logMe(){
        console.log(`Username is ${this.username}`);
        
    }
}

class Teacher extends user{
    constructor(username, email, password){
        super(username);
        this.email = email;
        this.password = password;
    }
    addCourse(){
        console.log(`New course is added by ${this.username}`);
     this.logMe();   
    }
}

const shweta = new Teacher("Shweta", "shweta@gmail.com", "1234");
shweta.addCourse();

const siddhi = new user("Siddhi Tambe")
// siddhi.addCourse();

// console.log(shweta === Teacher);
console.log(shweta instanceof Teacher);
console.log(shweta instanceof user);


