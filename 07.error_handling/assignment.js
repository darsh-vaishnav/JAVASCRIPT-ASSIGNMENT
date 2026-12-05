
// SECTION 1: WHAT IS AN ERROR?


// Q1. Output?

console.log("Start");
console.log(studentName);
console.log("End");

// Output:
// Start
// ReferenceError: studentName is not defined
// End will not execute because the error stops execution.


// Q2. What is an error in JavaScript?

// An error is a problem in a program that prevents it from
// working correctly.
// Finding and fixing errors is important because it helps
// programmers write correct and reliable programs.


// Q3. Undeclared variable

console.log("Application started");
console.log(score);
console.log("Application ended");

// Output:
// Application started
// ReferenceError: score is not defined
// Application ended will not execute.


// Q4. Wrong spelling and corrected version

let myName = "Darsh";

// Wrong version:
// console.log(myname);
// ReferenceError: myname is not defined

// Correct version:
console.log(myName);

// Output:
// Darsh


// Q5. Calling a function that does not exist

// Wrong version:
// displayResult();

// Error:
// ReferenceError: displayResult is not defined

// Correct version:
function displayResult() {
    console.log("Result displayed");
}

displayResult();

// Output:
// Result displayed

// SECTION 2: TYPES OF ERRORS

// Q1. Find the output

let a = 10;
let b = 20;
let average = a + b / 2;

console.log(average);

// Output:
// 20
// Division happens before addition.

// Q2. Difference between errors

// 1. Syntax Error:
// Mistake in writing JavaScript code.
// Example:
// let a = 10
// if (a > 5 {
//     console.log(a);
// }

// 2. Runtime Error:
// Error that occurs while the program is running.
// Example:
// console.log(studentName);

// 3. Logical Error:
// Program runs but produces an incorrect result.
// Example:
let x = 10;
let y = 20;
console.log(x + y / 2); // Wrong average: 20


// Q3. Syntax Error and ReferenceError

// Syntax Error:
// let number = ;
// Error: SyntaxError

// ReferenceError:
console.log(myVariable);
// Error: ReferenceError: myVariable is not defined


// Q4. TypeError and RangeError

// TypeError using null
try {
    let value = null;
    console.log(value.name);
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}

// Output:
// TypeError
// Cannot read properties of null (reading 'name')

// RangeError using toFixed()
try {
    let number = 10.5;
    console.log(number.toFixed(200));
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}

// Output:
// RangeError
// toFixed() digits argument must be between 0 and 100


// Q5. Loop with logical mistake

let numbers = [10, 20, 30, 40];

