// let arr =[4,6,7,8,9];
// let slicedArr=arr.slice(1,4);
// console.log(slicedArr);
// console.log(arr);


// let arr=[5,10,15,20,25,30]
// console.log(arr.slice(2,6));
//     // console.log(arr);


// let num =[10,20,30,40];
// console.log(num.push(5));
// console.log(num);

// console.log(num.unshift(0));
// console.log(num);

// let vowels =["v","a","e","i","o","u","z"];
// console.log(vowels.pop());
// console.log(vowels.shift());
// console.log(vowels);


// let festivals =["Holi","Diwali","Navratri","Ganesh Chaturthi"];
// festivals.splice(2,1,"Chath Puja","Sankranti");
// console.log(festivals)


// let arr =[1,2,3,4,5];
// arr.splice(1,2,100);
// console.log(arr)

// let arr =["Anil","Shubhash","Santosh","Anand"];
// let newStr=arr.join("---");
// console.log(newStr);

// let arr =["Jawan","Bahubali","KGF","RRR"];
// let str=arr.toString()
// console.log(str)

// let nums =[2,3,7,11,13,17];
// console.log(nums.indexOf(11))
// console.log(nums.indexOf(19))

// let name = ["Anil","Akash","Santosh","Mansukh","Aryan"];
// let index = name.indexOf("Santosh");
// console.log(index);


// let arr = [2,3,4,5,6];
// arr.fill(0,1,4)
// console.log(arr)
// let arr1 = new Array(10).fill(0);
// console.log(arr1)

// let arr = [1,2,3,4,5,6];
// arr.fill(10);
// console.log(arr)

// let arr =[1,2,3,4,5,6];
// arr.fill(10,3,5);
// console.log(arr);

// var marks =[85, 92, 78, 96, 88];
// marks.sort();
// console.log(marks);
// let topMarks = marks.slice(marks.length -2);
// console.log(topMarks);
// console.log(marks.slice(marks.length -2 ));
// // marks.unshift(97);
// // console.log(marks);
// // marks.sort();
// // console.log(marks);

// let student ={
//     name:"Anil",
//     age:19,
//     isStudent:true,
//     marks:[89,98,90],
//     address:{
//         houseNo:123,
//         streetName:"Kalol Road",
//         city:"Kalol",
//         pin:387221
//     },
//     greet :function(){
//         return "Hello"
//     }
// }

// let book = {
//     title : "The United Nation",
//     author:"Lal bahdur",
// }

// let employee ={
//     name:"ALex",
//     id:"KCE1344",
//     department: "CSE"
// }
// console.log(employee);
// console.log(employee.department);
 
// a .  Object Literal (most common and recommended)

// let product ={
//     name:"Samsung Galaxy",
//     price: 25000,
//     yearOfManufacturing:2025
// }

// //b.Using new Object()
// let student = new Object();
// console.log(student)
// student.name ="Arjun";
// student.age =21;
// student.marks = 98;
// console.log(student)

// //c . Constructor Function
// function constructer(name, age, marks) {
//     this.name = name;
//     this.age = age;
//     this.marks = marks;
// }

// const student1 = new constructer("Priya", 18, 90);

// console.log(student1);

// // ex2
// function Car(brand,model,year){
//     this.brand = brand;
//     this.model = model;
//     this.yearOfPublish = year;
// }
// let Hyundai = new Car("Hyundai","Aura",2020);
// let Tata = new Car("Tata","Safari","2021")
// console.log(Hyundai);
// console.log(Tata)


// // 23-11-26


// let person = {
//     name : "William",
//     age : 21,
//     email : "willi@gmail.com"
// }
// console.log(person.name);
// console.log(person.age);
// console.log(person.email)



// let person = {
//     username : "William123",
//     "firstname":"Prince",
//     "lastname":"William",
//     age : 22,
//     "email addresss" : "william123@gmail.com"
// }
// console.log(person["username"])
// console.log(person["firstname"])
 


