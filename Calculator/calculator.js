let display = document.getElementById("display");
let currentInput = "";
let previousInput = "";
let operator = null;
let shouldResetDisplay = false;

function appendNumber(num) {
  // Prevent multiple decimals
  if (num === "." && currentInput.includes(".")) {
    return;
  }

  // Reset display if needed
  if (shouldResetDisplay) {
    currentInput = "";
    shouldResetDisplay = false;
  }

  currentInput += num;
  updateDisplay();
}

function appendOperator(op) {
  // If no input, don't proceed
  if (currentInput === "") {
    return;
  }

  // If there's already an operator, calculate first
  if (operator !== null && !shouldResetDisplay) {
    calculate();
  } else {
    previousInput = currentInput;
  }

  operator = op;
  currentInput = ""; // Clear current input for next number
  shouldResetDisplay = false;
  updateDisplay();
}

function calculate() {
  if (operator === null || currentInput === "" || previousInput === "") {
    return;
  }

  let result;
  let prev = parseFloat(previousInput);
  let current = parseFloat(currentInput);

  switch (operator) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      if (current === 0) {
        alert("Cannot divide by zero!");
        clearDisplay();
        return;
      }
      result = prev / current;
      break;
    default:
      return;
  }

  // Round to avoid floating point issues
  result = Math.round(result * 100000) / 100000;

  currentInput = result.toString();
  operator = null;
  previousInput = "";
  shouldResetDisplay = true;
  updateDisplay();
}

function clearDisplay() {
  currentInput = "";
  previousInput = "";
  operator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function deleteLast() {
  currentInput = currentInput.toString().slice(0, -1);
  updateDisplay();
}

function updateDisplay() {
  if (operator !== null) {
    display.value = previousInput + " " + operator + " " + currentInput;
  } else {
    display.value = currentInput || "0";
  }
}

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") {
    appendNumber(e.key);
  } else if (e.key === ".") {
    appendNumber(".");
  } else if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/") {
    appendOperator(e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    calculate();
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});

// Initialize display
updateDisplay();
