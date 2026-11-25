// // 1.PUSH

// // 1. 
// var colours = ["Blue","Red","Green"];
// colours.push("Orange","Yellow");
// console.log(colours);

// //2.
// var numbers = [];
// numbers.push(5);
// numbers.push(10);
// numbers.push(15);
// console.log(numbers)

// //3.
// var stationary = ["Pen","Book"];
// stationary.push("Eraser","Scale");
// console.log(stationary)

//4.
// The push() add's the new element to the last of the array after completion of the array.

// 5.
// Yes, push() change the original array after adding the element .


// // 2. POP()

// //1.
// var number = [1,2,3,4,5];
// number.pop();
// console.log(number);
// number.pop();
// console.log(number)

// //2.
// var colours = ["Red", "Blue", "Green"];
// var removed = colours.pop();
// console.log(colours);
// console.log(removed);

// //3.
// var num = [100,200,300,400];
// var removed = num.pop();
// console.log(removed);
// console.log(num)

// //4.
// // pop() method removes and returns the last element of an array.

// //5 .
// // In JavaScript, calling pop() on an empty array returns undefined.


// // 3. UNSHIFT()

// //1.
// var subjects = ["CSS", "JavaScript"];
// subjects.unshift("HTML");
// console.log(subjects);

// //2.
// var numbers = [20 ,30];
// numbers.unshift(5,10)
// console.log(numbers)

// //3.
// var city = [];
// city.unshift("Junagadh");
// city.unshift("Rajkot");
// city.unshift("Gandhinagar");
// console.log(city)

// // 4.
// // the unshift  add the element at the startimg of the Array.

// //5.
// // yes, the unshift can add more than one element at the time 
// // Example:
// // let numbers = [30, 40];
// // numbers.unshift(10, 20);
// // console.log(numbers);
// // Explanation:
// // - unshift() adds elements at the beginning.
// // - It can accept multiple arguments.
// // - It modifies the original array.
// // - It returns the new length of the array.


// //4. shift()

// //1.
// var city = ["Junagadh","Rajkot","Jamangar","Gandhinagar"];
// var removed = city.shift();
// console.log(city);
// console.log(removed)

// //2.
// let num = [10, 20, 30, 40];
// var removedfirst = num.shift();
// var removedsecond = num.shift();
// console.log(num);
// console.log(removedfirst);
// console.log(removedsecond);

// //3.
// let fruit = ["Apple", "Banana", "Mango"];
// let removed = fruit.shift();
// console.log(fruit);
// console.log(removed)

// //4 .
// shift()	                          pop()
// Removes the first element.	      Removes the last element.
// Returns the removed element.	  Returns the removed element.
// Modifies the original array.	  Modifies the original array.

//5
// shift() returns the first element removed from the array.
// Example:
// let fruits = ["Apple", "Banana", "Mango"];
// let result = fruits.shift();
// console.log(result);
// Output:
// Apple
// If the array is empty, shift() returns undefined.

// 5. INDEXOF()

// //1.
// let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Papaya"];
// console.log(fruits.indexOf("Mango"));
// console.log(fruits.indexOf("Pineapple"));

// //2.
// let letters = ["A", "B", "C", "B", "D"];
// console.log(letters.indexOf("B"));

// //3.
// let students = ["Darsh", "Mohit", "Krish", "Tarang"];
// let result = students.indexOf("Darsh");
// console.log("Index:", result);

// //4.
// It returns -1 if the element is not found in the array.
// example:
// let numbers = [10, 20, 30];
// console.log(numbers.indexOf(50)); //-1

//5.
// It returns the index of the first occurrence of the element.
// let numbers = [10, 20, 30, 20, 40];
// console.log(numbers.indexOf(20));


//6. LAST INDEX OF()

// //1.
// let fruits = ["Apple", "Banana", "Mango", "Banana", "Orange", "Banana"];
// console.log(fruits.lastIndexOf("Banana"));

// //2.
// let letters = ["X", "Y", "Z", "Y", "X"];
// console.log(letters.lastIndexOf("Y"));
// console.log(letters.lastIndexOf("X"));

// //3.
// let numbers = [10, 20, 30, 20, 40];
// let result = numbers.lastIndexOf(20);
// console.log("Last index:", result);

//4.
// indexOf()                    	lastIndexOf()
// Searches from left to right.  	Searches from right to left.
// Returns the first occurrence.	Returns the last occurrence.
// Returns -1 if not found.	        Returns -1 if not found.

//5.
// We prefer lastIndexOf() when we want to find the position of the last occurrence of an element in an array.
// let numbers = [5, 10, 20, 10, 30];
// console.log(numbers.lastIndexOf(10));


//7. INCLUDES OF ()

// // //1.
// let friends = ["Mohit", "Krish", "Tarang", "Rahul"];
// let result = friends.includes("Mohit");
// console.log(result);

// //2 .
// let numbers = [11, 22, 33, 44];
// console.log(numbers.includes(33));
// console.log(numbers.includes(55));

