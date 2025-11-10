function calculateFactorial(n) {
    if (n < 0) {
        return "Cannot calculate factorial of a negative number!";
    }

    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

function runProgram() {
    let num = parseInt(prompt("Enter an integer:"));
    if (isNaN(num)) {
        alert("Please enter a valid number!");
        return;
    }

    let result = calculateFactorial(num);
    document.getElementById("output").innerHTML =
        "The factorial of " + num + " is: " + result;
}