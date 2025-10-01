
const display = document.getElementById('screen');
const operationDisplay = document.getElementById('operation');
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.querySelector('[data-action="equals"]');
const clearButton = document.querySelector('[data-action="clear"]');
const decimalButton = document.querySelector('[data-action="decimal"]');

let currentValue = '0';
let previousValue = '';
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentValue;

  if (operator !== null && previousValue !== '') {
    operationDisplay.textContent = `${previousValue} ${operator}`;
  } else {
    operationDisplay.textContent = '';
  }
}

function appendNumber(number) {
  if (shouldResetDisplay) {
    currentValue = '';
    shouldResetDisplay = false;
  }

  if (currentValue === '0' && number !== '.') {
    currentValue = number;
  } else if (currentValue.length < 12) {
    currentValue += number;
  }

  updateDisplay();
}

function appendDecimal() {
  if (shouldResetDisplay) {
    currentValue = '0';
    shouldResetDisplay = false;
  }

  if (!currentValue.includes('.')) {
    currentValue += '.';
  }

  updateDisplay();
}

function chooseOperator(op) {
  if (operator !== null && !shouldResetDisplay) {
    calculate();
  }

  previousValue = currentValue;
  operator = op;
  shouldResetDisplay = true;
  updateDisplay();
}

function calculate() {
  if (operator === null || shouldResetDisplay) return;

  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  let result;

  if (isNaN(prev) || isNaN(current)) return;

  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '−':
    case '-':
      result = prev - current;
      break;
    case '×':
    case '*':
      result = prev * current;
      break;
    case '÷':
    case '/':
      if (current === 0) {
        alert('Cannot divide by zero!');
        clearCalculator();
        return;
      }
      result = prev / current;
      break;
    default:
      return;
  }

  currentValue = Math.round(result * 100000000) / 100000000;
  currentValue = currentValue.toString();

  if (currentValue.length > 12) {
    currentValue = parseFloat(currentValue).toExponential(5);
  }

  operator = null;
  previousValue = '';
  shouldResetDisplay = true;
  updateDisplay();
}

function clearCalculator() {
  currentValue = '0';
  previousValue = '';
  operator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

// Event listeners
numberButtons.forEach(button => {
  button.addEventListener('click', () => {
    appendNumber(button.dataset.number);
  });
});

operatorButtons.forEach(button => {
  button.addEventListener('click', () => {
    const op = button.textContent;
    chooseOperator(op);
  });
});

equalsButton.addEventListener('click', calculate);
clearButton.addEventListener('click', clearCalculator);
decimalButton.addEventListener('click', appendDecimal);

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') {
    appendNumber(e.key);
  } else if (e.key === '.') {
    appendDecimal();
  } else if (e.key === '+') {
    chooseOperator('+');
  } else if (e.key === '-') {
    chooseOperator('−');
  } else if (e.key === '*') {
    chooseOperator('×');
  } else if (e.key === '/') {
    chooseOperator('÷');
  } else if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    calculate();
  } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
    clearCalculator();
  }
});