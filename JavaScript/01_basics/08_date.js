let date1 = new Date();
console.log(date1);//2026-11-18T11:46:36.923Z
console.log(date1.toString());//Wed Nov 18 2026 17:18:52 GMT+0530 (India Standard Time)
console.log(date1.toDateString());//Wed Nov 18 2026
console.log(date1.toISOString());//2026-11-18T11:48:52.263Z
console.log(date1.toLocaleString());//18/11/2026, 5:18:52 pm
console.log(date1.toLocaleDateString());//18/11/2026
console.log(date1.toJSON());//2026-11-18T11:48:52.263Z


console.log(typeof(date1));

let date2 = new Date(2026, 10, 18);
console.log(date2.toLocaleString());//18/11/2026, 12:00:00 am

let date3 = new Date(2026, 10, 18, 5, 22);
console.log(date3.toLocaleString());//18/11/2026, 5:22:00 am

let date4 = new Date("2026-11-18");
console.log(date4.toLocaleString());//18/11/2026, 5:30:00 am

let dateTime1 = Date.now();

console.log(dateTime1);//1795003186016
console.log(date4.getTime());//1795003186016
console.log(Date.now());//Current Date
let date = new Date();
console.log(date.getTime());//Converts in timestamp
let timestamp = Date.now();
console.log(new Date(timestamp));//Converts timestamp into date
console.log(date.getFullYear());//Current Year
console.log(date.getMonth());//Month
console.log(date.getDate());//Date
console.log(date.getDay());//Day
console.log(date.getHours());//Hours
