// switch Statement
// Used to execute one block of code from multiple possible cases.
// The break statement stops execution from moving to the next case.
// The default block executes when no case matches.

const day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    default:
        console.log("Invalid Day");
}

// Comparison Operators
// Operators used to compare two values and returns boolean value

const a = 10;
const b = 20;

// ==
// Checks values after type conversion.
console.log(a == b);  

// ===
// Checks both value and data type.
console.log(a === b);

// !=
// Checks whether two values are different.
console.log(a != b);

// !==
// Checks whether value or data type is different.
console.log(a !== b);

// >
console.log(a > b);

// <
console.log(a < b);

// >=
console.log(a >= b);

// <=
console.log(a <= b);