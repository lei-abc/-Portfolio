// 计算器状态管理
const calculator = {
    displayValue: '0',
    firstOperand: null,
    waitingForSecondOperand: false,
    operator: null,
    history: ''
};

// 更新显示
function updateDisplay() {
    const resultElement = document.getElementById('result');
    const historyElement = document.getElementById('history');
    resultElement.textContent = calculator.displayValue;
    historyElement.textContent = calculator.history;
}

// 处理数字输入
function inputDigit(digit) {
    const { displayValue, waitingForSecondOperand } = calculator;

    if (waitingForSecondOperand) {
        calculator.displayValue = digit;
        calculator.waitingForSecondOperand = false;
    } else {
        calculator.displayValue = displayValue === '0' ? digit : displayValue + digit;
    }

    updateDisplay();
}

// 处理小数点
function inputDecimal() {
    if (calculator.waitingForSecondOperand) {
        calculator.displayValue = '0.';
        calculator.waitingForSecondOperand = false;
        updateDisplay();
        return;
    }

    if (!calculator.displayValue.includes('.')) {
        calculator.displayValue += '.';
        updateDisplay();
    }
}

// 处理操作符
function handleOperator(nextOperator) {
    const { firstOperand, displayValue, operator } = calculator;
    const inputValue = parseFloat(displayValue);

    if (operator && calculator.waitingForSecondOperand) {
        calculator.operator = nextOperator;
        return;
    }

    if (firstOperand === null && !isNaN(inputValue)) {
        calculator.firstOperand = inputValue;
        calculator.history = `${displayValue} ${nextOperator}`;
    } else if (operator) {
        const result = calculate(firstOperand, inputValue, operator);
        calculator.displayValue = String(result);
        calculator.history = `${firstOperand} ${operator} ${inputValue} =`;
        calculator.firstOperand = result;
    }

    calculator.waitingForSecondOperand = true;
    calculator.operator = nextOperator;
    updateDisplay();
}

// 执行计算
function calculate(firstOperand, secondOperand, operator) {
    if (operator === 'add') return firstOperand + secondOperand;
    if (operator === 'subtract') return firstOperand - secondOperand;
    if (operator === 'multiply') return firstOperand * secondOperand;
    if (operator === 'divide') {
        if (secondOperand === 0) {
            return '错误'; // 避免除以零
        }
        return firstOperand / secondOperand;
    }
    if (operator === 'mod') return firstOperand % secondOperand;
    return secondOperand;
}

// 重置计算器
function resetCalculator() {
    calculator.displayValue = '0';
    calculator.firstOperand = null;
    calculator.waitingForSecondOperand = false;
    calculator.operator = null;
    calculator.history = '';
    updateDisplay();
}

// 删除最后一个字符
function deleteLastDigit() {
    const { displayValue } = calculator;
    if (displayValue.length > 1) {
        calculator.displayValue = displayValue.slice(0, -1);
    } else {
        calculator.displayValue = '0';
    }
    updateDisplay();
}

// 事件监听
function setupEventListeners() {
    const numberButtons = document.querySelectorAll('.btn.number');
    const operatorButtons = document.querySelectorAll('.btn.operator');
    const equalButton = document.querySelector('.btn.equal');
    const clearButton = document.querySelector('.btn[data-action="clear"]');
    const deleteButton = document.querySelector('.btn[data-action="delete"]');

    // 数字按钮
    numberButtons.forEach(button => {
        button.addEventListener('click', () => {
            const digit = button.getAttribute('data-number');
            inputDigit(digit);
        });
    });

    // 操作符按钮
    operatorButtons.forEach(button => {
        button.addEventListener('click', () => {
            const operation = button.getAttribute('data-operation');
            handleOperator(operation);
        });
    });

    // 等号按钮
    equalButton.addEventListener('click', () => {
        if (calculator.operator && !calculator.waitingForSecondOperand) {
            const result = calculate(calculator.firstOperand, parseFloat(calculator.displayValue), calculator.operator);
            calculator.history = `${calculator.firstOperand} ${getOperatorSymbol(calculator.operator)} ${calculator.displayValue} =`;
            calculator.displayValue = String(result);
            calculator.firstOperand = result;
            calculator.operator = null;
            calculator.waitingForSecondOperand = true;
            updateDisplay();
        }
    });

    // 清除按钮
    clearButton.addEventListener('click', resetCalculator);

    // 删除按钮
    deleteButton.addEventListener('click', deleteLastDigit);

    // 键盘支持
    document.addEventListener('keydown', (event) => {
        const key = event.key;
        
        // 数字键
        if (/[0-9]/.test(key)) {
            event.preventDefault();
            inputDigit(key);
        }
        
        // 小数点
        if (key === '.') {
            event.preventDefault();
            inputDecimal();
        }
        
        // 操作符
        if (key === '+' || key === '-') {
            event.preventDefault();
            handleOperator(key === '+' ? 'add' : 'subtract');
        }
        if (key === '*') {
            event.preventDefault();
            handleOperator('multiply');
        }
        if (key === '/') {
            event.preventDefault();
            handleOperator('divide');
        }
        if (key === '%') {
            event.preventDefault();
            handleOperator('mod');
        }
        
        // 等号
        if (key === '=' || key === 'Enter') {
            event.preventDefault();
            if (calculator.operator && !calculator.waitingForSecondOperand) {
                const result = calculate(calculator.firstOperand, parseFloat(calculator.displayValue), calculator.operator);
                calculator.history = `${calculator.firstOperand} ${getOperatorSymbol(calculator.operator)} ${calculator.displayValue} =`;
                calculator.displayValue = String(result);
                calculator.firstOperand = result;
                calculator.operator = null;
                calculator.waitingForSecondOperand = true;
                updateDisplay();
            }
        }
        
        // 清除
        if (key === 'Escape') {
            event.preventDefault();
            resetCalculator();
        }
        
        // 删除
        if (key === 'Backspace') {
            event.preventDefault();
            deleteLastDigit();
        }
    });
}

// 获取操作符符号
function getOperatorSymbol(operation) {
    const symbols = {
        'add': '+',
        'subtract': '−',
        'multiply': '×',
        'divide': '÷',
        'mod': '%'
    };
    return symbols[operation] || operation;
}

// 初始化
function initCalculator() {
    setupEventListeners();
    updateDisplay();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', initCalculator);