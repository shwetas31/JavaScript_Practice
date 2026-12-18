let str1 = 'Shweta Shinde';
let str2 = "";

for( let i = str1.length-1; i>=0; i--){
    // console.log(str1[i]);
    str2+=str1[i];
}
console.log(`Reverse of  ${str1} is the ${str2}`);

let str3 = str2.split("").reverse().join("");
console.log(`Reverse of  ${str2} is the ${str3}`);

let str4 = ""
for(let char of str3){
 str4 = char + str4;
}
console.log(`Reverse of  ${str3} is the ${str4}`);
