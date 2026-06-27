// Get screen element
const screen = document.getElementById('screen');

// Append numbers to the screen
function appendNumber(number) {
    if (screen.value === '0' && number !== '.') {
        screen.value = number;
    } else {
        screen.value += number;
    }
}

// Append operators to the screen
function appendOperator(operator) {
    const lastChar = screen.value.slice(-1);
    // Prevent adding multiple operators consecutively
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        screen.value = screen.value.slice(0, -1) + operator;
    } else if (screen.value !== '') {
        screen.value += operator;
    }
}

// Clear the entire screen
function clearScreen() {
    screen.value = '';
}

// Delete the last character (Backspace)
function deleteLast() {
    screen.value = screen.value.slice(0, -1);
}

// Evaluate the mathematical expression
function calculateResult() {
    try {
        // Evaluate expression if not empty
        if (screen.value !== '') {
            // Using Function constructor instead of eval for safer compilation
            const result = new Function(`return ${screen.value}`)();
            
            // Handle decimal precision issues (like 0.1 + 0.2)
            screen.value = Number(result.toFixed(4)).toString();
        }
    } catch (error) {
        screen.value = 'Error';
        setTimeout(clearScreen, 1500); // Clear error automatically after 1.5s
    }
}