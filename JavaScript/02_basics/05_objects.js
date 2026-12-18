// An object created using new Object() or Object.create(Singleton)
const user1 = {} //Using object literal syntax (Non_singleton object)

user1.id = 101;
user1.name = "Shhweta";
user1.age = 30;
user1.email = 'tambeshweta@gmail.com'
console.log(user1);


const user2 = {
    id : 102,
    name : "Shweta",
    age : 30,
    email : 'shwetatambe@gmail.com',
    fullName : {
        beforeMarriage : {
            firstName : "Shweta",
            middleName : "Ganpat",
            surName : "Tambe",
            name : "Shweta Ganpat Tambe"
        },
        afterMarriage : {
            firstName : "Shweta",
            middleName : "Aniket",
            surName : "Shinde",
            name : "Shweta Aniket Shinde"
        }
    }
}
console.log(user2.fullName.beforeMarriage.name);

const user3 = { 1 : 'a', 2 : 'b', 3 : 'c'};
const user4 = { 4 : 'd', 5 : 'e', 6 : 'f'};

 const user5 = {user3, user4};
 console.log(user5); // It will return object inside object



const user6 = Object.assign({}, user3, user4); 
console.log(user6); // It will only take all key& value pair and merge it
/* First parameter is the target object.
Remaining parameters are source objects.
Copies properties from source objects into target. */


const user7 = {...user3, ...user4}; //spread opertaor
console.log(user7); //Combines properties into one object.

const user8 = [
    {
        id : 101,
        name : "Shweta Shinde"

    },
    {
        id : 102,
        name : "Shweta Tambe"
        
    },
    {
        id : 103,
        name : "Sneha Tambe"
        
    },
    {
        id : 104,
        name : "Siddhi Tambe"
        
    }
]
console.log(user8[3].name); 
console.log(Object.keys(user8)); //Returns an array containing all enumerable own keys
console.log(Object.values(user8)); //Returns an array containing all enumerable own values.
console.log(Object.entries(user8));//Converts object properties into key-value pair arrays.
console.log(user8[0].hasOwnProperty("id"));
console.log(Object.hasOwn(user8[0], "id"));



const arr1 = [
     ["name", "Shweta"],
    ["age", 30],
    ["profile", "Developer"]
]

const user9 = Object.fromEntries(arr1);
console.log(user9);

