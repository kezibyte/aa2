// School Event Entry Check
let answer = prompt("Are you wearing your school ID? (yes/no)");
answer = answer.toLowerCase();

if (answer === "yes") {
    document.getElementById("output").innerHTML += "<p>Welcome to the event!</p>";
}


//  Jeepney Fare Discount

let student = prompt("Are you a student? (yes/no)");
let senior = prompt("Are you a senior citizen? (yes/no)");

student = student.toLowerCase();
senior = senior.toLowerCase();

if (student === "yes" || senior === "yes") {
    document.getElementById("output").innerHTML += "<p>You get a discounted fare.</p>";
} else {
    document.getElementById("output").innerHTML += "<p>You will pay the regular fare.</p>";
}



// Quiz Grade Evaluator
let score = Number(prompt("Enter your quiz score (0-100):"));

if (score < 0 || score > 100) {
    document.getElementById("output").innerHTML += "<p>Invalid score</p>";
} else if (score >= 90) {
    document.getElementById("output").innerHTML += "<p>Excellent</p>";
} else if (score >= 75) {
    document.getElementById("output").innerHTML += "<p>Good job</p>";
} else if (score >= 60) {
    document.getElementById("output").innerHTML += "<p>You passed</p>";
} else {
    document.getElementById("output").innerHTML += "<p>You need to review</p>";
}



// Data Promo Selector
let choice = prompt("Choose a data promo (A, B, or C):");
choice = choice.toUpperCase();

switch (choice) {
    case "A":
        document.getElementById("output").innerHTML += "<p>1GB for 1 day</p>";
break;
case "B":
    document.getElementById("output").innerHTML += "<p>5GB for 7 days</p>";
break;
case "C":
    document.getElementById("output").innerHTML += "<p>10GB for 30 days</p>";
break;
default:
    document.getElementById("output").innerHTML += "<p>Invalid choice.</p>";
}



//  Vowel Counter in Your Name
let name = prompt("Enter your full name:");
name = name.toLowerCase();
let voweCount = 0
for (let i = 0; i < name.length; i++) {
    if (
        name[i] === "a" ||
        name[i] === "e" ||
        name[i] === "i" ||
        name[i] === "o" ||
        name[i] === "u"
) {
vowelCount++;
}
}

document.getElementById("output").innerHTML +=
"<p>Your name contains " + vowelCount + " vowels.</p>";



//  Username Validator

let username = prompt("Enter a username:");
let hasSpace = false;

for (let i = 0; i < username.length; i++) {
    if (username[i] === " ") {
        hasSpace = true;
    }
}

if (hasSpace) {
    document.getElementById("output").innerHTML +=
    "<p>Username must not contain spaces.</p>";
} else if (username.length < 6) {
    document.getElementById("output").innerHTML +=
    "<p>Username must be at least 6 characters.</p>";
} else {
    document.getElementById("output").innerHTML +=
    "<p>Valid username.</p>";
}



//Secure Login System

let correctPassword = "Grade9JS";
let attempts = 0;
let inputPassword;

while (attempts < 3) {
    inputPassword = prompt("Enter your password:");

if (inputPassword === correctPassword) {
    document.getElementById("output").innerHTML +=
    "<p>Login successful.</p>";
break;
} else {
    attempts++;
}
}

if (attempts === 3 && inputPassword !== correctPassword) {
    document.getElementById("output").innerHTML +=
    "<p>Account locked.</p>";
}
