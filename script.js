document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelector('.buttons');
    let currentInput = '';
    let operator = null;
    let firstValue = '';

    buttons.addEventListener('click', (event) => {
        const { target } = event;
        if (!target.matches('button')) {
            return;
        }

        const value = target.dataset.value;
        const action = target.dataset.action;

       
        if (value) {
            if (currentInput.includes('.') && value === '.') return;
            currentInput += value;
            display.value = currentInput;
            return;
        }

       
        if (action === 'add' || action === 'subtract' || action === 'multiply' || action === 'divide') {
            if (currentInput === '') return;
            if (firstValue && operator) {
                currentInput = String(calculate(firstValue, operator, currentInput));
            }
            firstValue = currentInput;
            operator = action;
            currentInput = '';
            display.value = firstValue;
            return;
        }

        
        if (action === 'calculate') {
            if (!firstValue || !operator || currentInput === '') return;
            display.value = calculate(firstValue, operator, currentInput);
            resetState();
            return;
        }

        if (action === 'clear') {
            currentInput = '';
            firstValue = '';
            operator = null;
            display.value = '';
            return;
        }

        if (action === 'delete') {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
            return;
        }
        
       
        handleScientificFunction(action);
    });

    function handleScientificFunction(action) {
        if (currentInput === '') return;
        const num = parseFloat(currentInput);
        let result;

        switch (action) {
            case 'percent':
                result = num / 100;
                break;
            case 'negate':
                result = -num;
                break;
            case 'sin':
                result = Math.sin(num * Math.PI / 180); 
                break;
            case 'cos':
                result = Math.cos(num * Math.PI / 180); 
                break;
            case 'tan':
                result = Math.tan(num * Math.PI / 180); 
                break;
            case 'log':
                result = Math.log10(num);
                break;
            case 'sqrt':
                result = Math.sqrt(num);
                break;
            case 'pow':
                result = Math.pow(num, 2);
                break;
            case 'pi':
                result = Math.PI;
                break;
            case 'factorial':
                result = factorial(num);
                break;
            default:
                return;
        }
        currentInput = String(result);
        display.value = currentInput;
        firstValue = '';
        operator = null;
    }

    function calculate(first, op, second) {
        const num1 = parseFloat(first);
        const num2 = parseFloat(second);
        let result;

        switch (op) {
            case 'add':
                result = num1 + num2;
                break;
            case 'subtract':
                result = num1 - num2;
                break;
            case 'multiply':
                result = num1 * num2;
                break;
            case 'divide':
                if (num2 === 0) return 'Erro';
                result = num1 / num2;
                break;
            default:
                return second;
        }
        return result;
    }

    function factorial(n) {
        if (n < 0) return 'Erro';
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    function resetState() {
        firstValue = '';
        operator = null;
        currentInput = '';
    }
});
