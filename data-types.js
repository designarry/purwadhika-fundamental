/* Data Types in JavaScript: */
// primitives: string, number, boolean, null, undefined, symbol
// string: sequence of characters, used for storing and manipulating text using '...' or "..." or `...`
let message = 'Hello, 123!';
let text = "12345";
let discount = `501`;
console.log(typeof message);
console.log(typeof text);
console.log(typeof discount);
// number: used for storing and manipulating numeric values
let point = 10;
console.log(typeof point);
// boolean: used for storing true or false values
let isGraduated = true;
let isMarried = false;
console.log(typeof isGraduated);
console.log(typeof isMarried);
// null: represents the intentional absence of any object value
let emptyValue = null;
console.log(emptyValue); // Output: object (this is a known quirk in JavaScript)
// undefined: represents a variable that has been declared but has not yet been assigned a value
let uninitializedVariable;
console.log(uninitializedVariable);
// non-primitives: object, array, function