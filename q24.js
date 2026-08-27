

let balance = 50000;
let withdrawAmount = 10000;

if(withdrawAmount > 0 && withdrawAmount <= balance){
    balance = balance - withdrawAmount ;
    console.log("Withdrawal successful");
     console.log("Remaining balance: " + balance);   
}else {
    console.log("Invalid withdrawal");
}