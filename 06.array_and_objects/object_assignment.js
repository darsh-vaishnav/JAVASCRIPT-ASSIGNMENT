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

// 5. Adding New Properties

//1.
let student = {
    name : "Darsh",
    age : 19
};

student .course = "CSE";
console.log(student);


//2.
let product = {
    name: "Vivo X500",
    price:119000
};
product["color"]="metallic black";
console.log(product);

//3.
let employee ={

};
employee.name = "Mayank";
employee.age = 19;
employee.deparment ="IT";
employee.email= "mayank@gmail.com"

//4.
const student = {
    name: "Ananya",
    age: 18
};

student.course = "CSE";
student["batch"] = "2025";

console.log(student);

//5.
let student = {
    name: "Darsh",
    age: 20
};
student.city = "Ahmedabad";
student.course = "Computer Science";
student["favorite subject"] = "Python";
student["phone number"] = 9876543210;

console.log(student);

//6. Updating Property Values

//1.
const student = {
    name: "David",
    age: 18,
    course: "CSE"
};

student.age = 19;

console.log(student);

//2.
const student = {
    name: "Darshit",
    age: 18,
    course: "CSE-AI"
};

student.age = 19;
student["name"] = "Darshit Dangar";

console.log(student);

//3.
let student = {
    name: "Darsh",
    age: 20,
    city: "Ahmedabad",
    course: "Python"
};

console.log("Before updating:");
console.log(student);

student.age = 21;
student.city = "Surat";

console.log("After updating:");
console.log(student);

//4.
let student = {
    name: "Darsh",
    age: 20
};

console.log("Before changing:");
console.log(student);
console.log(typeof student.age);

student.age = "Twenty";

console.log("After changing:");
console.log(student);
console.log(typeof student.age);

//5.
let student = {
    name: "Darsh",
    age: 20,
    city: "Ahmedabad"
};

console.log("Original Object:");
console.log(student);

let newName = prompt("Enter new name:");
let newAge = prompt("Enter new age:");
let newCity = prompt("Enter new city:");

student.name = newName;
student.age = Number(newAge);
student.city = newCity;

console.log("Updated Object:");
console.log(student);

// 7. Deleting Properties

//1.
const student = {
    name: "Sneha",
    age: 18,
    course: "CSE"
};

delete student.age;
console.log(student); 

//2.
const student = {
    name: "Sneha",
    age: 18,
    course: "CSE"
};

delete student.email;
console.log(student); 

//3.
const student = {
    name: "Sneha",
    age: 18,
    course: "CSE",
    email: "sneha@gmail.com"
};

delete student.age;
delete student.email;
console.log(student); 

//4.


//5.
let student = {
    name: "Darsh",
    age: 20,
    city: "Ahmedabad"
};
delete student.age;
console.log(student.age);
console.log(student);

//8. Objects Can Store Anything (including methods)

//1.
const course = {
    title: "JavaScript",
    duration: 30,
    topics: ["Basics", "Functions", "Scope", "Arrays"],
    instructor: {
        name: "Vikram",
        experience: 12
    },
    getInfo: function() {
        return this.title + " by " + this.instructor.name;
    }
};

console.log(course.getInfo());

//2.

const student = {
    name:"Darsh",
    age:19,
    course:"CSE",
    address:{
        city:"Gandhinagar",
        pincode:382421,
        state:"Gujarat"
    }
}
console.log(student.address.city)

//3.
const product = {
    name : "Vivo V70fe",
    price : 42599,
    colors : [" Pearl White", " Moonsoon Blue"],
    manufactured:{
        company:"Vivo",
        country:"China"
    }
};
console.log(product.colors[1]);
console.log(product.manufactured.company);
console.log(product.manufactured.country);
console.log(product)

//4.
let student = {
    name: "Darsh",
    age:17,
    Course:"CSE",
    getInfo: function() {
        return "My name is " + this.name + ", my age is " + this.age + " and I Study " + this.Course;
    }
};
console.log(student.getInfo());

//5.
let student = {
    name: "Darsh",
    age: 17,

    subjects: ["HTML", "CSS", "JavaScript"],

    address: {
        city: "Junagadh",
        state: "Gujarat"
    },

    display: function() {
        console.log("Student Information");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Subjects:", this.subjects);
        console.log("City:", this.address.city);
        console.log("State:", this.address.state);
    }
};

student.display();

// 9. Methods & the this Keyword

//1.
let student = {
    name:"Darsh",
  
    greet: function(){
    return "Hello, my name is " + this.name;
    }
}
console.log(student.greet());

