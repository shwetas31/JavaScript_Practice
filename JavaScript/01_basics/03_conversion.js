//Number

let score1 = 7;
console.log(typeof(score1));

let score2 = "ABC123";
console.log(typeof(score2));
let score2Number = Number(score2);
console.log(typeof(score2Number));
console.log("Value of Score 2 : ",score2Number); //NAN (Not a Number)



let score3 = null;
console.log(typeof(score3));
console.log("Vlaue of Score 3 : ",score3);
let score3Number = Number(score3);
console.log(typeof(score3Number));
console.log("Value of conversion of score 3 : ",score3Number);



let score4 = undefined;
console.log(typeof(score4));
console.log("Value of Score 4 : ",score4);
let score4Number = Number(score4);
console.log(typeof(score4Number));
console.log("Value of conversion of score 4 : ",score4Number);

let score5 = true; // For true==1, and false==0
console.log(typeof(score5));
let score5Number = Number(score5);
console.log(typeof(score5Number));
console.log("Value of conversion of score 5 : ",score5Number);



//Boolean

let score6 = 1;
let score6Boolean = Boolean(score6);
console.log(typeof(score6Boolean));
console.log("Value of conversion of Score 6 : ", score6Boolean);

let score7 = "";
let score7Boolean = Boolean(score7);
console.log(typeof(score7Boolean));
console.log("Value of conversion of Score 7 : ", score7Boolean);//false

let score8 = " ";
let score8Boolean = Boolean(score8);
console.log(typeof(score8Boolean));
console.log("Value of conversion of Score 8 : ", score8Boolean);//true


let score9 = "Shweta Shinde";
let score9Boolean = Boolean(score9);
console.log(typeof(score9Boolean));
console.log("Value of conversion of Score 9 : ", score9Boolean);//true


let score10 = undefined; // For null== false and undefined==false
let score10Boolean = Boolean(score10);
console.log(typeof(score10Boolean));
console.log("Value of conversion of Score 10 : ", score10Boolean);//true


//String 

let score11 = 123;
let score11String = String(score11);
console.log(typeof(score11String));
console.log("Value of conversion of Score 11 : ", score11String);


let score12 = true;
let score12String = String(score12);
console.log(typeof(score12String));
console.log("Value of conversion of Score 12 : ", score12String);


let score13 = undefined; // For null==null and undefined==undefined
let score13String = String(score13);
console.log(typeof(score13String));
console.log("Value of conversion of Score 13 : ", score13String);
