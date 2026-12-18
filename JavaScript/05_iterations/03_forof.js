// For of

const arr1 = [1, 2, 3, 4, 5, 6];

for(const num of arr1){
    console.log(num);
    
}

const greet = 'Shweta Aniket Shinde';
for(const value of greet){
    console.log(value);    
}


//Map
const map = new Map();
map.set('IN',"INDIA");
map.set('US',"United State");
map.set('UK',"United Kingdom");
map.set('CH',"CHINA");
map.set('JN',"JAPAN");
map.set('IN',"INDIA");//Duplicate entry not allowed

console.log(map);

// for( const key of map){
//     console.log(key);
   
// }

for( const [key, value] of map){
    // console.log(key);
    console.log(value);    
   
}

//Object

// const obj1 = {
//     "game1" : "NFS",
//     "game2" : "LUDO",
// }
// for (const [key, value ] of obj1){
//     console.log(value);
    
// }//Using for of we can not iterate object 