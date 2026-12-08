//завдання 1
let a = prompt("Введіть сторону матриці  ");
let b = 0;
let c = [];
for (let i = 0; i < a; i++) { (a%2) ? (b = b): (b = !b);
    for (let j = 0; j < a; j++) {
    (b = !b ? 1 : 0);
    c.push(b);
}
console.log(c.join(" "));
c = []; }

//завдання 2
let z = Number(prompt("Введіть перший елемент (a):"));
let r = Number(prompt("Введіть співвідношення (r):"));
let n = Number(prompt("Введіть кількість членів (n):"));

let sum = 0;
let series = "";

for (let i = 0; i < n; i++) {
let term = z * (r ** i);
sum += term;
series += term + (i < n - 1 ? " + " : "");
}

console.log("Числовий ряд: " + series);
console.log("Сума ряду: " + sum);


//завдання 3
while (true) {
let op = prompt("Введіть операцію (+, -, *, /, %) або 'end' для виходу:");

if (op === "end") {
    break;
}

let num1 = Number(prompt("Введіть перше число:"));
let num2 = Number(prompt("Введіть друге число:"));

switch (op) {
    case "+":
        console.log(num1 + num2);
        break;
    case "-":
        console.log(num1 - num2);
        break;
    case "*":
        console.log(num1 * num2);
        break;
    case "/":
        console.log(num1 / num2);
        break;
    case "%":
        console.log(num1 % num2);
        break;
    default:
        console.log("Невідома операція");
}
}