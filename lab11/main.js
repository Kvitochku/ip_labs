function findMax(a, b) {
    if (a > b) {
        return a;
    }
    return b;
}

console.log("Завдання 1");
console.log("Максимальне з 15 і 8:", findMax(15, 8));

const subtract = function(a, b) {
    return a - b;
};

console.log("Завдання 2");
console.log("20 - 7 =", subtract(20, 7));

const sqrt = (n) => Math.sqrt(n);

console.log("Завдання 3");
console.log("Корінь з 81 =", sqrt(81));

function geometricProgression(n, a, r) {
    if (n === 1) {
        return a;
    }
    return a * r ** (n - 1) + geometricProgression(n - 1, a, r);
}

console.log("Завдання 4");
console.log("Сума 5 членів (a = 2, r = 3):", geometricProgression(5, 2, 3));

function createDivider(divisor) {
    return function(number) {
        return number / divisor;
    };
}

console.log("Завдання 5");
const divideBy2 = createDivider(2);
const divideBy5 = createDivider(5);
console.log("divideBy2(10) =", divideBy2(10));
console.log("divideBy5(100) =", divideBy5(100));

function processSet(set, callback) {
    const result = new Set();
    for (let item of set) {
        result.add(callback(item));
    }
    return result;
}

console.log("Завдання 6");
const numbers = new Set([1, 2, 3, 4, 5]);
console.log("Початкова множина:", numbers);
console.log("Квадрати:", processSet(numbers, x => x * x));
console.log("Помножені на 10:", processSet(numbers, x => x * 10));
