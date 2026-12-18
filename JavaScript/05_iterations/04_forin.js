//For In loop


//Object
const obj1 = {
    js : 'javascript',
    jv : 'java',
    ts : 'typescript',
    rb: 'ruby'
}

for (const key in obj1){
    console.log(`${key} is shortcut for ${obj1[key]}`);
    
}

//Array

const arr1 = ['js', 'ts', 'jv', 'rb'];
for (const key in arr1){
    console.log(`${arr1[key]} index value is ${key}`);
    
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

for (const key in map){
    console.log(key);
    
}//map is not iterable