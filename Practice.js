
// 1. Conditional Statements (if, else if, else)

let age = 18;

if (age < 18) {
    console.log("You are a minor.");
} else if (age === 18) {
    console.log("You just became an adult!");
} else {
    console.log("You are an adult.");
}


// 2. Switch Statement

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid day");
}


// 3. For Loop

for (let i = 1; i <= 5; i++) {
    console.log("Iteration:", i);
}


// 4. While Loop

let count = 1;

while (count <= 3) {
    console.log("Count:", count);
    count++;
}


// 5. Do-While Loop

let num = 5;

do {
    console.log("Number:", num);
    num--;
} while (num > 0);


// 6. Factorial Using For Loop

let number = 5;
let factorial = 1;

// Calculate factorial
for (let i = number; i >= 1; i--) {
    factorial *= i;
}

console.log(`The factorial of ${number} is ${factorial}`);

// Display message using conditional statements

if (factorial < 10) {
    console.log("The factorial is small.");
} else if (factorial >= 10 && factorial <= 100) {
    console.log("The factorial is moderate.");
} else {
    console.log("The factorial is large.");
}


// 7. Number Guessing Game

let systemGenerateNumber = Math.floor(Math.random() * 10) + 1;

let userNumber;

do {
    userNumber = parseInt(prompt("Enter a number between 1 and 10"));

    console.log(userNumber);

    if (userNumber < systemGenerateNumber) {
        console.log("Too low! Try again.");
    } else if (userNumber > systemGenerateNumber) {
        console.log("Too high! Try again.");
    }

} while (userNumber !== systemGenerateNumber);

console.log("Correct! You guessed the number.");


// 8. Pyramid Pattern

function generatePyramid(rows) {

    for (let i = 1; i <= rows; i++) {

        let line = "";

        // Add spaces
        for (let space = 1; space <= rows - i; space++) {
            line += " ";
        }

        // Increasing numbers
        for (let num = 1; num <= i; num++) {
            line += num;
        }

        // Decreasing numbers
        for (let num = i - 1; num >= 1; num--) {
            line += num;
        }

        console.log(line);
    }
}

generatePyramid(5);
