const inputBox = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");

let expression = "";

function updateDisplay() {
  inputBox.value = expression || "0";
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.innerText;

    // AC
    if (value === "AC") {
      expression = "";
      updateDisplay();
      return;
    }

    // DEL
    if (value === "DEL") {
      expression = expression.slice(0, -1);
      updateDisplay();
      return;
    }

    // =
    if (value === "=") {
      try {
        expression = eval(expression).toString();
        updateDisplay();
      } catch {
        inputBox.value = "Error";
        expression = "";
      }
      return;
    }

    // %
    if (value === "%") {
      try {
        expression = (eval(expression) / 100).toString();
        updateDisplay();
      } catch {
        inputBox.value = "Error";
        expression = "";
      }
      return;
    }

    const operators = ["+", "-", "*", "/"];
    const lastChar = expression.slice(-1);

    if (operators.includes(lastChar) && operators.includes(value)) return;

    expression += value;
    updateDisplay();
  });
});