// let person ={
//     name : "price",
//     age: 21 ,
// };
// person.email ="prince123@gmail.com"
// person["Phone number"] = 9852145645
// person.hobbies = ["Playing", "Drawing","Gardening"]
// person.address = {
//     city : "Kalol",
//     pin : 320321
// }
// person.greet =function(){
//     console.log("Hello")
// }
// console.log(person)



// let person ={
//    name : "Abhijit",
//    age : 23 ,
//    city : "Mumbai",
//    "full name" :"Abhijit rana"
// // };
// person["full name"] = "Amit rana"
// console.log(person)



// let student = {
//     name : "Darsh",
//     age :19,
//     course : "CSE"
// }
// student.name = "Darshit"
// console.log(student)
// student.name = "Dax"
// console.log(student)
// student.course = "Electrical"
// console.log(student.course)
// delete student.course;
// delete student.username;
// delete student["Enrollement Number"]
// console.log(student)


// let student = {
//     name : "Mayank",
//     age : 23,
//     course : "CSE"
// }
// delete student.course;
// console.log(student)

//24/11/26

// let person = {
//     name: "Albert",
//     age : 22,
//     hobbies : ["Playing","singing"],
//     address : {
//         city : "Delhi",
//         pin :415212
//     },
//     greet : function(){
//         return "Hello , I am " + this.name;
//     }
// }
// console.log(person.greet());
// console.log(person.name);
// console.log(person.age);
// console.log(person.hobbies);
// console.log(person.address.city);
// console.log(pesrson.address.pin);



// let product ={
//     name:"vivo v70 fe",
//     availableColour:[
//         "Moonsoon Blue",
//         "Glowing pink",
//         "Seltora Green",
//         "Crimsom Brown"
//     ],
// manufacturer: {
//     name:"Vivo Global limited",
//     country: "Japan"
//     },
// getDetails: function(){
//     return "This is a " + this.name + " product, manufactured by"+this.manufacturer.name
//     }
// }
// console.log(product.getDetails())


// let course = {
//     title: "Javascript",
//     duration : 30 ,
//     getInfo : function(){
//         return "This is a "+this.title+" session"
//     }
// }
// console.log(course.getInfo())


// let person = {
//     firstName: "Darsh",
//     lastName: " Vaishnav",
//     getFullName: function(){
//         return this.firstName+ this.lastName;
//     },
//     isAdult: function(){
//         if(this.age>=18){
//             return true;
//         }else{
//             return false
//         }

//     }
// }
// console.log(person.getFullName());
// console.log(person.isAdult())

// 10 . Looping Through an Object

// let student ={
//     name : "Darsh",
//     age : 19 ,
//     collage : "CG X SU"
// }

// for (const key in student){
//     console.log(key,"=>",student[key])
// }


// let student = {
//     name : "Darsh" ,
//     age : 19 ,
//     degree : "CSE AI",
//     section : "A"
// }
// for (const key in student){
//     console.log(student[key])
// }

// let student = {
//     name : "Aditya",
//     age : 25,
//     marks : {
//         JavaScript : 95 ,
//         Python : 98 ,
//         Github : 85 ,     
//     }
// }
// // console.log(studney.marks.Python)
// for(const key in student.marks){
//     console.log(key,"=>",student.marks[key])
// }

// let company = {
//     name:"Coding Gita",
//     address:{
//         city : "Kalol",
//         pincode : 362001
//     },
//     employee : [Yash , Mayank , Lavya]
// }


// 25/11/26

// //1. Array of objects => Object inside an array ;
 
// //const data = [{},{},{}]

// const games = [
//     {name:"GTA 6", genre: "Action", rating:9.5},
//     {name:"FIFA", genre: "Sports", rating:9.2},
//     {name:"THE LAST OF US", genre: "Adventure", rating:9.7}
// ];

