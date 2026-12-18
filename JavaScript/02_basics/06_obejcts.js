const course = {
    name : "JavaScript",
    price : 999,
    duration : "Month",
    syllabus : ["basic", "advance"]
}
console.log(course.syllabus[1]);

//De-structure object
const {syllabus} = course;
console.log(syllabus);

const {syllabus : topic} = course;
console.log(topic);


//Nested Object Destructuring

const user = {
    name: "Shweta",
    address: {
        city: "Mumbai",
        state: "Maharashtra"
    }
};

const {
    address: { city, state }
} = user;

console.log(city);
console.log(state);

const {
    name: userName,
    price: coursePrice
} = course;

console.log(userName);
console.log(coursePrice);

//Rest Operator

const employee = {
    id: 101,
    name: "Shweta",
    age: 30,
    profile: "Developer"
};

const { id, ...remainingDetails } = employee; // Collects remaining properties into a new object.

console.log(id);
console.log(remainingDetails);