//Types of Error

// 1]. Syntax Error  = > Whwn thestructure of code is wrong

//1. let x =; //missing value
//2.if(true){     //missing closing bracket
//3. let  str = "Hello'  // Invalid quotes
//4.let new = 10; // Keyword 

// 2] . Runtime Error = > when the code is written correctly but fails while the programm is running

///a] Reference Err => Using a variable without declaration .

//1.console.log(studentName)

// //2.test()
// console.log(x);
// let x= 10;


// // b] . Type error =>
//     //1.
// let a = null;
// a(); //TypeError is not a function

// //2
// let str = "Hello"
// //str.reverse() //TypeError =>str.reverse  is not a function 

//c] RangeErr =>
// function rec(){
//     rec()
// }

// rec(); // RangeError: Maxium call stack size exceded

// let num = 5;
// console.log(num.toFixed(101)); // RangeError : toFixed() digits arguments must be 0 to 100.

//3] Logical Error  => code works correctly, but result/output is  wrong.


// //ex1
// let a =10;
// let b=20;
// let avg = a+b/2
// console.log(avg)

// //ex2 => printing 10 natural nums 
// for(let i=0; i<10; i++){
//     console.log(i)
//}

// 3. Reading Error Messages

// T => Type of error
// W => What went wrong
// W => Where the error/line no

// console.log("Hello)

// Try - Catch => lets you handle errors so programme does not stop completely.Catch

// //syntax =>
//     try{

//     }catch(error){

//     }