// // console.log(games[2].name);
// // console.log(games[2].genre);
// for (let i=0; i<games.length; i++){
//     console.log("Name of The Game =>", games[i].name);
//     console.log("Genre of The Game =>", games[i].genre);
//     console.log("Ratimg of The Game =>", games[i].rating);
//     console.log("-----------------------------------------")
// }

// const product = [
//     {name:"vivo x300", price:90000},
//     {name:"vivo x300 pro", price:130000},
//     {name:"vivo x300 ultra", price:170000},
//     {name:"vivo x300 fe", price:85000}
// ]
// for (let i=0; i<product.length;i++){
//     console.log(product[i].name);
//     console.log(product[i].price)
// }


// const students = [
//     {name:"Ritvik",marks:98},
//     {name:"Ayush", marks:99},
//     {name:"Sarthak", marks:78}
// ]
// let highest =0;
// let topper = "";
// for (let i=0; i<students.length;i++){
//     if(students[i].marks>highest){
//         highest = students[i].marks;
//         topper = students[i].marks;
//     }
// }
// console.log(topper)

//13. Object and arrays

// const arr = [1,2,3]

//2.Acess of an le =>


// //obj => via ket(using dot or bracket notation);
// const obj = {
//     name = "adarsh"
// }
// obj.name or obj["name"] => accessing value using Key
// //arr => via index ;
// const arr = [1,2,3]
// //arr[2] => accessing element using index

// //3.Best for =>
    //obj => to store an entity (book, student , product , employee)
// const student = {
//     name:"Anita",age:23
// }


// const book = [
//     {name:"", price:90000},
//     {name:"vivo x300 pro", price:130000},
//     {name:"vivo x300 ultra", price:170000},
//     {name:"vivo x300 fe", price:85000}
// ]
// for (let i=0; i<product.length;i++){
//     console.log(product[i].name);
//     console.log(product[i].price)
// }
// const students = {
//     name: "Aryan",
//     age : 25,
//     college : "Su"
// }
// //console.log("Collage"in student); // true
// console.log("Collage" in student)
// console.log("course"in student)

// let keys = Object.keys(student);
// console.log(keys);

// 26/11/26

// let studentProfile ={
//     name:"Darsh",
//     age:19,
//     marks:[90,94,96],
//     getAverage(){
//         let total = 0;
//         for(let i =0; i<this.marks.length; i++){
//             total+=this.marks[i]
//         }
//         let avg = total/3;
//         return avg;
//     }
// }
// console.log(studentProfile.getAverage())

// let studentProfile ={
//     name:"Darsh",
//     age:19,
//     marks:[90,94,96],
//     getAverage(){
//         let total = 0;
//         for(let i =0; i<this.marks.length; i++){
//             total+=this.marks[i]
//         }
//         let avg = total/this.marks.length;
//         return avg;
//     }
// }
// console.log(studentProfile.getAverage())

// //1.using dot notation with variable
// let data = {
//     name: "Aniket "
// }
// let key = "name";
// console.log(data[key])

// //2. Forgotting quotes around string keys that contain spaces
// let details={
//     "first name":"Chirag"
// }
// console.log(details["first name"])

// //3. Relying on the order of properties ;
// const menu = {
//     10:"Pizza",
//     2:"Coffee",
//     name: "codinggita Cafe"
// }
// let keyArr = object.keys(menu);
// console.log(keyArr);

// //4. Confusing Objects with arrays;

// const data = [
//     {city:"Ahemdabad",temp:[35,40,39]},
//     {city:"Delhi",temp:[25,33,22]}
// ]
// console.log(data.temp[0])   //Err;

// 5. Forgetting that this refers to the object that owns the method

// const profile ={
//     name : "Darsh",
//     greet(){
//         return "Hello. I am,"+this.name;
//     }
// }
// console.log(profile)



// const student = {
//     name:"Darshit",

// }
// let detachedGreet = student.greet ;
// console.log(detachedGreet()) // undefined


// Create an array of 5 student objects containing name and marks. Print names and marks using a loop.

