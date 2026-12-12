const display = document.getElementById("display");

// Add a number or operator to the screen
function press(value) {
  if (display.value === "0" && value !== ".") {
    display.value = value;
  } else {
    display.value += value;
  }
}

// Clear the whole screen
function clearDisplay() {
  display.value = "0";
}

// Delete the last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
  if (display.value === "") display.value = "0";
}

// Calculate the result
function calculate() {
  try {
    const result = eval(display.value);
    if (result === Infinity || result === -Infinity || isNaN(result)) {
      display.value = "Error";
    } else {
      display.value = result;
    }
  } catch (error) {
    display.value = "Error";
  }
}

// Keyboard support (bonus)
document.addEventListener("keydown", function (e) {
  if (display.value === "Error") display.value = "0";

  if ("0123456789.+-*/%".includes(e.key)) {
    press(e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    calculate();
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape" || e.key.toLowerCase() === "c") {
    clearDisplay();
  }
});
