
// Strings

/*
String is a primitive data type.
Used to store text.
Strings are immutable.
Index starts from 0.
Length is a property, not a method.
Strings can use '', "", or ``.
*/

let name = "Shweta Shinde";

console.log(typeof name); // string
console.log(name.length); // 13

// Accessing characters
console.log(name[0]); // S
console.log(name.at(-1)); // e


// Converts string into uppercase.
let str = "javascript";
console.log(str.toUpperCase()); // JAVASCRIPT


// Converts string into lowercase.
let language = "JAVASCRIPT";
console.log(language.toLowerCase()); // javascript


// Removes spaces from start and end.
let text = "  Hello World  ";
console.log(text.trim()); // Hello World


// Checks whether a string contains a value.
let skills = "JavaScript, React, Node.js";
console.log(skills.includes("React")); // true


// Returns first occurrence index.
// Returns -1 if not found.

let word = "JavaScript";
console.log(word.indexOf("a")); // 1
console.log(word.indexOf("z")); // -1


// Extracts a part of a string.
// Supports negative indexes.
let languageName = "JavaScript";
console.log(languageName.slice(0, 4)); // Java
console.log(languageName.slice(-6)); // Script


// Replaces first matching value.
let message = "Hello Shweta";
console.log(message.replace("Shweta", "World"));
// Hello World


// Replaces all matching values.
let str2 = "Java Java Java";
console.log(str2.replaceAll("Java", "JS"));
// JS JS JS


// Converts string into an array.
let fruits = "Apple,Banana,Mango";
console.log(fruits.split(","));
// ["Apple", "Banana", "Mango"]
let myName = "Shweta Shinde";
console.log(myName.split(""));
/*[
  'S', 'h', 'w', 'e',
  't', 'a', ' ', 'S',
  'h', 'i', 'n', 'd',
  'e'
]*/


// Returns character at specified index.
let name2 = "Shweta";
console.log(name2.charAt(0)); // S


// Checks starting characters.
console.log("JavaScript".startsWith("Java")); // true



// Checks ending characters.
console.log("JavaScript".endsWith("Script")); // true



// Joins two strings.
let first = "Shweta";
let last = "Shinde";
console.log(first.concat(" ", last));
// Shweta Shinde


// Repeats a string.
console.log("Hello ".repeat(3));
// Hello Hello Hello


// Used to insert variables inside strings.
let firstName = "Shweta";
let age = 30;
console.log(`My name is ${firstName} and age is ${age}`);


// Convverts in substring 
// Supports negative indexes.
let fullName = "Shweta Aniket Shinde";
const newName = fullName.substring(0, 6);
console.log(newName);
