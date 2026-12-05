//Section 1: Reference Datatype & Value Datatype

//1.
var score = 85;
var finalScore = score;
finalScore = 95;
console.log(score); 
console.log(finalScore); 
//2.
var student = { 
    name: "Chetan",
    age :21 
};
var temp = student;
temp.name = "Rohan";
console.log(temp.name);   // Rohan

//3.
var marks = [70, 80, 90];
var copyMarks = marks;
copyMarks.push(95)
console.log(marks);
console.log(copyMarks) 

//4.
var city = "Pune"
var newCity = city
newCity = "Mumbai";
console.log(city);
console.log(newCity);

//5.
var a = 40;
var b = a;
b = 60;
console.log(a); // 40
console.log(b); // 60

//6.
var obj1 = { name: "Priya" };
var obj2 = obj1;
obj2.name = "Sneha";
console.log(obj1.name); // Sneha

//7.
// Value Datatype	                    Reference Datatype
// Copies the value	                    Copies the reference
// Independent values	                Can share the same object
// Example: Number, String, Boolean	    Example: Object, Array, Function

//Section 2: Call by Value & Call by Reference (Call by Sharing)

//1.

function updateNumber(x) {
    x = 100;
}
var num = 40;
updateNumber(num);
console.log(num);   // 40  (original not changed)

//2.
// Call by Sharing (Object)
function updateStudent(student) {
    student.marks = 95;     // content changed
}
var s = { name: "Priya", marks: 70 };
changeMarks(s);
console.log(s.marks);   // 95  (content changed)

//3.


/* =====================================================
   ASSIGNMENT: OBJECTS, REFERENCES & DATA HANDLING
   ===================================================== */


/* =====================================================
   SECTION 1: REFERENCE DATATYPE & VALUE DATATYPE
   ===================================================== */

// Q1. Number assignment
{
    var score = 85;
    var newScore = score;
    newScore = 95;

    console.log(score);     // 85
    console.log(newScore);  // 95
}

// Q2. Object reference
{
    var student = { name: "Chetan", age: 21 };
    var temp = student;
    temp.name = "Rahul";

    console.log(student);
    console.log(temp);
}

// Q3. Array reference
{
    var marks = [70, 80, 90];
    var copyMarks = marks;
    copyMarks.push(95);

    console.log(marks);
    console.log(copyMarks);
}

// Q4. String assignment
{
    var city = "Pune";
    var newCity = city;
    newCity = "Mumbai";

    console.log(city);     // Pune
    console.log(newCity);  // Mumbai
}

// Q5. Predict output
{
    var a = 40;
    var b = a;
    b = 60;

    console.log(a); // 40
    console.log(b); // 60
}

// Q6. Object reference output
{
    var obj1 = { name: "Priya" };
    var obj2 = obj1;
    obj2.name = "Sneha";

    console.log(obj1.name); // Sneha
}


/* =====================================================
   SECTION 2: CALL BY VALUE & CALL BY SHARING
   ===================================================== */

// Q1. Update number
{
    function updateNumber(num) {
        num = 100;
    }

    var number = 50;
    updateNumber(number);
    console.log(number); // 50
}

// Q2. Update student marks
{
    function updateStudent(student) {
        student.marks = 95;
    }

    var student = { name: "Rahul", marks: 80 };
    updateStudent(student);

    console.log(student);
}

// Q3. Add element to array
{
    function addSubject(subjects) {
        subjects.push("JavaScript");
    }

    var subjects = ["HTML", "CSS"];
    addSubject(subjects);

    console.log(subjects);
}

// Q4. Reassign object inside function
{
    function changeObject(obj) {
        obj = { name: "New Student" };
    }

    var person = { name: "Old Student" };
    changeObject(person);

    console.log(person); // Old Student
}

// Q5. Predict output
{
    function change(x) {
        x = 200;
    }

    var num = 50;
    change(num);

    console.log(num); // 50
}

// Q6. Predict output
{
    function update(obj) {
        obj.city = "Delhi";
    }

    var person = { city: "Jaipur" };
    update(person);

    console.log(person.city); // Delhi
}


/* =====================================================
   SECTION 3: MUTABILITY & IMMUTABILITY
   ===================================================== */

