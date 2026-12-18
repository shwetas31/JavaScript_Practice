//For loop

for (let i = 0; i <= 10; i++) {
  const e = i;
  if (e == 5) {
    console.log("5 is best number");
  }
  console.log(i);
}


//Nested for loop 

for (let i = 0; i <= 10; i++) {
    // console.log("outer loop : ", i);
    // for (let j = 0; j <= 10; j++) {
    //     console.log(`inner loop value is  ${j} and outer loop value is ${i}`);
        
    // }
    
}


//Array for loop

let arr1 = ["Shweta", "Siddhi", "Sneha"];
console.log("Array Length ", arr1.length);

for (let i = 0; i < arr1.length; i++){
    const e = arr1[i];
    console.log(e);
    
}


//Break and Continue

for (let i = 1; i <= 20; i++ ){
    if(i == 5){
        console.log("5 value is detected");
        break;
    }
    console.log(`Value of i is ${i}`);
    
}


for (let i = 1; i <= 20; i++ ){
    if(i == 5){
        console.log("5 value is detected");
        continue;
    }
    console.log(`Value of i is ${i}`);
    
}