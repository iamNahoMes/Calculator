const display= document.querySelector('.display');
const buttons= document.querySelectorAll('button');
const clearBtn= document.querySelector('.clear');
const backspaceBtn= document.querySelector('.backspace');
const operatorBtn= document.querySelector('.operator');

function add(a,b){
    return a + b;
}
function subtract(a,b) {
    return a - b;
}
function multiply (a,b){
    return a * b;
}
function divide  (a,b) {
    if(b===0) {
        return "Nice try, Try again"
    }
    return a/b
}



function operate(operator, a, b){
    a= Number(a);
    b = Number(b)

    switch(operator){
        case '+': return add(a,b);
        case '-': return subtract(a, b);
        case '*': return multiply(a, b);
        case "/": return divide(a, b);
        default: return null;
    }
}

let firstNumber="";
let secondNumber=""
let currentOperator=null;
let shouldResetDisplay=false;

function updateDisplay(value){
    display.textContent=value;
}

function appendNumber(number){
    if(display.textContent === "0" || shouldResetDisplay){
        updateDisplay('');
        shouldResetDisplay= false;
    } 
    if(number === "." && display.textContent.includes('.')) return;

    updateDisplay(display.textContent + number);
    
}

function chooseOperator(operator){
    if(display.textContent==="")return;

    if(currentOperator!== null) evaluate();

    firstNumber = display.textContent;
    currentOperator= operator;
    shouldResetDisplay=true;
}

function evaluate (){
    if(currentOperator === null|| shouldResetDisplay) return;
    secondNumber = display.textContent;

    let result = operate(currentOperator, firstNumber, secondNumber);

    if(typeof result === "string"){
        updateDisplay(result);
        resetCalculator();
        return;

    }
    result = roundResult(result);

    updateDisplay(result);
    firstNumber=result;
    currentOperator=null;
    shouldResetDisplay=true;
}

function roundResult(number){
    return Math.round(number*1000000) / 1000000;
}

function resetCalculator (){
    firstNumber="";
    secondNumber ="";
    currentOperator=null;
    shouldResetDisplay=false;

}

clearBtn.addEventListener('click',()=>{
    resetCalculator();
    updateDisplay("0");
})

backspaceBtn.addEventListener('click',()=>{
    if(shouldResetDisplay) return;
    updateDisplay(display.textContent.slice(0,-1)|| "0")
})

buttons.forEach(button=>{
    button.addEventListener('click',()=>{
        if(button.classList.contains('operator')){
            chooseOperator(button.textContent);
        }
        else if(button.classList.contains("evaluate")){
            evaluate();
        }
        else if(!button.classList.contains('clear')&&
                !button.classList.contains('backspace')){
                    appendNumber(button.textContent)
                }
    })
})

window.addEventListener('keydown', e=>{
    if(!isNaN(e.key)) appendNumber(e.key);
    if(e.key===".") appendNumber(".");
    if(e.key==="+" || e.key==="-"|| e.key=== "*" || e.key === "/") 
        chooseOperator(e.key);
    if(e.key==="Enter" || e.key==="=") evaluate();
    if( e.key === "Backspace"){
        updateDisplay(display.textContent.slice(0,-1)|| "0");

    }
    if(e.key === "Escape"){
        resetCalculator();
        updateDisplay("0");
    }

})