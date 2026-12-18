let str1= "Madam";

let str2 = str1.toLowerCase().split('').reverse().join('');
str1 === str2 ? console.log(`${str1} is palindrome`) : console.log(`${str1} is not palindrome`);

let num1 = 121;
let num2 = num1;
let num3 = 0;

while(num1 > 0){
    let digit = num1 % 10;
    num3 = num3 * 10 + digit;
    num1 = Math.floor(num1 / 10);
    
}


num2 === num3 ? console.log(`${num2} is palindrome`) : console.log(`${num2} is not palindrome`);

