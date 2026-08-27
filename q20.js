

let firstNumber = 25;
let secondNumber = 12;
Operator = "%";

switch (Operator) {
    case "+":
        console.log(firstNumber + secondNumber);
        break;
    case "-":
        console.log(firstNumber - secondNumber);
        break;
    case "*":
        console.log(firstNumber * secondNumber);
        break;
    case "/":
         if (secondNumber === 0) {
            console.log("Cannot divided by zero");
        } else {
            console.log(firstNumber / secondNumber);
       }
        break;
    case "%":
        console.log(firstNumber % secondNumber);
        break;
    default:
        console.log("Invalid operator")
}