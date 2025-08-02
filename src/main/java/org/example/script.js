let display = document.getElementById('display');

function appendNumber(num) {
  if (display.innerText === '0' || display.innerText === 'На 0 ділити не можна' || display.innerText === 'Помилка') {
    display.innerText = num;
  } else {
    display.innerText += num;
  }
}

function appendOperator(op) {
  const lastChar = display.innerText.slice(-1);
  if ('+-*/'.includes(lastChar)) {
    display.innerText = display.innerText.slice(0, -1) + op;
  } else if (display.innerText !== 'На 0 ділити не можна' && display.innerText !== 'Помилка') {
    display.innerText += op;
  }
}

function clearDisplay() {
  display.innerText = '0';
}

function backspace() {
  if (display.innerText === 'На 0 ділити не можна' || display.innerText === 'Помилка') {
    display.innerText = '0';
    return;
  }

  if (display.innerText.length > 1) {
    display.innerText = display.innerText.slice(0, -1);
  } else {
    display.innerText = '0';
  }
}

function calculate() {
  try {
    let expression = display.innerText.replace(/÷/g, '/').replace(/×/g, '*');
    let result = eval(expression);

    if (!isFinite(result)) {
      display.innerText = 'На 0 ділити не можна';
    } else {
      display.innerText = result;
    }
  } catch (e) {
    display.innerText = 'Помилка';
  }
}

// Обробка клавіш
document.addEventListener('keydown', function (e) {
  if (e.key >= '0' && e.key <= '9') {
    appendNumber(e.key);
  } else if (['+', '-', '*', '/'].includes(e.key)) {
    appendOperator(e.key);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    calculate();
  } else if (e.key === 'Backspace') {
    backspace();
  } else if (e.key === 'Escape') {
    clearDisplay();
  } else if (e.key === '.') {
    appendNumber('.');
  }
});
