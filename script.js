let display = document.getElementById('display');
let currentInput = '';
let operator = '';
let previousInput = '';
let waitingForOperand = false;
let pendingPowerOperation = false;

function appendToDisplay(value) {
    if (value === '+' || value === '-' || value === '*' || value === '/') {
        if (currentInput === '' && previousInput === '') {
            return; // Don't allow operator as first input
        }
        if (operator !== '' && currentInput !== '' && !waitingForOperand) {
            calculate(); // Auto-calculate if there's a pending operation
        }
        operator = value;
        previousInput = currentInput;
        currentInput = '';
        waitingForOperand = true;
        updateDisplay(previousInput + ' ' + getOperatorSymbol(operator) + ' ');
    } else {
        if (value === '.' && currentInput.includes('.')) {
            return; // Don't allow multiple decimal points
        }
        
        if (waitingForOperand) {
            currentInput = value;
            waitingForOperand = false;
        } else {
            currentInput += value;
        }
        
        if (operator === '') {
            updateDisplay(currentInput);
        } else {
            updateDisplay(previousInput + ' ' + getOperatorSymbol(operator) + ' ' + currentInput);
        }
    }
}

function updateDisplay(value) {
    display.value = value;
}

function clearDisplay() {
    currentInput = '';
    operator = '';
    previousInput = '';
    waitingForOperand = false;
    pendingPowerOperation = false;
    updateDisplay('');
}

function deleteLast() {
    if (currentInput !== '') {
        currentInput = currentInput.slice(0, -1);
        if (operator === '') {
            updateDisplay(currentInput);
        } else {
            updateDisplay(previousInput + ' ' + getOperatorSymbol(operator) + ' ' + currentInput);
        }
    } else if (operator !== '') {
        operator = '';
        currentInput = previousInput;
        previousInput = '';
        waitingForOperand = false;
        updateDisplay(currentInput);
    }
}

function calculate() {
    if (previousInput === '' || currentInput === '' || operator === '') {
        return;
    }
    
    let result;
    let prev = parseFloat(previousInput);
    let current = parseFloat(currentInput);
    
    if (isNaN(prev) || isNaN(current)) {
        updateDisplay('Error');
        return;
    }
    
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                updateDisplay('Error: Division by zero');
                clearDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    // Round to avoid floating point precision issues
    result = Math.round(result * 100000000) / 100000000;
    
    updateDisplay(result.toString());
    currentInput = result.toString();
    operator = '';
    previousInput = '';
    waitingForOperand = false;
}

function scientificFunction(func) {
    let input = parseFloat(currentInput);
    
    if (currentInput === '') {
        updateDisplay('Error: No input');
        return;
    }
    
    if (isNaN(input)) {
        updateDisplay('Error: Invalid input');
        return;
    }
    
    let result;
    
    try {
        switch (func) {
            case 'sin':
                // Convert degrees to radians
                result = Math.sin(input * Math.PI / 180);
                break;
            case 'cos':
                // Convert degrees to radians
                result = Math.cos(input * Math.PI / 180);
                break;
            case 'tan':
                // Convert degrees to radians
                result = Math.tan(input * Math.PI / 180);
                break;
            case 'log':
                if (input <= 0) {
                    updateDisplay('Error: Invalid input for log');
                    return;
                }
                result = Math.log10(input);
                break;
            case 'ln':
                if (input <= 0) {
                    updateDisplay('Error: Invalid input for ln');
                    return;
                }
                result = Math.log(input);
                break;
            case 'sqrt':
                if (input < 0) {
                    updateDisplay('Error: Cannot sqrt negative');
                    return;
                }
                result = Math.sqrt(input);
                break;
            case 'cbrt':
                result = Math.cbrt(input);
                break;
            case 'square':
                result = input * input;
                break;
            case 'cube':
                result = input * input * input;
                break;
            case 'power':
                // For x^y operation, we need to wait for the second operand
                if (!pendingPowerOperation) {
                    previousInput = currentInput;
                    currentInput = '';
                    pendingPowerOperation = true;
                    waitingForOperand = true;
                    updateDisplay(previousInput + ' ^ ');
                    return;
                } else {
                    // Calculate the power
                    let base = parseFloat(previousInput);
                    let exponent = parseFloat(currentInput);
                    result = Math.pow(base, exponent);
                    pendingPowerOperation = false;
                }
                break;
            default:
                updateDisplay('Error: Unknown function');
                return;
        }
        
        // Round to avoid floating point precision issues
        result = Math.round(result * 100000000) / 100000000;
        
        updateDisplay(result.toString());
        currentInput = result.toString();
        operator = '';
        previousInput = '';
        waitingForOperand = false;
        
    } catch (error) {
        updateDisplay('Error: Calculation failed');
        clearDisplay();
    }
}

function getOperatorSymbol(op) {
    switch (op) {
        case '+': return '+';
        case '-': return '−';
        case '*': return '×';
        case '/': return '/';
        default: return '';
    }
}

// Enhanced keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9' || key === '.') {
        appendToDisplay(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendToDisplay(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        if (pendingPowerOperation) {
            scientificFunction('power');
        } else {
            calculate();
        }
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    } else if (key.toLowerCase() === 's') {
        scientificFunction('sin');
    } else if (key.toLowerCase() === 'q') {
        scientificFunction('sqrt');
    } else if (key === '^') {
        scientificFunction('power');
    }
}); 