# Calculator

🧮 JavaScript Calculator
A simple browser-based calculator built with HTML, CSS, and Vanilla JavaScript.
This project demonstrates core JavaScript fundamentals including:
    • DOM manipulation
    • Event listeners
    • State management
    • Basic arithmetic functions
    • Conditional logic
    
Features

✅ Basic Math Operations
    • Addition
    • Subtraction
    • Multiplication
    • Division
    
✅ Smart Calculation Flow

The calculator evaluates one pair of numbers at a time.
Example:
12 + 7 - 1 =
Step-by-step:
12 + 7 = 19
19 - 1 = 18

✅ Error Handling
    • Prevents division by zero
    • Prevents multiple decimal points in a number
    • Prevents calculation if operator or second number is missing
    • Prevents unintended evaluation from consecutive operator presses
    
✅ Additional Functionality
    • Clear button (resets entire calculator state)
    • Backspace button
    • Decimal support
    • Rounded long decimal results
    • Keyboard support

🛠 Technologies Used
    • HTML5
    • CSS3 (Grid Layout)
    • JavaScript (ES6)
No frameworks or external libraries were used.

🧠 How It Works
The calculator stores three key pieces of information:
    • firstNumber
    • secondNumber
    • currentOperator

When the user:
    1. Clicks a number → It updates the display.
    2. Clicks an operator → The first number is stored.
    3. Clicks another number → The second number is stored.
    4. Clicks = → The operate() function runs.
The operate() function calls one of four math functions:

add()
subtract()
multiply()
divide()

The result is rounded to prevent overflow from long decimal values.

⚠ Edge Cases Handled
    • Pressing an operator twice in a row does not trigger evaluation.
    • Pressing = without a complete expression does nothing.
    • After a result is displayed, typing a new number starts a fresh calculation.
    • Division by zero displays an error message instead of crashing.

🔮 Possible Improvements
    • Add percentage button
    • Add +/- toggle
    • Add calculation history panel
    • Improve UI styling
