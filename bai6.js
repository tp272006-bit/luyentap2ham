function isPositiveInteger(num) {
    if (num > 0 && Number.isInteger(num)) {
        return true
    } else {
        return false
    }
}
function runProgram() {
    let num = parseFloat(prompt("Enter a number:"))
    let result = isPositiveInteger(num)

    if (result) {
        document.getElementById("output").innerHTML = num + " is a positive integer."

    } else {
        document.getElementById("output").innerHTML = num + " is NOT a positive integer."

    }
}
