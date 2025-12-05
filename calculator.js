let firstNumber = "";
let secondNumber = "";
let operator = "";
let justCalculated = false;

function press(num) {
    if (justCalculated) {
        // Start new calculation
        document.getElementById("display").value = "";
        firstNumber = "";
        secondNumber = "";
        operator = "";
        justCalculated = false;
    }

    document.getElementById("display").value += num;

    if (operator === '') {
        firstNumber += num;
    } else {
        secondNumber += num;
    }
}

function setOp(op) {
    if (firstNumber === '') return;  // avoid empty operator

    operator = op;
    document.getElementById("display").value += ' ' + op + ' ';
}

function calculate() {
    let result = 0;
    let a = Number(firstNumber);
    let b = Number(secondNumber);

    if (operator === '+') result = a + b;
    if (operator === '-') result = a - b;
    if (operator === 'x') result = a * b;
    if (operator === '%') result = a % b;
    if (operator === '/') result = b !== 0 ? a / b : "Error";

    document.getElementById("display").value = result;

    // reset for next calculation
    firstNumber = String(result);
    secondNumber = '';
    operator = '';
    justCalculated = true;
}

function clearDisplay() {
    document.getElementById("display").value = '';
    firstNumber = '';
    secondNumber = '';
    operator = '';
}