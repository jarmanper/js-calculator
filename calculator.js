// Keep track of all calculations so we can display them later
let rows = []; 

// Store only the successful results for calculating stats at the end
let validResults = [];

let keepLooping = true;

while (keepLooping) {
    // Get the values from the user
    let x = prompt("Enter the first number (x):");
    let y = prompt("Enter the second number (y):");
    let operator = prompt("Enter an operator (+, -, *, /, %):");

    // Check if the user cancelled out of the prompts
    // If any value is null, they hit the cancel button
    if (x === null || y === null || operator === null) {
        keepLooping = false; 
        break; // Exit the loop immediately
    }

    // Convert the text inputs into actual numbers
    let num1 = parseFloat(x);
    let num2 = parseFloat(y);
    let result;
    let errorMsg = null; // This stays null unless something goes wrong

    // First check: are both inputs actually numbers?
    if (isNaN(num1) || isNaN(num2)) {
        errorMsg = "Error: Invalid Number";
    } else {
        // Numbers look good, now check if the operator is valid
        switch (operator) {
            case '+': result = num1 + num2; break;
            case '-': result = num1 - num2; break;
            case '*': result = num1 * num2; break;
            case '/': 
                if (num2 === 0) errorMsg = "Error: Div by 0"; 
                else result = num1 / num2; 
                break;
            case '%': result = num1 % num2; break;
            default: errorMsg = "Error: Invalid Operator";
        }
    }

    // Decide what to show: either the answer or an error message
    // This way we can display both successful and failed calculations
    let displayResult = (errorMsg !== null) ? errorMsg : result;

    // Save this calculation to our history
    rows.push({
        num1: x,        // keep original input for display
        operator: operator,
        num2: y,        // keep original input for display
        result: displayResult
    });

    // Only save valid results for our final statistics
    if (errorMsg === null) {
        validResults.push(result);
    }
    
    // The loop continues asking for more calculations until the user cancels
}


document.write("<table>");
document.write("<tr><th>Number 1</th><th>Operator</th><th>Number 2</th><th>Result</th></tr>");

// Show all the calculations we did
for (let i = 0; i < rows.length; i++) {
    let row = rows[i];
    
    // Build the table row with the calculation details
    document.write("<tr>");
    document.write("<td>" + row.num1 + "</td>");
    document.write("<td>" + row.operator + "</td>");
    document.write("<td>" + row.num2 + "</td>");
    document.write("<td>" + row.result + "</td>");
    document.write("</tr>");
}

document.write("</table>");

if (validResults.length > 0) {
    // Finding the lowest and highest results
    let min = Math.min(...validResults);
    let max = Math.max(...validResults);
    
    // Adding up all the valid results
    let total = 0;
    for (let k = 0; k < validResults.length; k++) {
        total += validResults[k];
    }
    
    // Divide the total by how many calculations we did
    let avg = total / validResults.length;

    // Show the summary stats below the history table
    document.write("<br>");
    document.write("<table>");
    document.write("<tr><th>Minimum</th><th>Maximum</th><th>Average</th><th>Total</th></tr>");
    document.write("<tr>");
    document.write("<td>" + min + "</td>");
    document.write("<td>" + max + "</td>");
    document.write("<td>" + avg.toFixed(2) + "</td>"); // Show average rounded to 2 decimal places
    document.write("<td>" + total + "</td>");
    document.write("</tr>");
    document.write("</table>");

} else {
    document.write("<p style='text-align:center'>No valid calculations performed.</p>");
}