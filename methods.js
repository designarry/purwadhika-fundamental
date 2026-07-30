//string built in methods
//.slice(startIndex, endIndex) -> extracts a section of a string and returns it as a new string, without modifying the original string.
let message = 'Hello Sindhu, how are you doing?';
console.log(message.slice(0, 5)); // Output: Hello  
//.toUpperCase(), .toLowerCase() -> converts a string to uppercase or lowercase letters.
let text = "Hello Sindhu"
console.log(text.toUpperCase());
//.replace(searchValue, newValue) -> replaces a specified value with another value in a string.
let str = "Hello Sindhu";
console.log(str.replace("Sindhu", "******"));
//.indexof & .lastindexof -> returns the index of the first or last occurrence of a specified value in a string.
let str1 = "Hello Sindhu, how are you doing?";
console.log(str1.indexOf("Sindhu")); // Output: 6
console.log(str1.lastIndexOf("o")); // Output: 22
//split() -> splits a string into an array of substrings based on a specified separator.
let str2 = "Hello Sindhu, how are you doing?";
console.log(str2.split(" ")); // Output: ["Hello", "Sindhu,", "how", "are", "you", "doing?"]
//.join() -> joins the elements of an array into a string, using a specified separator.
let arr = ["Hello", "Sindhu,", "how", "are", "you", "doing?"];
console.log(arr.join(" ")); // Output: Hello Sindhu, how are you doing?

//Number built in methods
//.toString() -> converts a number to a string.
let num = 123;
console.log(num.toString());
//.toFixed() -> formats a number to a specified number of decimal places.
let num1 = 123.456;
console.log(num1.toFixed(2)); // Output: 123.46
//.parseInt() -> parses a string and returns an integer.
let str3 = "123";
console.log(parseInt(str3));
//.number() -> converts a string to a number.
let str4 = "123BCA  ";
console.log(Number(str4)); // Output: 123