// Array of 5 student objects
// let students = [
//     { name: "Darsh", marks: 85 },
//     { name: "Mohit", marks: 90 },
//     { name: "Krish", marks: 78 },
//     { name: "Tarang", marks: 88 },
//     { name: "Rahul", marks: 92 }
// ];

// for (let i = 0; i < students.length; i++) {
//     students[i].address ={
//         city:"Ahmedabad",
//         pin:432543
//     }
// }
// console.log(students)    

// Create a course object with name, duration, topics (array), and instructor (object). Print the instructor’s name.

// let course = {
//     name:"CSE",
//     duration:4,
//     topic:["python","java","html"],
//     instructor:{
//         name: "Mayank",
//         experience : "3 Years"
//     }
// }
// console.log(course.instructor.name)

//1. primitive Data type:
// 2. Non prmitive datatype(Reference data type)

// 1. Object is Ref DT => (Non primitve data type)

    
// let a =10;
// let b =a;
// b =20
// console.log(b);
// console.log(a);


// let a ={
//     name:"Suyash"
// }
// let b=a;
// b.name = "suyog"
// console.log(b);
// console.log(a);

// primitive Types => hold a single value 

//call by value & Call by reference =>

// function greet(name){
//     name="Abhijeet"
// }    
// let user = "Akash";
// greet(user);
// console.log(user);

// function greet(profile){   // Call by reference 
//     profile.name = "abhijeet";
// }

// let person = {
//     name :"Akshay"
// }
// greet(person)
// console.log(user);

// // Mutable => can modify the data in-place; example => objects , arrays;
// // Immutable => can modify the data in - place ; ex => string , number , boolean , ...

// let str = "Hello";
// str[0]="h"
// console.log(str);

// let arr = ["H","e","l","l","o"];
// arr[0]="h";
// console.log(arr.join(""))

// let obj = {
//     name: "CodingGita"

// }
// obj.name = "CodingGita"   // mutable
// console.log(obj)

// let str = "Hello";
// let newstr = "h"+str.slice(1);
// console.log(newstr);

// let pet = "cat";
// let loud =pet.toUpperCase();
// console.log(loud);


// immutable => solid Rock ;
// mutable => rubber 

// We can make the array & object immutable;


// # trap  = >
// const obj = {
//     name :"abc"
// }
// obj.name = "xyz";
// console.log(obj); // object  are mutable ,const does not make 
// obj = {
//     name:"xyz"
// }
// console.log(obj);

// let s1 = {
//     name: "Akshit",
//     age :22
// }
// Object.freeze(s1);
// s1.age =25;
// delete s1 ["name"]
// console.log(s1)

// let nums = [10,20,30];
// Object.freeze(nums);
// nums.push(40);
// nums[1]=22
// console.log(nums)


// const  person = {
//     name: "Edward",
//     age :23,
//     country : "UK",
//     greet(){
//         return "Hello"+this.name
//     }
// };
// console.log(Object.hasOwn(person,"age"));
// console.log(Object.hasOwn(person,"city"));


// let obj1 = {
//     name:
// }

// 5. Copying array and object

// const a = {
//     name : "Ram"
// }
// const b = {}
// b.name ="sham"
// console.log(a,b);
// //const b = a;

// const b =Object.assign({},a)
// b.name = "sham"
// console.log(a,b)


// const a = {
//     name : "Ram"
// }
// const b = (...a)
// b.name ="sham"
// console.log(a,b);

// const arr1 = ["Lavya","Tarang","Mayank"]
// const arr2 =arr1;
// arr2[1]="Mayur"
// console.log(arr1)

// // A . usingslice:
// const arr2 = arr1;
// arr2[1]="Mayur";
// console.log(arr1,arr2);

// // b .spread operator
// const arr2 = [...arr1];
// arr[1]="Mayuresh";
// console.log(arr1,arr2)

// //c.
// for(const)

