
// Get the calculator display
let display = document.getElementById("display");

// Function to display numbers and operators
function appendValue(value) {
    display.value += value;
}

// Function to clear the display
function clearDisplay() {
    display.value = "";
}

// Function to delete the last character
function deleteNumber() {
    display.value = display.value.slice(0, -1);
}

// Function to calculate the result
function calculate() {
    try {
        if (display.value.trim() === "") {
            return;
        }

        // Check whether the expression contains only valid characters
        if (!/^[0-9+\-*/%.() ]+$/.test(display.value)) {
            throw new Error("Invalid expression");
        }

        let result = Function(
            '"use strict"; return (' + display.value + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        display.value = result;

    } catch (error) {
        display.value = "Error";
    }
}