// Q1. Change object property
{
    var user = { name: "Meera" };
    user.name = "Ananya";

    console.log(user);
}

// Q2. Add array element
{
    var colors = ["Red", "Blue"];
    colors.push("Green");

    console.log(colors);
}

// Q3. Freeze object
{
    var student = {
        name: "Rahul",
        marks: 80
    };

    Object.freeze(student);

    student.marks = 95;
    student.city = "Ahmedabad";

    console.log(student);
}

// Q4. Freeze array
{
    var numbers = [10, 20, 30];
    Object.freeze(numbers);

    // These operations cannot change a frozen array.
    try {
        numbers.push(40);
    } catch (error) {
        console.log("Cannot modify frozen array");
    }

    numbers[0] = 100;

    console.log(numbers); // [10, 20, 30]
}

// Q5. String immutability
{
    var str = "Hello";
    str[0] = "h";

    console.log(str); // Hello
}

// Q6. Frozen object output
{
    var book = { title: "JS" };
    Object.freeze(book);

    book.title = "JavaScript";
    book.pages = 300;

    console.log(book); // { title: "JS" }
}


/* =====================================================
   SECTION 4: USEFUL OBJECT BUILT-IN METHODS
   ===================================================== */

// Q1. Object.keys()
{
    var student = {
        name: "Darsh",
        age: 17,
        city: "Junagadh"
    };

    console.log(Object.keys(student));
}

// Q2. Object.values()
{
    var student = {
        name: "Darsh",
        age: 17,
        city: "Junagadh"
    };

    console.log(Object.values(student));
}

// Q3. Object.entries()
{
    var student = {
        name: "Darsh",
        age: 17,
        city: "Junagadh"
    };

    var entries = Object.entries(student);

    for (var i = 0; i < entries.length; i++) {
        console.log(entries[i][0], entries[i][1]);
    }
}

// Q4. Object.assign()
{
    var obj1 = { name: "Darsh" };
    var obj2 = { age: 17 };

    var result = Object.assign({}, obj1, obj2);

    console.log(result);
}

// Q5. this keyword
{
    var car = {
        brand: "Tata",
        model: "Nexon",

        info: function () {
            console.log(this.brand + " " + this.model);
        }
    };

    car.info(); // Tata Nexon
}

// Q6. in operator
{
    var user = { name: "Rohan", age: 22 };

    console.log("name" in user); // true
    console.log("city" in user); // false
}


/* =====================================================
   SECTION 5: COPYING OBJECTS & ARRAYS
   ===================================================== */

// Q1. Object.assign()
{
    var s1 = { name: "Darsh", marks: 80 };
    var copy = Object.assign({}, s1);

    copy.marks = 95;

    console.log(s1);
    console.log(copy);
}

// Q2. Spread operator with object
{
    var person1 = { name: "Rahul", age: 20 };
    var person2 = { ...person1 };

    person2.name = "Amit";

    console.log(person1);
    console.log(person2);
}

// Q3. Array slice()
{
    var arr1 = [10, 20, 30];
    var arr2 = arr1.slice();

    arr2.push(40);

    console.log(arr1);
    console.log(arr2);
}

// Q4. Spread operator with array
{
    var arr1 = [10, 20, 30];
    var arr2 = [...arr1];

    arr2[0] = 100;

    console.log(arr1);
    console.log(arr2);
}

// Q5. Predict output
{
    var obj1 = { x: 10 };
    var obj2 = Object.assign({}, obj1);

    obj2.x = 20;

    console.log(obj1.x); // 10
    console.log(obj2.x); // 20
}

// Q6. Predict output
{
    var a = [1, 2, 3];
    var b = [...a];

    b.push(4);

    console.log(a); // [1, 2, 3]
    console.log(b); // [1, 2, 3, 4]
}


/* =====================================================
   SECTION 6: JSON
   ===================================================== */

// Q1. Convert object into JSON
{
    var student = {
        name: "Darsh",
        age: 17,
        city: "Junagadh"
    };

    var jsonData = JSON.stringify(student);

    console.log(jsonData);
}

// Q2. Convert JSON into object
{
    var jsonData = '{"name":"Darsh","age":17,"city":"Junagadh"}';
    var student = JSON.parse(jsonData);

    console.log(student.name);
}