// Wrong loop
for (let i = 1; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// Wrong output:
// 20
// 30
// 40

// Correct loop
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// Correct output:
// 10
// 20
// 30
// 40

// SECTION 3: READING ERROR MESSAGES

// Q1. Given error:

// Uncaught ReferenceError: discount is not defined
//     at script.js:9

// Error type: ReferenceError
// Problem: discount variable is not declared.
// Line number: 9


// Q2. Why read the full error message?

// It helps us understand:
// 1. Error type: What kind of error occurred.
// 2. Description: What caused the error.
// 3. Location: Which file and line contain the error.


// Q3. ReferenceError with complete error information

try {
    console.log(studentAge);
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}

// Output:
// ReferenceError
// studentAge is not defined

// Error type: ReferenceError
// Description: Variable is not declared.
// Location: The console.log(studentAge) line.


// Q4. TypeError using null

try {
    let user = null;
    console.log(user.name);
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}

// Output:
// TypeError
// Cannot read properties of null (reading 'name')

// Explanation:
// TypeError = Wrong operation.
// null = The value is empty.
// name = Property we tried to access.


// Q5. Error and corrected program

// Wrong version:
// console.log(userAge);

// Error:
// ReferenceError: userAge is not defined

// Correct version:
let userAge = 19;
console.log(userAge);

// Output:
// 19

// SECTION 4: try...catch (BASIC)

// Q1. Output?

try {
    console.log(studentName);
    console.log("This line will not run");
} catch (error) {
    console.log("Something went wrong");
}

console.log("Program continues");

// Output:
// Something went wrong
// Program continues


// Q2. Purpose of try...catch

// try: Contains code that may cause an error.
// catch: Handles the error.
// When an error occurs, remaining statements inside
// the try block are skipped.
// The program continues after catch.


// Q3. Handle an undeclared variable

try {
    console.log(username);
} catch (error) {
    console.log("Username is not defined");
}

// Output:
// Username is not defined


// Q4. Call a method on null

try {
    let value = null;
    value.toString();
} catch (error) {
    console.log(error.message);
}

// Output:
// Cannot read properties of null (reading 'toString')


// Q5. parseInt("Hello") with try...catch

try {
    let result = parseInt("Hello");

    if (isNaN(result)) {
        throw new Error("Please enter a valid number");
    }

    console.log(result);

} catch (error) {
    console.log(error.message);
}

console.log("Program continues");

// Output:
// Please enter a valid number
// Program continues

// SECTION 5: try...catch...finally

// Q1. Output?

function test() {
    try {
        return "From try";
    } finally {
        console.log("Finally runs");
    }
}

console.log(test());

// Output:
// Finally runs
// From try


// Q2. Purpose of finally

// finally always executes whether an error occurs or not.
// It is commonly used for cleanup operations.
// Even if try contains return, finally executes first.
// If catch re-throws an error, finally still executes.


// Q3. Return from try and print from finally

function getResult() {
    try {
        return "Result returned";
    } finally {
        console.log("Cleanup done");
    }
}

console.log(getResult());

// Output:
// Cleanup done
// Result returned


// Q4. Catch re-throws the error

try {
    try {
        throw new Error("Something went wrong");
    } catch (error) {
        console.log("Error caught");
        throw error;
    } finally {
        console.log("Finally executed");
    }
} catch (error) {
    console.log("Error handled again:", error.message);
}

// Output:
// Error caught
// Finally executed
// Error handled again: Something went wrong


// Q5. Task started and finished

try {
    console.log("Task started");

    throw new Error("Task failed");

} catch (error) {
    console.log(error.message);

} finally {
    console.log("Task finished");
}

// Output:
// Task started
// Task failed
// Task finished

// SECTION 6: throw – CREATING YOUR OWN ERRORS

// Q1. Output?

try {
    throw "Invalid input";
} catch (error) {
    console.log("Caught:", error);
}

// Output:
// Caught: Invalid input


// Q2. Purpose of throw

// throw is used to create and send our own errors.
// We use it when a condition is invalid.
// Example: Invalid marks, negative age, division by zero.


// Q3. Convert ABC using parseInt

try {
    let marks = parseInt("ABC");

    if (isNaN(marks)) {
        throw new Error("Invalid marks");
    }

    console.log(marks);

} catch (error) {
    console.log(error.message);
}

// Output:
// Invalid marks


// Q4. Divide function

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}

try {
    console.log(divide(10, 0));
} catch (error) {
    console.log(error.message);
}

// Output:
// Cannot divide by zero


// Q5. Check age function

function checkAge(age) {
    if (age < 0) {
        throw new Error("Age cannot be negative");
    }

    if (age > 120) {
        throw new Error("Age cannot be greater than 120");
    }

    console.log("Valid age");
}

try {
    checkAge(-5);
} catch (error) {
    console.log(error.message);
}

// Output:
// Age cannot be negative

try {
    checkAge(150);
} catch (error) {
    console.log(error.message);
}

// Output:
// Age cannot be greater than 120


// SECTION 7: THE ERROR OBJECT


// Q1. Output?

try {
    console.log(x);
} catch (e) {
    console.log(e.name);
    console.log(e.message);
}

// Output:
// ReferenceError
// x is not defined


// Q2. Main properties of Error object

// name:
// Tells the type of error.

// message:
// Describes what went wrong.

// stack:
// Provides the error stack trace and location
// information, where supported.


// Q3. Print error name and message

