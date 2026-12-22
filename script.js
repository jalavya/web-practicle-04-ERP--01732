// Separate function for each calculation
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    // Prevent division by zero
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
}

// Read both inputs, do the calculation and show the result
function calculate(operation) {
    let value1 = document.getElementById("num1").value;
    let value2 = document.getElementById("num2").value;
    let result = document.getElementById("result");

    if (value1 === "" || value2 === "") {
        result.textContent = "Please enter both numbers";
        return;
    }

    let answer = operation(Number(value1), Number(value2));
    result.textContent = "Result: " + answer;
}

// Handle button clicks
document.getElementById("addBtn").addEventListener("click", function () {
    calculate(add);
});

document.getElementById("subBtn").addEventListener("click", function () {
    calculate(subtract);
});

document.getElementById("mulBtn").addEventListener("click", function () {
    calculate(multiply);
});

document.getElementById("divBtn").addEventListener("click", function () {
    calculate(divide);
});
