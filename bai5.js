function findSmallest(num1, num2, num3) {
    let smallest = num1;

    if (num2 < smallest) {
        smallest = num2;
    }
    if (num3 < smallest) {
        smallest = num3;
    }

    return smallest;
}

function runProgram() {
    // Get input from the user
    let n1 = parseInt(prompt("Enter the first integer:"));
    let n2 = parseInt(prompt("Enter the second integer:"));
    let n3 = parseInt(prompt("Enter the third integer:"));

    // Call the function
    let result = findSmallest(n1, n2, n3);

    // Display the result
    document.getElementById("output").innerHTML =
        "The smallest number is: " + result;
}