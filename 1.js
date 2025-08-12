 const display = document.getElementById('display');

    function appendInput(value) {
      if (display.textContent === '0' || display.textContent === 'Error') {
        display.textContent = value;
      } else {
        display.textContent += value;
      }
    }

    function clearDisplay() {
      display.textContent = '0';
    }

    function deleteLast() {
      if (display.textContent.length <= 1 || display.textContent === 'Error') {
        display.textContent = '0';
      } else {
        display.textContent = display.textContent.slice(0, -1);
      }
    }

    function calculate() {
      try {
        const result = eval(display.textContent);
        if (!isFinite(result)) {
          throw new Error('Math error');
        }
        display.textContent = result;
      } catch (e) {
        display.textContent = 'Error';
      }
    }

    // Keyboard input support
    document.addEventListener('keydown', function(event) {
      const key = event.key;
      if (!isNaN(key) || ['+', '-', '*', '/', '.', '(', ')'].includes(key)) {
        appendInput(key);
      } else if (key === 'Enter' || key === '=') {
        calculate();
      } else if (key === 'Backspace') {
        deleteLast();
      } else if (key.toLowerCase() === 'c') {
        clearDisplay();
      }
    });