// Q3. Stringify and parse
{
    var student = { name: "Rahul", marks: 80 };

    var jsonData = JSON.stringify(student);
    var copy = JSON.parse(jsonData);

    copy.marks = 95;

    console.log(student);
    console.log(copy);
}

// Q4. Manually written JSON
{
    var jsonData = '{"name":"Ravi","marks":90}';
    var student = JSON.parse(jsonData);

    console.log(student.marks); // 90
}

// Q5. Predict output
{
    var student = { name: "Sneha", marks: 91 };
    var str = JSON.stringify(student);

    console.log(str);
    // {"name":"Sneha","marks":91}
}

// Q6. Predict output
{
    var jsonStr = '{"name":"Ravi","age":23}';
    var obj = JSON.parse(jsonStr);

    console.log(obj.name); // Ravi
}


/* =====================================================
   SECTION 7: SHALLOW COPY VS DEEP COPY
   ===================================================== */

// Q1. Shallow copy
{
    var original = {
        name: "Priya",
        address: { city: "Surat" }
    };

    var shallow = Object.assign({}, original);
    shallow.address.city = "Ahmedabad";

    console.log(original);
    // Original city also becomes Ahmedabad
}

// Q2. Deep copy
{
    var original = {
        name: "Priya",
        address: { city: "Surat" }
    };

    var deep = JSON.parse(JSON.stringify(original));
    deep.address.city = "Rajkot";

    console.log(original);
    // Original city remains Surat
}

// Q3. Shallow copy with array
{
    var original = {
        subjects: ["HTML", "CSS"]
    };

    var copy = Object.assign({}, original);
    copy.subjects.push("JavaScript");

    console.log(original);
}

// Q4. Compare shallow and deep copy
{
    var original = {
        name: "Darsh",
        address: { city: "Junagadh" }
    };

    var shallow = Object.assign({}, original);
    var deep = JSON.parse(JSON.stringify(original));

    shallow.address.city = "Ahmedabad";
    deep.address.city = "Rajkot";

    console.log("Original:", original);
    console.log("Shallow:", shallow);
    console.log("Deep:", deep);
}

// Q5. Predict output
{
    var original = {
        name: "Priya",
        address: { city: "Surat" }
    };

    var shallow = Object.assign({}, original);
    shallow.address.city = "Ahmedabad";

    console.log(original.address.city); // Ahmedabad
}

// Q6. Predict output
{
    var original = {
        name: "Priya",
        address: { city: "Surat" }
    };

    var deep = JSON.parse(JSON.stringify(original));
    deep.address.city = "Rajkot";

    console.log(original.address.city); // Surat
}


/* =====================================================
   SECTION 8: NESTED OBJECTS & ARRAYS OF OBJECTS
   ===================================================== */

// Q1. Nested student object
{
    var student = {
        name: "Darsh",
        address: {
            city: "Junagadh",
            pincode: 362001
        }
    };

    console.log(student.address.city);
}

// Q2. Array of students
{
    var students = [
        { name: "Rahul", marks: 80 },
        { name: "Priya", marks: 90 },
        { name: "Amit", marks: 85 }
    ];

    console.log(students[1].name);
}

// Q3. Add student and update marks
{
    var students = [
        { name: "Rahul", marks: 80 },
        { name: "Priya", marks: 90 },
        { name: "Amit", marks: 85 }
    ];

    students.push({ name: "Darsh", marks: 95 });
    students[0].marks = 88;

    console.log(students);
}

// Q4. Batch object
{
    var batch = {
        batchName: "CSE-AI",
        students: [
            { name: "Darsh", marks: 90 },
            { name: "Rahul", marks: 85 }
        ]
    };

    console.log(batch.students[0].name);
}

// Q5. Predict output
{
    var student = {
        name: "Rohan",
        address: { city: "Pune", pincode: 411001 }
    };

    console.log(student.address.city); // Pune

    student.address.city = "Mumbai";

    console.log(student.address.city); // Mumbai
}

// Q6. Predict output
{
    var students = [
        { name: "Meera", marks: 88 },
        { name: "Kabir", marks: 76 }
    ];

    students.push({ name: "Ananya", marks: 92 });

    console.log(students[2].name); // Ananya
}


/* =====================================================
   SECTION 8 (ADDITIONAL): NESTED OBJECTS
   ===================================================== */

