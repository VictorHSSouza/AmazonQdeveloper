let display = document.getElementById('result');
let currentInput = '';

function appendToDisplay(value) {
    currentInput += value;
    display.value = currentInput;
}

function clearDisplay() {
    currentInput = '';
    display.value = '';
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
}

function calculate() {
    try {
        if (currentInput === '') return;
        
        // Substitui × por * para avaliação
        let expression = currentInput.replace(/×/g, '*');
        
        // Avalia a expressão
        let result = eval(expression);
        
        // Verifica se o resultado é válido
        if (isNaN(result) || !isFinite(result)) {
            throw new Error('Resultado inválido');
        }
        
        display.value = result;
        currentInput = result.toString();
    } catch (error) {
        display.value = 'Erro';
        currentInput = '';
    }
}

// Suporte para teclado
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9' || key === '.') {
        appendToDisplay(key);
    } else if (key === '+' || key === '-') {
        appendToDisplay(key);
    } else if (key === '*') {
        appendToDisplay('*');
    } else if (key === '/') {
        event.preventDefault();
        appendToDisplay('/');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteLast();
    }
});