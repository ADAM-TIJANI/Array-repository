// //Q1 array definition
// console.log("array is an object type designed for storing data collections");
// // 3 examples
// let fruits = ["apple", "banana", "cherry"];
// let numbers = [1, 2, 3, 4, 5];
// let mixedArray = ["apple", 4, true];
// //result
// console.log(fruits);
// console.log(numbers);
// console.log(mixedArray);

// //Q2 three different ways to create an array
// // 3 examples
// let arrayLiteral = ["Adam", "Haleim", "Jaffar"];
// let arrayConstructor = new Array("excellent", "very good", "good");
// let arrayFromString = Array.from("good morning");
// //result
// console.log(arrayLiteral);
// console.log(arrayConstructor);
// console.log(arrayFromString);

// //Q3 what data type you can store inside an array
// console.log("You can store any data type inside an array, including numbers, strings, booleans, objects, arrays, functions, null, and undefined.");
// // 3 examples
// let mixed = [42, "Hello", true];
// console.log(mixed);

// color=[]
// color[0]="red"
// color[1]="green"
// color[2]="blue"
// //result
// console.log(color);

// //Q4 What is the difference between an array and a single variable?
// //  Explain in your own words and give one code example to support your answer.
// console.log("A single variable stores only one value at a time. An array can store multiple values in one variable, using indexes to access each value.")
// //example
// // Single variable
// let fruit = "Apple";
// console.log(fruit);

// // Array variable
// let vegetables = ["carrot", "onion", "potato"];
// console.log(fruits);



// //level 2
// //Q1: How do you access specific items from an array? 
// // Write a program that prints the first and last elements of your array. 

// // Create an array
// let faculty = ["Agriculture", "Computer science", "Economy", "Literature", "Medicine"];
// // Access the first element (index 0)
// let firstFaculty = faculty[0];
// // Access the last element (index length - 1)
// let lastFaculty = faculty[faculty.length - 1];
// // Print the first and last elements
// console.log("First faculty:", firstFaculty);
// console.log("Last faculty:", lastFaculty);


// //Q2: How do you change a value in an array?
// //Change one of the elements in your array and print the new array.
// console.log("changing a value in an array is possible by accessing the element using its index and then assigning a new value to it")
// // Create an array
// let sport = ["Foot ball", "Sking", "Tennis", "Volly ball", "Hand ball"];
// // Change the last element (index 1)
// sport[4] = "Swiming";
// // Print the new array
// console.log("Update", sport);


// //Q3: What does .length do?
// //Write a program that shows how many items are in your array.
// console.log("The (.length) property tells you how many items (elements) are in an array.")
// // Create an array
// let animals = ["Cat", "Dog", "Elephant", "Lion", "Tiger"];
// // Use .length to find the number of items
// let total = animals.length;
// // Print the number of items
// console.log("the total number of animals in the array is:", total);


// //Q4: How can you add a new element to the end of an array without using .push()?
// //Use array index assignment instead.
// console.log("You can add a new element to the end of an array by assigning a value to the next available index, which is the array’s length (array[array.length])")
// // Create an array
// let cities = ["Kigali", "Nairobi", "Lagos"];
// // Add a new element at the end using array index
// cities[cities.length] = "Cairo";
// // Print the updated array
// console.log("Updated cities array:", cities);



// //level 3
// // Q1: Write a program that prints all elements in an array using three different loops: ● for loop ● for...of loop ● while loop
// console.log("for loop → Uses an index to access each element")
// console.log("for...of loop → Directly gives you each element in the array without using an index.")
// console.log("while loop → Continues looping as long as a condition is true")
// // Create an array
// let food = ["Apple", "Banana", "Mango", "Orange"];
// // 1️⃣ Using a for loop
// console.log("Using for loop:");
// for (let i = 0; i < food.length; i++) {
//   console.log(food[i]);
// }
// // 2️⃣ Using a for...of loop
// console.log("\nUsing for...of loop:");
// for (let content of food) {
//   console.log(content);
// }
// // 3️⃣ Using a while loop
// console.log("\nUsing while loop:");
// let i = 0;
// while (i < food.length) {
//   console.log(food[i]);
//   i++;
// }