// A1. Book and publisher
{
    var book = {
        title: "JavaScript Basics",
        publisher: {
            name: "Tech Publications",
            year: 2025
        }
    };

    console.log(book.publisher.name);
}

// A2. Update nested address
{
    var order = {
        orderId: 101,
        customer: {
            name: "Kabir",
            address: {
                city: "Pune",
                pincode: 411001
            }
        }
    };

    order.customer.address.city = "Hyderabad";
    order.customer.address.landmark = "Central Mall";

    console.log(order);
}

// A3. Delete pincode
{
    var hotel = {
        name: "Sea View",
        location: {
            city: "Goa",
            pincode: 403001,
            state: "Goa"
        }
    };

    delete hotel.location.pincode;

    console.log(hotel);
}

// A4. Predict output
{
    var movie = {
        title: "Inception",
        details: {
            director: "Nolan",
            year: 2010
        }
    };

    movie.details.year = 2010;
    movie.details.rating = 8.8;

    console.log(movie.details);
}

// A5. Predict output
{
    var product = {
        id: 501,
        info: {
            brand: "Sony",
            price: 45000
        }
    };

    delete product.info.price;

    console.log(product.info.brand); // Sony
    console.log(product.info.price); // undefined
}


/* =====================================================
   SECTION 8 (ADDITIONAL): ARRAYS OF OBJECTS
   ===================================================== */

// B1. Array of four books
{
    var books = [
        { title: "Atomic Habits", price: 400 },
        { title: "Deep Work", price: 350 },
        { title: "Ikigai", price: 300 },
        { title: "Rich Dad Poor Dad", price: 450 }
    ];

    console.log(books[2].title);
}

// B2. Add product and update first price
{
    var products = [
        { name: "Laptop", price: 50000 },
        { name: "Mobile", price: 20000 },
        { name: "Tablet", price: 15000 }
    ];

    products.push({ name: "Smartwatch", price: 8000 });
    products[0].price = 55000;

    console.log(products);
}

// B3. Filter movies with rating >= 8 and sort descending
{
    var movies = [
        { title: "Interstellar", rating: 8.6 },
        { title: "Inception", rating: 8.8 },
        { title: "Tenet", rating: 7.5 },
        { title: "Dunkirk", rating: 7.8 },
        { title: "Gravity", rating: 8.7 }
    ];

    var result = movies
        .filter(function (movie) {
            return movie.rating >= 8;
        })
        .sort(function (a, b) {
            return b.rating - a.rating;
        });

    console.log(result);
}

// B4. Sort cars by ascending price
{
    var cars = [
        { brand: "Hyundai", price: 900000 },
        { brand: "Tata", price: 750000 },
        { brand: "Honda", price: 1100000 },
        { brand: "Maruti", price: 650000 }
    ];

    cars.sort(function (a, b) {
        return a.price - b.price;
    });

    console.log(cars);
}

// B5. Total and average course fees
{
    var courses = [
        { name: "HTML", fees: 3000 },
        { name: "CSS", fees: 2500 },
        { name: "JavaScript", fees: 5000 },
        { name: "React", fees: 7000 }
    ];

    var total = 0;

    for (var i = 0; i < courses.length; i++) {
        total += courses[i].fees;
    }

    var average = total / courses.length;

    console.log("Total fees:", total);       // 17500
    console.log("Average fees:", average);   // 4375
}

// B6. Predict output
{
    var books = [
        { title: "Atomic Habits", price: 400 },
        { title: "Deep Work", price: 350 }
    ];

    books.push({ title: "Ikigai", price: 300 });
    books[0].price = 450;

    console.log(books[2].title); // Ikigai
    console.log(books[0].price); // 450
}

// B7. Filter orders
{
    var orders = [
        { id: 1, amount: 1500 },
        { id: 2, amount: 2200 },
        { id: 3, amount: 1800 }
    ];

    var result = [];

    for (var i = 0; i < orders.length; i++) {
        if (orders[i].amount > 1600) {
            result.push(orders[i]);
        }
    }

    console.log(result.length); // 2
}


/* =====================================================
   SECTION 8 (ADDITIONAL): OBJECTS INSIDE OBJECTS & ARRAYS
   ===================================================== */

