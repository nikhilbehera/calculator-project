let displayValue = "0";
let firstNumber = "";
let operator = "";
const display = document.getElementById('display');
const numberButtons = document.querySelectorAll('.number-btn');
const operatorButtons = document.querySelectorAll('.operator-btn');
const equalButtons = document.querySelector('.equal-btn');
const clearButton = document.querySelector('.clear-btn');
const deleteButton = document.querySelector('.delete-btn')
let calculationFinished = false;

display.textContent = displayValue;

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if(displayValue === "0" || calculationFinished){
            displayValue = value;
            calculationFinished = false;
        } else{
            displayValue += value;
        }
        display.textContent = displayValue;
    });
});

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        firstNumber = displayValue;
        operator = button.textContent;
        displayValue = "0";
        display.textContent = displayValue;
    })
});

equalButtons.addEventListener('click', () => {
    console.log("")
    const num1 = Number(firstNumber);
    const num2 = Number(displayValue);

    let result;

    if(operator === '+'){
        result = num1+num2;
    } else if(operator === '-'){
        result = num1-num2;
    } else if(operator === '×'){
        result = num1*num2;
    } else if(operator === '÷'){
        if(num2 === 0){
        display.textContent = "Error";
        return;
    }
        result = num1/num2;
    } 
     else if(operator === "%"){
        result = num1%num2;
    } else if(operator === "Exp"){
        result = num1 ** num2;
    }


    displayValue = result.toString();
    display.textContent = displayValue;
    calculationFinished = true;

});


clearButton.addEventListener('click', ()=>{
    displayValue = "0";
    firstNumber = "";
    operator = "";
    calculationFinished = false;
    display.textContent = displayValue;
});

deleteButton.addEventListener('click', () =>{
    displayValue = displayValue.slice(0,-1);

    if(displayValue === ""){
        displayValue = '0';
    }
    display.textContent = displayValue;
})