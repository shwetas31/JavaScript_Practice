class user{
    constructor(email, password){
        this.email = email,
        this.password = password
    }
    get password(){
        return `${this._password.toUpperCase()}Shweta`
    }
    set password(value){
        this._password = value.toUpperCase();
       }
}

const shweta = new user("shweta@gmail.com", "abcd1234");
console.log(shweta.password);


/*
getters always returns value, setters doesnt return value
*/