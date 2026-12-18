//Number

let balance1 = 123;
console.log(balance1);

const balance2 = new Number(1234);
console.log(balance2);
console.log(balance2.toString().length);
console.log(balance2.toFixed(2));

const balance3 = 99999.8999
console.log(balance3.toPrecision(5));
console.log(balance3.toPrecision(7));
console.log(balance3.toPrecision(8));

const balance4 = 1000000000;
console.log(balance4.toLocaleString());
console.log(balance4.toLocaleString('en-IN'));

// Number Properties
console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);

//Number Methods
console.log(Number.isInteger(100)); // true
console.log(Number.isInteger(100.5)); // false
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN("Hello")); // false
console.log(Number.isFinite(100)); // true
console.log(Number.isFinite(Infinity)); // false
console.log(Number.isSafeInteger(100)); // true
console.log(Number.isSafeInteger(9007199254740992)); // false
console.log(parseInt("100px")); // 100
console.log(parseInt("10.89")); // 10


//Math

console.log(Math);
console.log(Math.abs(-23));// Returns absolute value
console.log(Math.round(56.89054));// Rounds to nearest integer
console.log(Math.ceil(56.89054)); // Rounds UP
console.log(Math.floor(56.89054)); // Rounds Down
console.log(Math.sqrt(36));// Returns square root
console.log(Math.trunc(56.89));// Removes decimal part
console.log(Math.min(36, 56, 76, 26));
console.log(Math.max(36, 56, 76, 26));
console.log((Math.random()* 10) + 1);

// If Minimum and Maximum is given then

const min = 10;
const max = 20;
console.log(Math.floor(Math.random() * (max - min + 1)) + min);