try {
    console.log(myVariable);
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output:
// Error Name: ReferenceError
// Error Message: myVariable is not defined


// Q4. RangeError using toFixed(200)

try {
    let number = 10.5;
    console.log(number.toFixed(200));
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output:
// Error Name: RangeError
// Error Message: toFixed() digits argument must be between 0 and 100


// Q5. ReferenceError and TypeError

// ReferenceError
try {
    console.log(student);
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}

// Output:
// ReferenceError
// student is not defined


// TypeError
try {
    let data = null;
    console.log(data.name);
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}

// Output:
// TypeError
// Cannot read properties of null (reading 'name')

// SECTION 8: DEBUGGING TECHNIQUES

// Q1. Console methods

console.log("Total calculated");
console.warn("Value is missing");
console.error("Calculation failed");

// Console output:
// Total calculated
// Value is missing (warning)
// Calculation failed (error)


// Q2. Difference between console methods

// console.log():
// Displays normal information.

// console.warn():
// Displays warning messages.

// console.error():
// Displays error messages.

// debugger:
// Pauses program execution when DevTools is open.
// It helps us inspect variables and understand code.


// Q3. Calculate sum with console.log()

let num1 = 45;
let num2 = 55;
let num3 = 65;

console.log("First number:", num1);
console.log("Second number:", num2);

let total = num1 + num2;

console.log("Total after adding first two:", total);

total = total + num3;

console.log("Final total:", total);

// Output:
// First number: 45
// Second number: 55
// Total after adding first two: 100
// Final total: 165


// Q4. console.warn() and console.error()

let value = null;

if (value === null) {
    console.warn("Warning: Value is missing");
}

let result = 10 / 0;

if (!Number.isFinite(result)) {
    console.error("Error: Invalid calculation");
}

// Output:
// Warning: Value is missing
// Error: Invalid calculation


// Q5. Debugger statement

function calculateTotal() {
    let price = 100;
    let quantity = 5;

    debugger;

    let total = price * quantity;

    console.log(total);
}

calculateTotal();

// Steps to use Chrome DevTools:
// 1. Open your HTML file in Chrome.
// 2. Press F12 to open DevTools.
// 3. Select the Sources tab.
// 4. Open your JavaScript file.
// 5. Run the program.
// 6. Execution pauses at debugger.
// 7. Inspect price, quantity and other variables.
// 8. Click Resume to continue.

// SECTION 9: COMMON BEGINNER MISTAKES

// Q1. Output or error?

let userName = "Aarav";
console.log(username);

// Error:
// ReferenceError: username is not defined

// Reason:
// JavaScript variable names are case-sensitive.


// Q2. Common beginner mistakes

// 1. Spelling mistakes in variable names.
// 2. Missing semicolons (usually optional, but can cause issues).
// 3. Missing brackets or braces.
// 4. Using undeclared variables.
// 5. Incorrect loop conditions.
// 6. Using = instead of == or === in comparisons.
// 7. Forgetting to return a value.
// 8. Using the wrong variable name.
// 9. Accessing properties of null.
// 10. Incorrect function names.


// Q3. Correct the code

let firstName = "Aarav";

// Wrong:
// console.log(firstname);

// Correct:
console.log(firstName);

// Output:
// Aarav


// Q4. Fix the loop

let scores = [70, 80, 90];

// Wrong loop:
// for (let i = 1; i <= scores.length; i++) {
//     console.log(scores[i]);
// }

// Wrong output:
// 80
// 90
// undefined

// Correct loop:
for (let i = 0; i < scores.length; i++) {
    console.log(scores[i]);
}

// Correct output:
// 70
// 80
// 90


// Q5. Two common mistakes

// Wrong version:
// let studentName = "Darsh";
// console.log(studentname
// );

// Problems:
// 1. Wrong variable spelling.
// 2. Missing opening parenthesis is not the issue here;
//    the closing parenthesis is present on the next line.
//    The actual error is the undeclared studentname.

// Correct version:
let studentName = "Darsh";
console.log(studentName);

// Output:
// Darsh

// SECTION 10: DEBUGGING STRATEGY & BEST PRACTICES


// Q1. First thing to do when an error appears

// Read the complete error message in the console.
// Identify the error type, description and line number.


// Q2. Five steps of debugging

// Step 1: Identify the error.
// Read the error message carefully.

// Step 2: Find the location.
// Check the file name and line number.

// Step 3: Understand the problem.
// Check variables, functions and conditions.

// Step 4: Fix the code.
// Correct the mistake.

// Step 5: Run the program again.
// Check whether the error is solved.


// Q3. Fix the broken code

// Wrong:
// console.log(totalMarks);

// Error:
// ReferenceError: totalMarks is not defined

// Correct:
let totalMarks = 450;
console.log(totalMarks);

// Output:
// 450


// Q4. Marks validation program

function validateMarks(marks) {

    if (marks < 0 || marks > 100) {
        throw new Error("Marks must be between 0 and 100");
    }

    console.log("Valid marks:", marks);
}

try {
    validateMarks(120);
} catch (error) {
    console.log(error.message);
}

// Output:
// Marks must be between 0 and 100


// Q5. Age validation with finally

function checkStudentAge(age) {

    try {
        console.log("Checking age...");

        if (age < 16 || age > 60) {
            throw new Error("Invalid age. Age must be between 16 and 60");
        }

        console.log("Valid age");

    } catch (error) {
        console.error(error.message);

    } finally {
        console.log("Process finished");
    }
}

checkStudentAge(15);

// Output:
// Checking age...
// Invalid age. Age must be between 16 and 60
// Process finished