// var person = {
//     name:"Ravi",
//     age:19,
//     city:"Junagadh"
// };
// // above example is json formate
// {
//     "name"= "Ravi"
//     "age" = "19"
//     "city" = "Juagadh",
//     "address":null,
//     "marks"=[98,90,95],
//     "isEligibleForExam": true,
//     "collage" = (
//         "name":"Jetc",
//         "university"= "Ju"

//     )

// }

// let jsonData = '{"name":"Snehal","marks":"97}'
// let student = JSON.parse(jsonData)
// console.log(jsonData,student);

// const profile1 = {
//     name:"Shailesh",
//     age:23,
//     address:{
//         city:"Banglore",
//         pin:123442
//     }
// }

// const profile2 = {...profile1};
// profile2.name = "Shailendr";
// profile2.address.city = "Gandhinagar";
// console.log(profile1);

// A deep copy creates a completely independent copy of all shallow copy


// const profile1 = {
//     name:"Shailesh",
//     age:23,
//     address:{
//         city:"Banglore",
//         pin:123442
//     }
// }

// const profile2 = JSON.parse(JSON.stringify(profile1));
// profile2.address.city = "Gandhinagar";
// console.log(profile1);

// const profile = {
//     username: "Darsh1980",
//     email: "anad@gmail.com",
//     address:
//     {
//         city:"Ahemdabad",
//         "pin code" : 234563
//     },
//     authication:{
//         registeredAt: "2nd January 2025",
//         loggedIn : "19th August 2026 "
//     }
// };
// console.log(profile.address.city)
// console.log(profile["address"])

// //2. Updating Nested Properties
// profile.address.city = "Surat";
// //3. Adding Nested Properties
// profile.address.state = "Gujarat";
// //4. Deleting Nested Properties
// delete profile.address["pin code"];
// console.log(profile)
// //traversing nested properties
// for(const key in profile.address){
//     console.log(key,"=>",profile.address[key])
// }
// for (const ikey in profile.authication){
//     console.log(ikey,"=>",profile.authication[ikey])
// }

// // searching nested properties
// if("state" in profile.address){
//     console.log("State property exists")
// }else{
//     console.log("State property does not exist")
// }   

const cart = [
    {name: "Iphone 17" , price: 55000},
    {name: "PS5" , price: 60000},
    {name: "MacBook Pro" , price: 75000},
]
cart.splice(1,1);
let query = "Iphone 17";
let requiredProduct = null;
for (let i=0; i<cart.length;i++){
    if(cart[i].name === query){
        requiredProduct = cart[i];
        break;
    }
}

//7.filtering an array of objects
let lowest =55000;
let highest =  75000;
for (let i=0; i<cart.length;i++){
    if(cart[i].price >= 55000 && cart[i].price <= 75000){
        filteredProducts.push(cart[i]);
    }
}
console.log(filteredProducts);
//8.sorting
cart.sort((a,b)=>a.price-b.price);
console.log(cart);

const student = [
    {name: "A", marks: 85},
    {name: "B", marks: 90},
    {name: "C", marks: 78},
    {name: "D", marks: 88},
]
let sortedStudents1 = [...student].sort(function(a,b){
    return a.marks - b.marks;
})
console.log(sortedStudents1);    
let sortedStudents2 = [...student].sort(function(a,b){
    return b.marks - a.marks;
})
console.log(sortedStudents2);                                               

var course = {
    name: "Full Stack",
    topics : ["HTML", "CSS","Javascript","python"]
};
console.log(course.topics[2])

let institute = {

    name :"SU",
    dept : {
        name : "CSE",
        students: [
            {name:"Akash" , marks:85 , rollNo: 19},
            {name:"Ayush" , marks:95 , rollNo: 9},
            {name:"Ashish" , marks:80 , rollNo: 29},
        ]
    }
}
console.log(institute.dept.students[1].marks);
for (let i=0 ; i <=institute.dept.students.length-1; i++){
    let Studentobj = institute.dept.students[i];
    console.log(Studentobj)
}