// C1. Library object
{
    var library = {
        name: "City Library",
        books: [
            { title: "JavaScript", author: "John" },
            { title: "Python", author: "David" },
            { title: "HTML", author: "Alex" }
        ]
    };

    console.log(library.books[1].author);
}

// C2. City of second customer
{
    var store = {
        name: "Tech World",
        customers: [
            { name: "Ravi", city: "Delhi" },
            { name: "Sneha", city: "Jaipur" },
            { name: "Harsh", city: "Mumbai" }
        ]
    };

    console.log(store.customers[1].city);
}

// C3. Update second item's price
{
    var shop = {
        shopName: "Gadget Hub",
        items: [
            { name: "Mouse", price: 800 },
            { name: "Keyboard", price: 1500 },
            { name: "Monitor", price: 12000 }
        ]
    };

    shop.items[1].price = 1800;

    console.log(shop.items);
}

// C4. Predict output
{
    var college = {
        name: "Code Institute",
        batches: [
            { id: "A1", strength: 30 },
            { id: "B1", strength: 25 }
        ]
    };

    college.batches[1].strength = 28;

    console.log(college.batches[1].id);       // B1
    console.log(college.batches[1].strength); // 28
}

// C5. Total course duration
{
    var platform = {
        name: "LearnHub",
        courses: [
            { title: "Python", duration: 40 },
            { title: "Java", duration: 50 },
            { title: "C++", duration: 45 }
        ]
    };

    var total = 0;

    for (var i = 0; i < platform.courses.length; i++) {
        total += platform.courses[i].duration;
    }

    console.log(total); // 135
}

// C6. Filter products below 20000 and sort ascending
{
    var products = [
        { name: "Headphones", price: 2500 },
        { name: "Smartwatch", price: 8000 },
        { name: "Speaker", price: 3500 },
        { name: "Camera", price: 22000 },
        { name: "Powerbank", price: 1500 }
    ];

    var result = products
        .filter(function (product) {
            return product.price < 20000;
        })
        .sort(function (a, b) {
            return a.price - b.price;
        });

    console.log(result);
}

// C7. Sort movies and get titles with rating >= 8
{
    var movies = [
        { title: "Avatar", rating: 7.8 },
        { title: "Endgame", rating: 8.4 },
        { title: "Joker", rating: 8.4 },
        { title: "Tenet", rating: 7.4 },
        { title: "Dune", rating: 8.0 }
    ];

    var sortedMovies = movies.sort(function (a, b) {
        return b.rating - a.rating;
    });

    var titles = sortedMovies
        .filter(function (movie) {
            return movie.rating >= 8;
        })
        .map(function (movie) {
            return movie.title;
        });

    console.log(titles);
}


//    THEORY ANSWERS - QUICK REVISION


/*
1. VALUE vs REFERENCE:
   Primitive values such as numbers and strings are copied
   independently. Objects and arrays are assigned through
   references, so two variables can point to the same object.

2. CALL BY VALUE / CALL BY SHARING:
   JavaScript passes arguments by value. For objects, the
   copied value is a reference to the same object. Changing
   an object's property can affect the original object,
   but reassigning the parameter does not replace the
   caller's variable.

3. MUTABLE vs IMMUTABLE:
   Mutable data can be changed after creation.
   Immutable data cannot be changed directly.
   Object.freeze() prevents changes to an object's own
   properties, but it is shallow.

4. this KEYWORD:
   Inside an object method, this usually refers to the
   object used to call that method. It lets the method
   access the object's properties.

5. ASSIGNMENT vs SHALLOW COPY:
   Using = for an object does not create a new object.
   Object.assign() and spread create a new shallow copy.
   Nested objects are still shared.

6. JSON:
   JSON is a text format for exchanging data.
   JSON.stringify() converts an object to JSON text.
   JSON.parse() converts JSON text into a JavaScript value.
   JSON does not support functions.

7. SHALLOW COPY vs DEEP COPY:
   A shallow copy copies only the outer object.
   Nested objects remain shared.
   A deep copy also creates independent nested copies.
   Prefer deep copying when nested data must be independent.

8. NESTED OBJECTS & ARRAYS OF OBJECTS:
   A nested object is an object inside another object.
   An array of objects stores multiple structured records.
   Example: a students array containing each student's
   name and marks.
*/