// //Q2: Write a program that prints all numbers in an array multiplied by 2 using a loop.
// // Create an array of numbers
// let number = [2, 4, 6, 8, 10];
// // Loop through the array and multiply each number by 2
// console.log("Numbers multiplied by 2:");
// for (let i = 0; i < numbers.length; i++) {
//   console.log(numbers[i] * 2);
// }

// //Q3: Create an array of names and print each name in uppercase using a loop.
// // Create an array of names
// let names = ["Adam", "Mary", "John", "Sarah"];
// // Loop through the array and print each name in uppercase
// console.log("Names in uppercase:");
// for (let i = 0; i < names.length; i++) {
//   console.log(names[i].toUpperCase());
// }

//Q4: Write a program that counts how many items are in an array without using .length. Use
//a loop to count them.
// Create an array
// let items = ["Apple", "Banana", "Mango", "Orange", "Pineapple"];
// // Variable to store the count
// let count = 0;
// // Use a loop to count items
// for (fruit of items) {
//   count++;
// }
// // Print the total count
// console.log("Number of items in the array:", count);

// let num = [25, 7, 42, 19, 33, 5, 60];
// let sum = 0;
// for (let i = 0; i < num.length; i++) {
//   sum += num[i];
// }
// let average = sum / num.length;
// console.log("Average:", average);



// //Q5: Create an array of numbers and use a loop to find the largest and smallest number.
// // Create an array of numbers
// let nums = [25, 7, 42, 19, 33, 5, 60];
// // Assume the first number is both the smallest and largest
// let smallest = numbers[0];
// let largest = numbers[0];
// // Loop through the array to find the real smallest and largest
// for (let i = 1; i < nums.length; i++) {
//   if (numbers[i] < smallest) {
//     smallest = numbers[i];}
//   if (numbers[i] > largest) {
//     largest = numbers[i];}
// }
// // Print the results
// console.log("Smallest number:", smallest);
// console.log("Largest number:", largest);


//level 4
//Q1: What do these array methods do?
//Write code examples for each of the following:
//● .push()
//● .pop()
//● .shift()
//● .unshift()
console.log(".push() → Adds one or more elements to the end of an array and returns the new length of the array.");
let colors = ["red", "green", "blue"];
colors.push("yellow");
console.log("After push:", colors);

console.log(".pop() → Removes the last element from an array and returns that element.");
let lastColor = colors.pop();
console.log("After pop:", colors);

console.log(".shift() → Removes the first element from an array and returns that element.");
let firstColor = colors.shift();
console.log("After shift:", colors);

console.log(".unshift() → Adds one or more elements to the beginning of an array and returns the new length of the array.");
colors.unshift("purple");
console.log("After unshift:", colors);

//Q15. How can you find the position of an item in an array?
//Use .indexOf() and .includes().
console.log("You can find the position (index) of an item in an array using the .indexOf() method. You can also use .includes() to check if the item exists in the array, but it doesn’t give the position — only a true/false answer.")
//example
let veggies = ["carrot", "broccoli", "spinach", "potato"];
let index = veggies.indexOf("spinach");
console.log("Index of spinach is:", index);

let hasPotato = veggies.includes("potato");
console.log("this array includes potato:", hasPotato);


//Q16. How can you remove or copy parts of an array?
//Try using .slice() and .splice().
//Explain the difference between them.
//slice
console.log(".slice() — Copy parts of an array (without changing the original)")
let frui = ["apple", "banana", "cherry", "date"];
let copyFruits = frui.slice(1, 3);
console.log(copyFruits);
console.log(frui);
//splice
console.log(".splice() — Remove, replace, or add elements (changes the original array)")
let fru = ["apple", "banana", "cherry", "date"];
let removed = fru.splice(1, 3, "grape", "kiwi");
console.log(removed);
console.log(fru); 


//Q17. How can you combine two arrays together?
//Search and demonstrate using .concat() or the spread operator (...).
console.log("You can combine two arrays in JavaScript using either the .concat() method or the spread operator (...).")
// Using .concat()
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
let combined1 = array1.concat(array2);
console.log("Combined using concat():", combined1);
// Using the spread operator (...)
let combined2 = [...array1, ...array2];
console.log("Combined using spread operator:", combined2);


