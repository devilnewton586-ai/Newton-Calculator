const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const value = button.dataset.value;

        if (value === "C") {
            expression = "";
            display.value = "";
        } else if (value === "DEL") {
            expression = expression.slice(0, -1);
            display.value = expression;
        } else if (value === "=") {
            calculateResult();
        } else {
            expression += value;
            display.value = expression;
        }
    });
});

function calculateResult() {
    if (expression.trim() === "") {
        return;
    }

    try {
        const result = Function("return " + expression)();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        expression = String(result);
        display.value = expression;
    } catch {
        display.value = "Error";
        expression = "";
    }
}