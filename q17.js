

let Salary = 100000;
let Experience = 10;

if (Experience >= 10){
    bonus = Salary*20/100
} 
else if (Experience >= 5){
    bonus = Salary*10/100
}
else if (Experience >= 2){
    bonus = Salary*5/100
}
else {
    bonus = 0
}

let finalSalary = Salary + bonus;

console.log("Original salary :" , Salary);
console.log("Bonus :" , bonus);
console.log("Final Salary :" , finalSalary);