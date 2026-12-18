function setUserName(username){
this.username = username;
console.log("called here");

}

function createUser (username, email, passowrd){
    setUserName.call(this, username);
    this.email = email;
    this.passowrd = passowrd
}

const shweta = new  createUser("Shweta", "Shweta@gmail.com", "1234");
console.log(shweta);
