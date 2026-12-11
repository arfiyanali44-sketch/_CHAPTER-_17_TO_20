//  [CHAPTER # 17 TO 20]
//  Q1
// var epmty = [[]]
 
//  Q2
// var number = [
//     [0,1,2,3],
//     [1,0,1,2],
//     [2,1,0,1]
// ];

// document.write(number[0] + "<br>");
// document.write(number[1] + "<br>");
// document.write(number[2] + "<br>");

//  Q3
// for (var i = 1; i <= 10; i++) {
//     document.write(i + "<br>");
// };

//  Q4
// var table = +prompt("Enter a number to show its multiplication table");
// var length = +prompt("Enter length multiplication table");

// for(var i = 1; i <= length; i++){
//     document.write(table + " x " + i + " = " + (table * i) + "<br>");
// };

//  Q5
// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
// for (var i = 0; i < fruits.length; i++) {
//     document.write(fruits[i] + "<br>");
// };

// document.write("<br>");

// for (var i = 0; i < fruits.length; i++) {
//     document.write("Element at index " + i + " is " + fruits[i] + "<br>");
// };

//  Q6
// document.write("<h3>Counting:</h3>");

// for (var i = 1; i <= 15; i++) {
//     document.write(i + ", ");
// }

// document.write("<h3>Reverse counting:</h3>");

// for (var i = 10; i >= 1; i--) {
//     document.write(i + ", ");
// }

// document.write("<h3>Even:</h3>");

// for (var i = 0; i <= 20; i = i + 2) {
//     document.write(i + ", ");
// }

// document.write("<h3>Odd:</h3>");

// for (var i = 1; i <= 19; i = i + 2) {
//     document.write(i + ", ");
// }

// document.write("<h3>Series:</h3>");

// for (var i = 2; i <= 20; i = i + 2) {
//     document.write(i + "k, ");
// }


//  Q7
// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var search = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
// var found = false;

// for (var i = 0; i < A.length; i++) {

//     if (A[i] == search) {
//         document.write(search + " is available at index " + i + " in our bakery");
//         found = true;
//         break;
//     }

// }

// if (found == false) {
//     document.write("We are sorry. " + search + " is not available in our bakery");
// }

//  Q8
// var A = [24, 53, 78, 91, 12];
// var largest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }
// document.write("Array items: " + A + "<br>");
// document.write("The largest number is: " + largest);

// Q9
// var A = [24, 53, 78, 91, 12];
// var smallest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }
// document.write("Array items: " + A + "<br>");
// document.write("The smallest number is: " + smallest);

//  Q10
// for (var i = 5; i <= 100; i += 5) {
//     document.write(i + ", ");
// }
// [CHAPTER # 17 TO 20 END]