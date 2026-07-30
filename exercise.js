//rectangle
let rectangleLength = 5
let rectangleWidth = 3
//area
console.log(rectangleLength * rectangleWidth); // Output: 15
//perimeter
console.log(2*(rectangleLength + rectangleWidth)); // Output: 16

//circle
let circleRadius = 5
//diameter = 2 * radius
console.log(2 * circleRadius); // Output: 10
//circumference = 2 * π * radius
console.log(2 * Math.PI * circleRadius .toFixed(2)); // Output: 31.42
//area of circle = π * radius^2
console.log(Math.PI * circleRadius ** 2 .toFixed(2)); // Output: 78.54

//triangle
let angleA = 80
let angleB = 65
//angles of triangle
console.log(180 - (angleA + angleB)); // Output: 35

//convert days to years, months and days (notes: 1 year = 365 days, 1 month = 30 days)
let totalDaysA = 400
let yearsA = (totalDaysA / 365)
let monthsA = ((totalDaysA - 365) / 30)
let daysA = (totalDaysA % 365) % 30
console.log(totalDaysA.toFixed(0) + " days " + " -> " + yearsA.toFixed(0) + " years " + monthsA.toFixed(0) + " months " + daysA.toFixed(0) + " days ");

let totalDaysB = 366
let yearsB = (totalDaysB / 365)
let monthsB = ((totalDaysB - 365) / 30)
let daysB = (totalDaysB % 365) % 30
console.log(totalDaysB.toFixed(0) + " days " + " -> " + yearsB.toFixed(0) + " years " + monthsB.toFixed(0) + " months " + daysB.toFixed(0) + " days ");

//get difference between dates in days
let date1 = "20-01-2022"
let date2 = "22-01-2022"
console.log (parseInt(date2) - parseInt(date1))

