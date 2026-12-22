
// =====================================
// TASK 1: COLOR CHANGING BUTTON
// =====================================

const colorBtn = document.getElementById("colorBtn");

const colors = [
    "#536dfe",
    "#e84393",
    "#00b894",
    "#e17055",
    "#6c5ce7"
];

let colorIndex = 0;

colorBtn.addEventListener("click", function() {

    colorIndex = (colorIndex + 1) % colors.length;

    colorBtn.style.backgroundColor = colors[colorIndex];

});

// =====================================
// TASK 2: TIME-BASED GREETING
// =====================================

const greetBtn = document.getElementById("greetBtn");

const greetingMessage = document.getElementById("greetingMessage");

greetBtn.addEventListener("click", function() {

    const currentHour = new Date().getHours();

    let greeting;

    if (currentHour < 12) {

        greeting = "Good Morning! ☀️";

    }
    else if (currentHour < 17) {

        greeting = "Good Afternoon! 🌤️";

    }
    else {

        greeting = "Good Evening! 🌙";

    }

    greetingMessage.textContent =
        greeting + " Welcome to JavaScript Interactive Lab!";

    greetingMessage.style.display = "block";

});

// =====================================
// TASK 3: ADDITION CALCULATOR
// =====================================

const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", function() {

    const number1 = document.getElementById("num1").value;

    const number2 = document.getElementById("num2").value;

    const result = document.getElementById("result");

    if (number1.trim() === "" || number2.trim() === "") {

        result.textContent = "Please enter both numbers!";

        return;

    }

    const sum = Number(number1) + Number(number2);

    result.textContent = "Result: " + sum;

});