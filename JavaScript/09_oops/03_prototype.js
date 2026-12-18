let name1 = "Shweta                ";

console.log(name1.trueLength);


let arr1 = ['thor', 'spiderman', 'hulk'];

let arr2 = {
    thor: "hammer",
    spiderman: "sling",
    hulk: "punch",

    getSpidy: function(){
            console.log(`Spidy power is ${this.spiderman}`);
            
    }
}

Object.prototype.shweta = function(){//We access here top level hirarchy and added shweta in that
    console.log(`Shweta is there in all objects..`);
    
}
// arr2.shweta();
arr1.shweta();

Array.prototype.heyShweta = function(){
    console.log(`Shweta says hello`);
    
}
arr1.heyShweta();
// arr2.heyShweta();


const user = {
    name : "Shweta",
    email : "Shweta@gmail.com"
}
const arr3 = {
    makeVideo: true
}

const teachingSupport = {
    isAvailable : false
}
const TASupport = {
    makeAssignment : 'JS Assignment',
    fullTime : true,
    __prpto__: teachingSupport,
}

arr3.__prpto__ = user;



Object.setPrototypeOf(teachingSupport, arr3);

let arr4 = "Shweta Shinde                          "
String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length is : ${this.trim().length}`);
    
    
}


arr4.trueLength();
"SiddhiTambe     ".trueLength()