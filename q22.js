

let choice = 3;
let num1 = 20;
let num2 = 5;

switch(choice){
    case 1 :
        console.log("Addition" , num1 + num2);
        break;
         case 2 :
        console.log("Subtraction" , num1 - num2);
        break;
         case 3 :
        console.log("Multiplication" , num1 * num2);
        break;
         case 4 :
         if (num2  === 0) {
            console.log("Cannot divided by zero");
        } else {
            console.log(num1 / num2);
        }
            break;
         case 5 :
        console.log("MOdulus" , num1 % num2);
        break;
        default:
            console.log("Invalid choice")
}

