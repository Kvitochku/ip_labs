let n = number(prompt("Введіть n:"));
for (let i=0; i<n; j++){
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
let a = number(prompt("Введіть значення а:"));
let r = number(prompt("Введіть співвідношення r:"));
let count = number(prompt("Введіть кількість n:"));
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
    let op = prompt(Введіть операць. (+,-,*,/,%) або end вихід:);
    if (op===null || op.trim() === "end") break;
    
    let x = number(prompt("1 chuslo:"));
    let y = number(prompt("2 chuslo:"));
    let result;
    switch (op) {
        case "+";
        result = x + y;            
            break;
    case "-";
        result = x - y;            
            break;
            case "*";
        result = x * y;            
            break;
            case "/";
        result = y !==0?x/y : "Pomulka dilennya na 0";          
            break;
            case "%";
        result = y !==0?x%y : "Pomulka dilennya na 0";            
            break;
        default:
            result = "Невідома операція";
    }
    console.log(x + " " + op + " " + y + " = " result);
    alert("Результат: " + result);
    
}
