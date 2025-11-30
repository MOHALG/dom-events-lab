/*-------------------------------- Constants --------------------------------*/
/*-------------------------------- Variables --------------------------------*/
let num1 = null
let num2 = null
let operator = null

/*------------------------ Cached Element References ------------------------*/
const numberValueElements = document.querySelectorAll('.number')
const equalsElement = document.querySelector('.equals')
const operatorElements = document.querySelectorAll('.operator')
const display = document.querySelector('.display')  // <---- you need a display element

/*----------------------------- Event Listeners -----------------------------*/
numberValueElements.forEach(btn => btn.addEventListener('click', pressnumber))
operatorElements.forEach(btn => btn.addEventListener('click', pressoperator))
equalsElement.addEventListener('click', equalsign)

/*-------------------------------- Functions --------------------------------*/

function pressnumber(event) {
    const val = event.target.textContent

    // If no operator yet, we are still building num1
    if (operator === null) {
        num1 = num1 === null ? val : num1 + val
        display.textContent = num1
    } 
    else { 
        num2 = num2 === null ? val : num2 + val
        display.textContent = num2
    }

    console.log("num1:", num1, "operator:", operator, "num2:", num2)
}

function pressoperator(event) {
    const op = event.target.textContent

    // If user presses operator after result, allow chaining
    if (num1 !== null && num2 !== null) {
        num1 = String(operate(num1, num2, operator))
        num2 = null
    }

    operator = op
    console.log("operator:", operator)
}

function equalsign() {
    if (num1 !== null && num2 !== null && operator !== null) {
        const result = operate(num1, num2, operator)
        display.textContent = result

        // Prepare for next calculation
        num1 = String(result)
        num2 = null
        operator = null
    }
}

/* Helper for operations */
function operate(a, b, op) {
    a = Number(a)
    b = Number(b)

    if (op === '+') return a + b
    if (op === '-') return a - b
    if (op === '*') return a * b
    if (op === '/') return b !== 0 ? a / b : "Err"
}