//Q18. How can you check whether a variable is an array or not?
//Use .isArray() and explain when it’s useful.
console.log("You can check if a variable is an array using Array.isArray() in JavaScript.")
//example
let var1 = [1, 2, 3];
let var2 = "Hello, World!";
console.log("Is var1 an array?", Array.isArray(var1)); // true
console.log("Is var2 an array?", Array.isArray(var2)); // false


//Q19. How can you reverse the order of items in an array?
//Use .reverse() and print the new order.
console.log("You can reverse the order of elements in an array using the .reverse() method in JavaScript.")
//example
let letters = ["A", "B", "C", "D", "E"];
letters.reverse();
console.log("Reversed array:", letters);

//Q20. How can you sort an array of strings alphabetically?
//Use .sort() and print the sorted list.
console.log("You can sort an array of strings alphabetically using the .sort() method.")
//example
let animals = ["dog", "cat", "elephant", "bee", "ant"];
animals.sort();
console.log("Sorted array:", animals);

//Q21. How can you sort an array of numbers correctly?
//Search how to use a custom function inside .sort() to handle numbers.
console.log("To sort numbers correctly, you need to use a custom comparison function inside .sort().")
//example
let nums = [25, 7, 42, 19, 33, 5, 60];
nums.sort(function(a, b) {
  return a - b;
});
console.log("Sorted numbers:", nums);

//Q22. How can you convert an array into a single string?
//Use .toString() and compare it with .join().
console.log("You can convert an array into a single string using .toString() or .join().")
//example
let words = ["Hello", "world", "this", "is", "JavaScript"];
let str1 = words.toString();
console.log("Using toString():", str1);
let str2 = words.join(" ");
console.log("Using join():", str2);

//Q23. How can you remove a specific item from an array by its name or value?
//Use .indexOf() with .splice() to remove it.
console.log("You can remove a specific item from an array by first finding its index using .indexOf(), and then removing it using .splice().")
//example
let colorsArr = ["red", "green", "blue", "yellow"];
let indexToRemove = colorsArr.indexOf("blue");
if (indexToRemove !== -1) {
  colorsArr.splice(indexToRemove, 1);
}
console.log("Array after removal:", colorsArr);

//Q24. How can you add multiple elements at once to an array?
//Use .push() with multiple arguments or .concat().
console.log("You can use .push() with multiple arguments or use .concat() to combine arrays.")
//example
let arr = [1, 2, 3];
arr.push(4, 5, 6);
console.log("After push:", arr);
let newArr = arr.concat([7, 8, 9]);
console.log("After concat:", newArr);

//Q25. How can you fill an array with the same value?
//Use .fill() to create or update array items.
console.log("You can use the .fill() method to create or update all items in an array with the same value.")
//example
let filledArray = new Array(5).fill("Hello");
console.log("Filled array:", filledArray);
let updateArray = [1, 2, 3, 4, 5];
updateArray.fill(0);
console.log("Updated array:", updateArray);

//Q26. How can you find the first and last positions of an element that repeats?
//Use .indexOf() and .lastIndexOf() on an array with repeated values.
console.log("You can find the first and last positions of a repeated element using .indexOf() and .lastIndexOf()")
//example
let lettersArr = ["A", "B", "C", "A", "D", "B", "A"];
let firstPos = lettersArr.indexOf("A");
let lastPos = lettersArr.lastIndexOf("A");
console.log("First position of A:", firstPos);
console.log("Last position of A:", lastPos);

//Q27. How can you combine all array elements into one string?
//Use .join() to display them in one line separated by commas or spaces.
console.log("You can use the .join() method to combine all elements of an array into a single string. You can also specify a separator (like a comma, space, or dash).")
//example
let elements = ["Fire", "Water", "Earth", "Air"];
let combinedWithComma = elements.join(", ");
console.log("Combined with commas:", combinedWithComma);
let combinedWithSpace = elements.join(" ");
console.log("Combined with spaces:", combinedWithSpace);
let combinedWithDash = elements.join(" - ");
console.log("Combined with dashes:", combinedWithDash);