// //3.
// let subjects = ["Python", "JavaScript", "HTML", "CSS"];
// console.log(subjects.includes("HTML"));
// console.log(subjects.includes("C++"));


// //4.
// The includes() method returns a Boolean value:
// - true – If the element is found.
// - false – If the element is not found.

// //5.
// Yes! includes() works with both numbers and strings. It checks whether the given value exists in the array.


// 8. reverse()

// //1.
// var nums = [1, 2, 3, 4, 5];
// nums.reverse();
// console.log(nums); 

// //2.
// var alphabet = ["A", "B", "C", "D"];
// alphabet.reverse();
// console.log(alphabet);

// //3.
// var city = ["Junagadh","Rajkot","Jamangar","Gandhinagar"];
// city.reverse();
// console.log(city);

//4.
//no, reverse() modifies the original array. It does not create a new array.

// //5.
// In-place means modifying the original array directly without creating a separate new array.
// let fruits = ["Apple", "Banana", "Mango"];
// fruits.reverse();
// console.log(fruits);

//9. sort() – Basic Version

// //1.
// var students = ["Arjun", "Jenil", "Mahir", "Krishna","Yug"];
// students.sort();
// console.log(students);

// //2.
// var animal = ["Dog", "Cat", "Elephant", "Ant"];
// animal.sort();
// console.log(animal);

// //3.
// var number = [40, 100, 5, 25];
// number.sort();
// console.log(number);

//4.
// sort() converts array elements into strings and compares them alphabetically (lexicographically), not numerically.

//5.
// Yes! sort() modifies the original array. It does not create a separate new array.


//10. join()

// //1.
// var subjects = ["HTML", "CSS", "JavaScript","Python"];
// var s = subjects.join(" | ");
// console.log(s); 

// //2.
// var subjects = ["HTML", "CSS", "JavaScript"];
// var s = subjects.join(" - ");
// console.log(s); 

// //3.
// var subjects = ["GITHUB", "HTML", "MATHS"];
// var s = subjects.join(" / ");
// console.log(s);

//4.
// If you do not pass a separator to join(), JavaScript uses a comma (,) by default.

//5.
// join() returns a string, not an array.

//11. concat()

// //1.
// var arr1 = [15, 25];
// var arr2 = [35, 45];
// var result = arr1.concat(arr2);
// console.log(result); // [1, 2, 3, 4]

// //2.
// var arr1 = [1, 2];
// var arr2 = [3, 4];
// var result = arr1.concat(arr2);
// console.log(result); // [1, 2, 3, 4]

// //3.
// var arr1 = [1,2];
// var arr2 = [3,4];
// var arr3 = [5,6];
// var initresult = arr1.concat(arr2);
// var finalresult = initresult.concat(arr3);
// console.log(finalresult);

//4.
// No. concat() does not modify the original arrays. It creates and returns a new combined array.

//5.                     
// Yes! You can combine multiple arrays using one concat() call.


//12. slice()

// //1.
// var num = [5, 10, 15, 20, 25, 30];
// var result = num.slice(2,5);
// console.log(result);

// //2.
// var num = [10,20,30,40,50];
// var newArray = num.slice(1,4);
// console.log("New Array:",newArray);
// console.log("Original Array:",num);

// //3.
// var num = [10,20,30,40,50];
// var newArray = num.slice(0,3);
// console.log(result);

//4.
// No. slice() does not modify the original array. It returns a new array.

//5.
// If you omit the second argument, slice() extracts elements from the starting index to the end of the array.

// 13 . SPLICE()

//1.
var students = ["Jenil","Mahir","Arjun"];
students.splice(1,0,"Krishna");
console.log(students);

//2.
var numbers = [10,20,30,40,50];
numbers.splice(1,2,100);
console.log(numbers);

//3.
var numbers = [100, 200, 300];
numbers.splice(1, 1, 250);
console.log(numbers);

// //4.
// slice()	                        splice()
// Extracts elements	            Adds or removes elements
// Does not modify original array	Modifies original array
// Returns a new array	            Returns removed elements

//5 .
// Yes. splice() directly modifies the original array.

//14. toString()

//1.
var movies = ["Avatar", "Titanic", "Inception", "Jawan"];
var result = movies.toString();
console.log(result);

//2.
var numbers = [1, 2, 3, 4];
var result = numbers.toString();
console.log(result);

//3.
var subjects = ["Python", "JavaScript", "HTML"];
console.log(subjects.toString());

// 4.
// toString()                  	    join()
// Converts array into string   	Converts array into string
// Uses commas by default	        Allows custom separators
// Cannot specify a separator   	Can specify a separator

// 5.
// A comma (,) is used as the default separator.

// 15. fill()

//1.
var numbers = [1, 2, 3, 4, 5, 6];
numbers.fill(10);
console.log(numbers);

//2.
var numbers = [1, 2, 3, 4, 5];
numbers.fill(0);
console.log(numbers);

//3.
var words = ["A", "B", "C", "D"];
words.fill("Hello");
console.log(words);

//4.
// Yes. fill() modifies the original array instead of creating a new array.

//5.
// Yes. We can use the starting and ending indexes to fill only a specific part.