function calculate() {
    let num1 = document.getElementById('number1').value;
    let num2 = document.getElementById('number2').value;
    let operator = document.getElementById('operator').value;

    let a = Number(num1);
    let b = Number(num2);

    let out = document.getElementById('result');
    

    let result;

    if (operator === '+'){
        result = a + b;
    } else if (operator === '-') {
        result = a - b;
    }else if (operator === '*') {
        result = a * b;
    }else if (operator === '/') {
        result = a / b;
    }else {
        out.textContent = 'unknown number';
    }

    out.textContent = `resuilt is : ${result}`;
}

document.getElementById('calculate').addEventListener('click',calculate);