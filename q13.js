
let Hindi = 90;
let English = 89;
let Maths = 92;
let Average = (Hindi + English + Maths)/3;

if (Hindi < 40 || English < 40 || Maths < 40){
    console.log("Fail");
}
 else if (Average >= 75){
    console.log("Distinction");
}
else if (Average >= 60){
    console.log("First Division");
}
else if (Average >= 50){
    console.log("Second Division"); 
}
else {
    console.log("Pass");
}