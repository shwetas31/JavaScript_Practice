// if Statement
// Executes a block of code only when the given condition is true.

const age1 = 22;

if (age1 >= 18) {
    console.log("You are eligible to vote.");
}

// if-else Statement
// Executes the if block when the condition is true.
// Otherwise, executes the else block.

const age2 = 16;

if (age2 >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}

// if-else-if Statement
// Used to check multiple conditions.
// Executes the first block whose condition is true.

const marks = 85;

if (marks >= 90) {
    console.log("Grade A+");
} else if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// Nested if Statement
// When an if statement is written inside another if statement,
// it is called a nested if statement.

const username = "Shweta";
const password = "12345";

if (username === "Shweta") {

    if (password === "12345") {
        console.log("Login Successful !!!");
    } else {
        console.log("Incorrect Password.");
    }

} else {
    console.log("Invalid Username.");
}


// Logical Operators
// Used to combine multiple conditions.



// AND Operator (&&)
// Returns true only when both conditions are true.

const age = 30;
const hasLicense = true;

console.log(age >= 18 && hasLicense);

// OR Operator (||)
// Returns true when at least one condition is true.

console.log(age >= 18 || hasLicense);

// NOT Operator (!)
// Reverses the boolean value.

const isLoggedIn = false;

console.log(!isLoggedIn);