//завдання 1
function calculateSum(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    return sum;
}

//завдання 2
const multiply = function (a, b) {
    return a * b;
};

//завдання 3
const power = (a, b) => a ** b;

//завдання 4
function harmonicSeries(n) {
    if (n <= 0) {
        return 0;
    }

    return 1 / n + harmonicSeries(n - 1);
}

//завдання 5
function createMultiplier(multiplier) {
    return function (number) {
        return number * multiplier;
    };
}

//завдання 6
function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}

console.log("Сума чисел від 1 до 5:", calculateSum(5));
console.log("Добуток 3 і 4:", multiply(3, 4));
console.log("2 у степені 3:", power(2, 3));
console.log("Сума перших 5 членів гармонічного ряду:", harmonicSeries(5));

const double = createMultiplier(2);
console.log("Подвоєне число 6:", double(6));

processSet(new Set([1, 2, 3]), element => {
    console.log("Елемент множини:", element);
});