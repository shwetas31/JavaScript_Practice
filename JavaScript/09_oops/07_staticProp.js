class user{
    constructor(username){
        this.username = username;
    }

    logMe(){
        console.log(`Username : ${this.username}`);
        
    }
    static createID(){
        return `123`
    }
}
const shweta = new user("Shweta");
// console.log(shweta.createID());

class Teacher extends user{
    constructor(username, email){
        super(username)
        this.email = email;
    }
}

const iphone = new Teacher("iphone", "iphone@gmail.com")
iphone.logMe();
console.log(iphone.createID());
