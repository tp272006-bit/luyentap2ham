function swapnumber(a, b) {
    let temp = a;
    a = b;
    b = temp;
    document.getElementById("output").innerHTML =
        "After swapping: a = " + a + ", b = " + b;

}
function runProgram() {
    let num1 = parseInt(prompt("Enter a first number"));
    let num2 = parseInt(prompt("Enter a second number"));

    document.getElementById("outpu").innerHTML =
        "Before swapping a = : " + num1 + ", b = " + num2

    swapnumber(num1, num2);
}