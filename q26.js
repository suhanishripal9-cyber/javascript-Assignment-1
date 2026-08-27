

let choice = 1;
let quantity = 5;
let item;
let price;
let total;

switch (choice) {
    case 1:
        item = "Burger";
        price = 150;
        break;
    case 2:
        item = "Pizza";
        price = 250;
        break;
    case 3:
        item = "Pasta";
        price = 180;
        break;
    case 4:
        item = "Sandwich";
        price = 120;
        break;
    default:
        console.log("Invalid choic");
}
total = price * quantity;

console.log("Item :" + item);
console.log("Quantity:" + quantity);
console.log("Total:" + total);
