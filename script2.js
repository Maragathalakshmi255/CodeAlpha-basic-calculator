let display = document.getElementById('display');
let currentInput = '';

// Append value (number, operator, or decimal point) to the display
function appendValue(value) {
  // Prevent two operators in a row
  const operators = ['+', '-', '*', '/'];
  const lastChar = currentInput.slice(-1);

  if (operators.includes(value) && operators.includes(lastChar)) {
    return;
  }

  currentInput += value;
  display.value = currentInput;
}

// Clear everything
function clearDisplay() {
  currentInput = '';
  display.value = '';
}

// Delete the last character
function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  display.value = currentInput;
}

// Calculate result using a simple left-to-right evaluator
// (avoids eval() while still handling +, -, *, / in sequence)
function calculateResult() {
  if (currentInput === '') return;

  try {
    const result = evaluateExpression(currentInput);
    display.value = result;
    currentInput = result.toString();
  } catch (error) {
    display.value = 'Error';
    currentInput = '';
  }
}

// Splits the expression into numbers and operators, then evaluates
// left-to-right respecting basic precedence (* and / before + and -)
function evaluateExpression(expression) {
  // Split into tokens: numbers and operators
  const tokens = expression.match(/(\d+\.?\d*)|[+\-*/]/g);
  if (!tokens) throw new Error('Invalid expression');

  // First pass: handle * and /
  let stack = [parseFloat(tokens[0])];

  for (let i = 1; i < tokens.length; i += 2) {
    const operator = tokens[i];
    const nextNumber = parseFloat(tokens[i + 1]);

    if (operator === '*' || operator === '/') {
      const prev = stack.pop();
      if (operator === '*') {
        stack.push(prev * nextNumber);
      } else {
        if (nextNumber === 0) throw new Error('Division by zero');
        stack.push(prev / nextNumber);
      }
    } else {
      stack.push(operator, nextNumber);
    }
  }

  // Second pass: handle + and -
  let result = stack[0];
  for (let i = 1; i < stack.length; i += 2) {
    const operator = stack[i];
    const num = stack[i + 1];
    result = operator === '+' ? result + num : result - num;
  }

  return result;
}

// Bonus: Keyboard support
document.addEventListener('keydown', function (event) {
  const key = event.key;

  if (!isNaN(key) || key === '.') {
    appendValue(key);
  } else if (['+', '-', '*', '/'].includes(key)) {
    appendValue(key);
  } else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    calculateResult();
  } else if (key === 'Backspace') {
    deleteLast();
  } else if (key === 'Escape') {
    clearDisplay();
  }
});