//let num1 = 5;
//let num2 = 10;
//let sum = num1 + num2;
//console.log("The sum of", num1, "and", num2, "is:", sum);
//let nname = "Sohug"
//console.log("Hello, " + nname + "! Welcome to the JavaScript world.");

//let age = 17;
//if (age >= 18) {
//console.log("You are eligible to vote.");
//} else {
// console.log("Sorry You are not eligible to vote yet.");
//}
//for (let i = 1; i <= 5; i++) {
    //console.log("Iteration number:", i);
//}
//let fruits = ["Apple", "Banana", "Cherry"];
//for (let fruit of fruits) {
    //console.log("I like", fruit);
//};
//function greet(name) {
//console.log("Hello, " + name + "! Welcome to the JavaScript world.");
//}
//greet("Sohug");

//let num = 17;
//if (num % 2 === 0) {
   // console.log(num + " is an even number.");
//} else {
 //   console.log(num + " is an odd number.");
//}

let numbers = [7, 9, 2, 5, 1, 29];

let max = numbers[0];
let min = numbers[0];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
    if (numbers[i] < min) {
        min = numbers[i];
    }
    sum += numbers[i];
}

let avg = sum / numbers.length;

console.log("max:", max, "min:", min, "avg:", avg);