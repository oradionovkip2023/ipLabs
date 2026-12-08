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


