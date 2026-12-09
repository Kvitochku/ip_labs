let n = Number(prompt("Введіть n:"));
for (let i = 0; i < n; i++){
    let row = "";
    for (let j = 0; j<n; j++){
        if ((i+j)%2===0){
            row = row + "1";
        } else {
            row = row + "0";
        }
        if (j<n-1){
            row = row + " ";
        }
    }
    console.log(row);
    
}
let a = Number(prompt("Введіть значення а:"));
let r = Number(prompt("Введіть співвідношення r:"));
let count = Number(prompt("Введіть кількість n:"));
let sum = 0;
let terms = [];
let term = a;
for (let k = 0; k < count; k++){
    terms.push(term);
    sum += term;
    term *=r;
}
console.log("Ряд: "+ terms.join(" + "));
console.log("Сума S = " + sum);
alert("Сума ряду: " + sum);

while (true) {
    let op = prompt( "Введіть операцію (+,-,*,/,%) або end вихід:");
    if (op===null || op.trim() === "end") break;
    
    let x = Number(prompt("1 chuslo:"));
    let y = Number(prompt("2 chuslo:"));
    let result;
    switch (op) {
        case "+":
        result = x + y;            
            break;
    case "-":
        result = x - y;            
            break;
            case "*":
        result = x * y;            
            break;
            case "/":
        result = y !==0?x/y : "Pomulka dilennya na 0";          
            break;
            case "%":
        result = y !==0?x%y : "Pomulka dilennya na 0";            
            break;
        default:
            result = "Невідома операція";
    }
    console.log(x + " " + op + " " + y + " = " + result);
    alert("Результат: " + result);
    
}