//2.
const student = {
    name: "Kavya",
    marks: 90,
    greet: function() {
        return "Hello, " + this.name;
    }
};

console.log(student.greet());      // Hello, Kavya
console.log(student.getStatus());  // Kavya is doing great!

//3.
const student = {
    name: "Darsh",
    marks: 90,
    course: "CSE",
    greet: function() {
        return "Hello, my name is " + this.name + " and I my " + this.marks + " marks in " + this.course;
    },
    getDetails: function(){
        return "Name: " + this.name + ", Marks: " + this.marks + ", Course: " + this.course;
    }
};
console.log(student.getDetails());

//4.
const student = {
    name: "Darsh",
    marks: 90,
    course: "CSE",
    greet: function() {
        return "Hello, " + this.name;
    },
    getStatus: function() {
        if (this.marks >= 40) {
            return this.name + " is doing great!";
        }
        return this.name + " needs more practice.";
    }
};

//5.
let student = {
    firstName: "Darsh",
    lastName: "Vaishnav",
    age: 17,

    fullName: function() {
        return this.firstName + " " + this.lastName;
    },

    checkAdult: function() {
        if (this.age >= 18) {
            return "Adult";
        } else {
            return "Not an Adult";
        }
    }
};

console.log("Full Name:", student.fullName());
console.log("Adult Status:", student.checkAdult());

//10: Looping Through an Object

//1.
const student = {
    name: "Karan",
    age: 18,
    course: "CSE"
};

for (let key in student) {
    console.log(key + ":", student[key]);
}

//2.

// ==========================================
// SECTION 10: LOOPING THROUGH AN OBJECT
// ==========================================

let student = {
    name: "Darsh",
    age: 19,
    marks: 90,
    city: "Ahmedabad"
};

// 1. Print all keys
for (let key in student) {
    console.log(key);
}

// 2. Print all values
for (let key in student) {
    console.log(student[key]);
}

// 3. Print key and value
for (let key in student) {
    console.log(key + ": " + student[key]);
}

// 4. Count properties
let count = 0;

for (let key in student) {
    count++;
}
console.log("Total properties:", count);

// 5. Print only number values
for (let key in student) {
    if (typeof student[key] === "number") {
        console.log(key + ": " + student[key]);
    }
}


// ==========================================
// SECTION 11: NESTED OBJECTS
// ==========================================

// 1. Student with nested address
let studentAddress = {
    name: "Darsh",
    address: {
        city: "Ahmedabad",
        pincode: 380001
    }
};

// 2. Access city
console.log(studentAddress.address.city);

// 3. Company with address and employees
let company = {
    name: "Google",
    address: {
        city: "Mumbai",
        country: "India"
    },
    employees: ["Rahul", "Amit", "Priya"]
};

console.log(company);

// 4. Loop through nested object
for (let key in studentAddress.address) {
    console.log(key + ": " + studentAddress.address[key]);
}

// 5. Deeply nested object
let education = {
    college: {
        department: {
            subject: "JavaScript"
        }
    }
};

console.log(education.college.department.subject);


// SECTION 12: ARRAY OF OBJECTS

// 1. Three student objects
let students = [
    { name: "Darsh", marks: 90 },
    { name: "Rahul", marks: 85 },
    { name: "Amit", marks: 78 }
];

console.log(students[0].name);

// 2. Print name and marks
for (let i = 0; i < students.length; i++) {
    console.log(students[i].name, students[i].marks);
}

// 3. Product objects
let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Keyboard", price: 1000 }
];

for (let i = 0; i < products.length; i++) {
    console.log(products[i].name);
}

// 4. Find highest marks
let highest = students[0];

for (let i = 1; i < students.length; i++) {
    if (students[i].marks > highest.marks) {
        highest = students[i];
    }
}

console.log("Highest:", highest.name, highest.marks);

// 5. Average marks of five students
let fiveStudents = [
    { name: "Darsh", marks: 90 },
    { name: "Rahul", marks: 80 },
    { name: "Amit", marks: 70 },
    { name: "Priya", marks: 85 },
    { name: "Neha", marks: 95 }
];

let total = 0;

for (let i = 0; i < fiveStudents.length; i++) {
    total += fiveStudents[i].marks;
}

let average = total / fiveStudents.length;

console.log("Total:", total);
console.log("Average:", average);


// SECTION 13: OBJECTS VS ARRAYS


// 1. Object example: One student
let singleStudent = {
    name: "Darsh",
    age: 19,
    marks: 90
};

// 2. Array example: Multiple names
let studentNames = ["Darsh", "Rahul", "Amit"];

