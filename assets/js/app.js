const inputBox = document.getElementById("inputBox");
const buttons = document.querySelectorAll(".Number, .Operator, .OperatorBTN");
const historyBox = document.querySelector(".history");
const historyList = document.getElementById("historyList");
const toggleHistory = document.getElementById("toggleHistory");

let expression = "";

function updateDisplay() {
    inputBox.value = expression || "0";
}

function getHistory() {
    return JSON.parse(localStorage.getItem("calcHistory")) || [];
}

function saveHistory(operation) {
    let history = getHistory();
    history.unshift(operation);
    history = history.slice(0, 3);
    localStorage.setItem("calcHistory", JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    historyList.innerHTML = "";
    getHistory().forEach(op => {
        const li = document.createElement("li");
        li.textContent = op;

        li.addEventListener("click", () => {
            expression = op.split("=")[0].trim();
            updateDisplay();
        });

        historyList.appendChild(li);
    });
}

toggleHistory.addEventListener("click", () => {
    historyBox.classList.toggle("hidden");
});

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "AC") {
            expression = "";
            updateDisplay();
            return;
        }

        if (value === "DEL") {
            expression = expression.slice(0, -1);
            updateDisplay();
            return;
        }

        if (value === "=") {
            try {
                const result = eval(expression);
                saveHistory(`${expression} = ${result}`);
                expression = result.toString();
                updateDisplay();
            } catch {
                inputBox.value = "Error";
                expression = "";
            }
            return;
        }

        if (value === "%") {
            expression = (eval(expression) / 100).toString();
            updateDisplay();
            return;
        }

        const operators = ["+", "-", "*", "/"];
        const lastChar = expression.slice(-1);

        if (operators.includes(lastChar) && operators.includes(value)) return;

        expression += value;
        updateDisplay();
    });
});

renderHistory();