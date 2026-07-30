//comparison operators
// Comparison operators are used to compare two values and return a boolean value (true or false) based on the comparison.
let a = 10;
let b = 20;

console.log(a == b); // Output: false (equal to)
console.log(a != b); // Output: true (not equal to)
console.log(a > b);  // Output: false (greater than)
console.log(a < b);  // Output: true (less than)
console.log(a >= b); // Output: false (greater than or equal to)
console.log(a <= b); // Output: true (less than or equal to)

// Strict equality and inequality operators
let x = '10';
let y = 10;

console.log(x === y); // Output: false (strict equal to, checks value and type)
console.log(x !== y); // Output: true (strict not equal to, checks value and type)
console.log(x == y); // Output: true (equal to, checks value only)
console.log(x != y); // Output: false (not equal to, checks value only)
console.log(x > y);  // Output: false (greater than, checks value only)