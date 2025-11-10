function isDigit(char) {
    if (char >= '0' && char <= '9') {
        return true;
    } else {
        return false;
    }
}
function runProgram() {
    let inputchar = prompt("Enter a single Character: ");
    let result = isDigit(inputchar);
    if (result) {
        document.getElementById("output").innerHTML =
            "The Character" +inputchar + " is a number "
    } else {
        document.getElementById("output").innerHTML =
            "The character" +inputchar + " is NOT a number "
    }

}