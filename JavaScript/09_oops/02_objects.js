function multiply5(num){
return num * 5;
}

multiply5.power = 2;

// console.log(multiply5(2));
console.log(multiply5.power);
console.log(multiply5.prototype);

function user(username, score){
    this.username = username;
    this.score = score;
}

user.prototype.increment = function (){
    this.score++;
}

user.prototype.print = function () {
    console.log(`Score is ${this.score}`);
    
}
const user1 = new user("Shweta", 31);
const user2 = new user("Siddhi", 20);

user1.print();