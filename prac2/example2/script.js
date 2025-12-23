const calculator = document.querySelector('.calculator');
const keys = calculator.querySelector('.calculator-buttons');
const display = document.querySelector('.calculator-screen');

let currentInput = '';
let operator = null;
let firstValue = null;
let waitingForSecondValue = false;

keys.addEventListener('click', (event) => {
    const { target } = event;
    if (!target.matches('button')) {
        return;
    }

    const value = target.value;

    if (value === 'all-clear') {
        currentInput = '';
        operator = null;
        firstValue = null;
        waitingForSecondValue = false;
        display.value = '';
        return;
    }

    if (value === '=') {
        if (operator && firstValue !== null) {
            currentInput = calculate(firstValue, currentInput, operator);
            display.value = currentInput;
            firstValue = null;
            operator = null;
            waitingForSecondValue = false;
        }
        return;
    }

    if (target.classList.contains('operator')) {
        if (currentInput !== '') {
            if (firstValue === null) {
                firstValue = parseFloat(currentInput);
            }
            operator = value;
            waitingForSecondValue = true;
            currentInput = '';
        }
        return;
    }

    if (waitingForSecondValue) {
        display.value = value;
        waitingForSecondValue = false;
    } else {
        display.value = currentInput + value;
    }
    currentInput = display.value;
});

function calculate(first, second, op) {
    const num1 = parseFloat(first);
    const num2 = parseFloat(second);
    if (op === '+') return num1 + num2;
    if (op === '-') return num1 - num2;
    if (op === '*') return num1 * num2;
    if (op === '/') return num1 / num2;
}