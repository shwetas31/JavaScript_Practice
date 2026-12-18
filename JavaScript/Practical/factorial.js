let num1 = 5;
let num2 = 1;

for (let i = 1; i <= num1; i++) {
  num2 *= i;
}
console.log(`Factorial of ${num1} is ${num2}`);

function factorial(num) {
    console.log(num);
    
  if (num === 0 || num === 1) {
    return 1;
  }
  return num * factorial(num - 1);
}

let num3 = 4;
let num4 = factorial(num3);
console.log(`Factorial of ${num3} is ${num4}`);
