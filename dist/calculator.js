"use strict";
// addition
const add = (x, y) => x + y;
// substract
function sub(x, y) {
    return x - y;
}
// multiply
function mult(x, y) {
    return x * y;
}
// division
const divi = (x, y) => {
    if (y == 0) {
        throw new Error(`can not divided by zero(0)`);
    }
    return x / y;
};
// power
const pow = (base, exponion = 2) => {
    return Math.pow(base, exponion);
};
const calculater = (operator, a, b) => {
    switch (operator) {
        case "+": return add(a, b);
        case "-": return sub(a, b);
        case "*": return mult(a, b);
        case "/": return divi(a, b);
        case "^": return pow(a, b);
    }
};
console.log("Add:", calculater("+", 10, 10));
console.log("Substract:", calculater("-", 100, 50));
console.log("Multiply:", calculater("*", 2, 8));
console.log('Power:', calculater("^", 3, 8));
