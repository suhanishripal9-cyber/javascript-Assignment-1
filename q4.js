
let  price = 500;
let quantity = 2;
let Total = price*quantity;
let discount = Total*10/100;
let finalbill = Total - discount;

console.log("Original Bill = " , Total);
console.log("Discount Amount = " , Total*10/100);
console.log("Final Bill =" ,finalbill);
