// Truthy Values
console.log(Boolean("Shweta"));
console.log(Boolean(100));
console.log(Boolean(-10));
console.log(Boolean([]));
console.log(Boolean({}));
console.log(Boolean("0"));

// Falsy Values
console.log(Boolean(false));
console.log(Boolean(0));
console.log(Boolean(-0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));


const name1 = "Shweta";

if (name1) {
    console.log("Name is available.");
} else {
    console.log("Name is empty.");
}

// Nullish Coalescing Operator (??)
// Returns the right-hand value only when the left-hand value is null or undefined.

const name2 = null;
const result = name2 ?? "Guest";
console.log(result);

const name3 = "Shweta";
const result1 = name3 ?? "User";
console.log(result1);

const age1 = 0;
const result2 = age1 ?? 18;
console.log(result2);

// Ternary Operator
// Shorter way of writing an if-else statement.
// condition ? expression_if_true : expression_if_false

const age2 = 22;

const result3 = age2 >= 18 
    ? "You are eligible to vote."
    : "You are not eligible to vote.";
console.log(result3);


const marks = 75;
const grade = marks >= 35 ? "Pass" : "Fail";
console.log(grade);

const isLoggedIn = true;
console.log(isLoggedIn ? "Welcome Shweta !!!" : "Please Login.");