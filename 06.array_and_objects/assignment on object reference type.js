//1. Primitive Types vs Reference Types
//1.
var a = 10;
var b = a;

b = 20;

console.log(a); 
console.log(b); 

//2.
var name1 = "Darsh";
var name2 = name1;

name2 = "Rahul";

console.log(name1);
console.log(name2); 

//3.
var x = true;
var y = x;

y = false;

console.log(x);
console.log(y); 

//4.
var num1 = 100;
var num2 = num1;

num2 = 200;

console.log(num1);
console.log(num2);

//2. Objects Are Stored by Reference
//1.
var student1 = {
    name:"Darsh Vaishnav",
    age:18
};
var student = student1
console.log(student1);
console.log(student);
//Both student1 and student2 hold a reference to the same object in memory, not two separate objects.

//2.
var product = {
    name:"Vivo v70 fe",
    company:"Vivo",
    color:"Moonsoon Blue"
}
var product1 = product;
var product2 = product1;

product2.color = "Galaxy Blue";
console.log(product)

//3.
var student = { 
    name: "Vikram", 
    age: 19 };
var temp = student;

console.log(student);
console.log(temp);

//4.
var student1 = {
    name: "Darsh",
    age: 19,
    course: "BCA"
};

var student2 = student1;
var student3 = student1;

student1.name = "Rahul";
student2.age = 20;
student3.course = "B.Tech";

console.log(student1);


// SECTION 3: COPYING OBJECTS DOES NOT CREATE A NEW OBJECT


// Q1
var student1 = { name: "Darsh", marks: 85 };
var student2 = student1;

student2.marks = 95;

console.log(student1);
console.log(student2);
// Explanation: Both variables point to the same object.

// Q2
var student3 = { 
    name: "Darsh",
     age: 19 };
var student4 = student3;

student4.age = 20;

console.log(student3);
console.log(student4);
// Answer: Only one object exists in memory.

// Q3
var s1 = { 
    name: "Darsh",
    marks: 85 };
var s2 = s1;

s2 = { 
    name: "Rahul",
    marks: 90 };

console.log(s1);
console.log(s2);
// Explanation: s2 now points to a new object.

// Q4
var a = 10;
var b = a;

b = 20;

console.log(a);
console.log(b);

var obj1 = { marks: 80 };
var obj2 = obj1;

obj2.marks = 100;

console.log(obj1);
console.log(obj2);
// Explanation: Primitive assignment copies value;
// object assignment copies reference.


// SECTION 4: CHANGES THROUGH ANY REFERENCE


// Q1
var student5 = { 
    name: "Darsh", 
    marks: 80 };
var student6 = student5;

student5.name = "Rahul";
student6.marks = 95;

console.log(student5);

// Q2
var s3 = { 
    name: "Arvind", 
    marks: 78 };
var s4 = s3;

s3.name = "Darsh";
s4.marks = 90;

console.log(s3);
console.log(s4);

// Q3
var student7 = {
    name: "Rahul",
    course: "BCA",
    marks: 75
};

var student8 = student7;
var student9 = student7;

student7.name = "Darsh";
student8.course = "B.Tech";
student9.marks = 95;

console.log(student7);

// Q4
var student10 = { 
    name: "Darsh", 
    marks: 80 };
var student11 = student10;

student11.marks = 95;

student11 = { 
    name: "Rahul", 
    marks: 70 };

console.log(student10);
console.log(student11);
// Explanation: The first change affected the original object;
// reassignment created a new object.

// SECTION 5: REAL LIFE EXAMPLE (CODINGGITA)


// Q1
var profile = {
    name: "Darsh",
    course: "BCA",
    marks: 85
};

var display = profile;

display.marks = 95;

console.log(profile);
console.log(display);

// Q2
var student12 = {
    name: "Darsh",
    course: "BCA",
    marks: 80
};

var dashboard = student12;
var result = student12;

dashboard.course = "B.Tech";
result.marks = 95;

console.log(student12);

// Q3
var profile2 = { name: "Rahul", marks: 75 };

var ref1 = profile2;
var ref2 = profile2;

ref1.name = "Darsh";
ref2.marks = 98;

console.log(profile2);

// Q4
var studentProfile = {
    name: "Darsh",
    course: "BCA",
    marks: 70
};

var resultDisplay = studentProfile;

resultDisplay.marks = 95;

console.log(studentProfile);
// Explanation: Both variables refer to the same profile.


// SECTION 6: ARRAYS BEHAVE THE SAME WAY

// Q1
var arr1 = [10, 20, 30];
var arr2 = arr1;

arr2.push(40);

console.log(arr1);
console.log(arr2);

// Q2
var numbers = [10, 20, 30];
var temp = numbers;

temp[0] = 100;

console.log(numbers);

// Q3
var arr3 = [1, 2, 3];
var arr4 = arr3;

arr3.push(4);
arr4.pop();

console.log(arr3);
console.log(arr4);
// Answer: Only one array exists in memory.

// Q4
var x = [10, 20, 30];
var y = x;

x[0] = 100;
y.push(40);

console.log(x);

// SECTION 7: HOW TO TRULY COPY AN OBJECT


// Q1
var student13 = { 
    name: "Darsh", 
    marks: 85 };

var student14 = {
    name: student13.name,
    marks: student13.marks
};

student14.marks = 100;

console.log(student13);
console.log(student14);

// Q2
var student15 = {
    name: "Darsh",
    course: "BCA",
    marks: 85
};

var student16 = {
    name: student15.name,
    course: student15.course,
    marks: student15.marks
};

student16.name = "Rahul";
student16.marks = 95;

console.log(student15);
console.log(student16);

// Q3
var student17 = { 
    name: "Darsh", 
    marks: 80 };

var student18 = student17;

student18.marks = 90;

console.log(student17);

var student19 = {
    name: student17.name,
    marks: student17.marks
};

student19.marks = 100;

console.log(student17);
console.log(student19);

// Q4
function copyStudent(student) {
    var newStudent = {
        name: student.name,
        marks: student.marks
    };

    return newStudent;
}

var student20 = { 
    name: "Darsh", 
    marks: 85 };

var student21 = copyStudent(student20);

student21.marks = 100;

console.log(student20);
console.log(student21);


// SECTION 9: COMMON MISTAKES


// Q1
var a1 = { name: "Darsh", marks: 80 };
var b1 = a1;

b1.marks = 100;

console.log(a1);
console.log(b1);

// Correct method
var c1 = {
    name: a1.name,
    marks: a1.marks
};

c1.marks = 95;

console.log(a1);
console.log(c1);

// Q2
var array1 = [10, 20, 30];
var array2 = array1;

array2.push(40);

console.log(array1);

// Correct independent copy
var array3 = [];

array3.push(array1[0]);
array3.push(array1[1]);
array3.push(array1[2]);
array3.push(array1[3]);

array3.push(50);

console.log(array1);
console.log(array3);

// Q3
var obj1 = { 
    name: "Darsh", 
    marks: 90 };
var obj2 = { 
    name: "Darsh", 
    marks: 90 };

console.log(obj1 === obj2);
// Output: false
// Explanation: Both objects have different references.

// Q4
function updateStudent(student) {
    student.marks = 100;
}

var student22 = {
    name: "Darsh",
    marks: 80
};

updateStudent(student22);

console.log(student22);
// Explanation: The function receives a copy of the reference,
// so the original object is modified.
