
var birthYear = prompt("Enter your birth year:");


var currentYear = new Date().getFullYear();

var age = currentYear - birthYear;


if(age >= 18){
    alert("Your age is: " + age + ". You are eligible.");
} else {
    alert("Your age is: " + age + ". You are not eligible.");
}