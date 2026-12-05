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

// 3/12/2026

// console.log("Start");
// console.log("Hello)
// console.log("end")    

// try{
//     myfunc();
// }catch(err){
//     console.log("Something Went Wrong!")
//     console.log(err.stack);
//     console.log(err.name);
//     console.log(err.message)
// }
// console.log("end")

//Create one type of error and handle the error using try catch;

// let user = null ;
// console.log(user.name)
// try{
//     let value = null;
//     console.log(value.name);
// }catch(err){
//     console.log("Error Name =>",err.name,"Err Msg =>",err.message)
// }
// console.log("Hello");

// try{
//     let studentName;
//     console.log(studentName.toUpperCase())
// }catch(err){
//     console.log("you can't use toUpperCase method ")
// }

// try{
//     const data = null;
//     data.splce(1,0,22,23);
// }catch(err){
//     console.log(err.message)
// }

// try{
//     console.log(x);
//     console.log("Inside try");
// }catch(error){
//     console.log("Error Occured");
// }finally{
//     console.log("Finally still runs")
// }

// function greet(){
//     return ("Error ocurred")
// }try{
//     console.log(x);
//     return("Inside try");
// }catch (error) {
//     return("Error occured");
// }finally{
//     console.log("Code after try-catch")
// }
// console.log(greet())

try{
    console.log(studentName);
}catch(err){
    console.log(error)
}finally{
console.log("COdeafter try- Catch")
}

try{
    try{
    console.log(studentName);
    }catch(err){
    console.log(error)
    }

}catch(err){
    console.log(err.message)
}finally{
console.log("Codeafter try- Catch")
}