// 3. One book object and three books array
let book = {
    title: "JavaScript Basics",
    author: "John",
    price: 500
};

let books = [
    "Python Basics",
    "HTML Guide",
    "CSS Guide"
];

console.log(book);
console.log(books);

// 4. Difference:
// Object stores key-value pairs.
// Array stores multiple values using indexes.

// 5. One employee vs list of employees
let employee = {
    name: "Darsh",
    salary: 30000
};

let employees = [
    { name: "Darsh", salary: 30000 },
    { name: "Rahul", salary: 35000 }
];


// SECTION 14: CHECKING PROPERTIES & KEYS


let studentInfo = {
    name: "Darsh",
    age: 19,
    city: "Ahmedabad"
};

// 1. Check age property
console.log("age" in studentInfo);

// 2. Print all keys
console.log(Object.keys(studentInfo));

// 3. Print values and entries
console.log(Object.values(studentInfo));
console.log(Object.entries(studentInfo));

// 4. Print value only if property exists
if ("age" in studentInfo) {
    console.log(studentInfo.age);
} else {
    console.log("Not found");
}

// 5. Count properties
let propertyCount = Object.keys(studentInfo).length;

console.log("Properties:", propertyCount);



// SECTION 15: COMPLETE EXAMPLE


// 1. Student object with total method
let studentResult = {
    name: "Darsh",
    scores: [80, 90, 85],

    getTotal: function () {
        let total = 0;

        for (let i = 0; i < this.scores.length; i++) {
            total += this.scores[i];
        }

        return total;
    }
};

console.log(studentResult.getTotal());

// 2. Average for any number of scores
let averageStudent = {
    scores: [80, 90, 85, 95],

    getAverage: function () {
        let total = 0;

        for (let i = 0; i < this.scores.length; i++) {
            total += this.scores[i];
        }

        return total / this.scores.length;
    }
};

console.log(averageStudent.getAverage());

// 3. Return total and average
let result = {
    scores: [80, 90, 85],

    getResult: function () {
        let total = 0;

        for (let i = 0; i < this.scores.length; i++) {
            total += this.scores[i];
        }

        return {
            total: total,
            average: total / this.scores.length
        };
    }
};

console.log(result.getResult());

// 4. Find highest score using this
let highestStudent = {
    scores: [80, 95, 75, 90],

    getHighest: function () {
        let highest = this.scores[0];

        for (let i = 1; i < this.scores.length; i++) {
            if (this.scores[i] > highest) {
                highest = this.scores[i];
            }
        }

        return highest;
    }
};

console.log(highestStudent.getHighest());

// 5. Average and grade methods
let gradeStudent = {
    name: "Darsh",
    scores: [90, 85, 95],

    getAverage: function () {
        let total = 0;

        for (let i = 0; i < this.scores.length; i++) {
            total += this.scores[i];
        }

        return total / this.scores.length;
    },

    getGrade: function () {
        let average = this.getAverage();

        if (average >= 90) {
            return "A";
        } else if (average >= 75) {
            return "B";
        } else {
            return "C";
        }
    }
};

console.log("Name:", gradeStudent.name);
console.log("Average:", gradeStudent.getAverage());
console.log("Grade:", gradeStudent.getGrade());

// 16: COMMON MISTAKES


// 1. Variable key access
let person = {
    name: "Darsh",
    age: 19
};

let key = "name";

// Wrong
console.log(person.key); // undefined

// Correct
console.log(person[key]); // Darsh

// 2. Property containing a space
let personDetails = {
    "full name": "Darsh Vaishnav"
};

console.log(personDetails["full name"]);

// 3. Object property order
// Access properties using their keys.
// Do not depend on their position.

let details = {
    name: "Darsh",
    age: 19,
    city: "Ahmedabad"
};

console.log(details.name);

// 4. Incorrect and correct use of this
let personInfo = {
    name: "Darsh",

    showName: function () {
        // Wrong: console.log(name);
        // Correct:
        console.log(this.name);
    }
};

personInfo.showName();

// 5. Three common object mistakes and fixes

let finalStudent = {
    name: "Darsh",
    age: 19,
    "full name": "Darsh Vaishnav"
};

// Mistake 1: Wrong spaced property access
// Wrong: finalStudent.full name
console.log(finalStudent["full name"]);

// Mistake 2: Wrong variable key access
let property = "name";
// Wrong: finalStudent.property
console.log(finalStudent[property]);

// Mistake 3: Wrong this usage
// Wrong: console.log(age);

finalStudent.showAge = function () {
    console.log(this.age);
};

finalStudent.showAge();

