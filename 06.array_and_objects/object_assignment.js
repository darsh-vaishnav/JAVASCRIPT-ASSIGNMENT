// // Section 1: What Is an Object?

// //1.
// const book ={
//     title:"Indian Constitution",
//     author:"Dr B.R Ambedkar",
//     pages:"1500"
// };
//console.log(book)

// //2.
// const students ={
//     name:"Darsh Vaishnav",
//     age:19,
//     isStudent:true
// };
//console.log(students)

// //3.
// const person = {
//     name:"Darsh Vaishnav",
//     age:19,
//     hobbies:["reading","photography"],
//     adress : {
//         city:"Kalol",
//         pincode:110012
//     }
// };
//console.log(person)

// //4.
// const product = {
//     name : "Darsh vaishnav",
//     age:19,
//     isStudent:true,
//     hobbies:["singing","Photography"],
//     adress : {
//         city:"Kalol",
//         pincode:110012
//     },
//     greet : function(){
//         return"Hello. " + this.name
//     }

// };
//console.log(product)

// //5.
// const student ={
//     name:"Darsh Vaishanv",
//     age: 19,
//     greet :function(){
//         return"Hello. " + this.name
//     }
// };
//console.log(student)

// Section 2: Why Do We Need Objects?

// //1.
// const student = {
//     name: "Rahul",
//     age: 20,
//     city: "Delhi"
// };
// console.log(student)

// //2.
// const product = {
//     name:"Vivo V70 fe",
//     price: 42599 ,
//     availability: "Monsoon Blue"
// };
// console.log(product)

//3.
//  an object is better than using many separate variables because the object can create and store many variables at time and is usefull to to arrange the details of that particular object so it is better than using the multiple variable .

// //4.
// let student = {
//     name: "Darsh",
//     age: 19,
//     course: "Computer Science",
//     rollNo: 101
// };
// console.log(student);

// let book = {
//     title: "JavaScript Basics",
//     author: "John",
//     price: 450,
//     pages: 250
// };
// console.log(book)

// //5.
// let car ={
//     model:"Harrier",
//     brand:"Tata",
//     yearOfManufacturing: 2025,
//     tyre:{
//         model:"Mochelin Gt grip",
//         height: 14
//     },
//     body:["Rear bumper","Front bumper"]
// };

// console.log(car)

// Section 3: Creating Objec

//1.
// const student ={
//     name:"Darsh Vaishnav",
//     age:19,
//     marks:95
// };
// console.log(student)

//2.

// const student = new Object();
// student.name ="Darsh Vaishnav";
// student.age = 19;
// student.marks = 96;

// console.log(student)

// //3.
// function Car(brand,model) {
//     this.brand = brand ;
//     this.model = model;
// }
// const car1 = new Car("Tata","Harrier");
// const car2 = new Car("Mahindra","Thar")

// console.log(car1);
// console.log(car2);

//4.
// const employee ={
//     name:"Rahul Verma",
//     id : 293903 ,
//     department:"Media Managment",
//     contact : 9000090000,
//     age :27,
//     email:"rahulverma@gmail.com"
// }
// console.log(employee);

// function Employee(name ,id ,department,contact,age,email) {
//     this.name = name;
//     this.id = id ;
//     this.department = department ;
//     this.contact =contact;
//     this.age = age ;
//     this.email = email 
// }
// const employee =new Employee("Dev Patel",112342,"Chemical",9394997873,27,"devkachhadiya@gmail.com")
// console.log(employee)

// //5.
// function student (name,age,grade){
//     this.name = name ;
//     this.age = age ;
//     this.grade = grade 
// }
// const student1 = new student("Dev Patel",18,98);
// const student2 = new student("Darsh Patel",19,94);
// const student3 = new student("Darshit Patel",17,96);

// console.log(student1);
// console.log(student2);
// console.log(student3);

// Section 4: Accessing Object Properties

// //1.
// let book = {
//     title: "JavaScript Basics",
//     author: "John",
//     pages: 250
// };

// console.log(book);

// //2.
// let product = {
//     name: "Laptop",
//     price: 50000,
//     available: true
// };

// console.log(product);

// // 3.
// let student = {
//     name: "Darsh",
//     age: 19,
//     city: "Ahmedabad"
// };

// let key = "name";

// console.log(student[key]); 

// //4.
// let student = {
//     name: "Darsh",
//     age: 19,
//     city: "Ahmedabad",
//     course: "BCA",
//     college: "Swarrnim"
// };

// console.log(student.name);
// console.log(student.age);
// console.log(student.city);
// console.log(student.course);
// console.log(student.college);

// console.log(student["name"]);
// console.log(student["age"]);
// console.log(student["city"]);
// console.log(student["course"]);
// console.log(student["college"]);

// //5.
// let student = {
//     name: "Darsh",
//     age: 19,
//     city: "Ahmedabad"
// };

// let key = "name";

// console.log(student[key]);    
// console.log(student.key);    