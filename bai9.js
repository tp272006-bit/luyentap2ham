function countCharacter(arr, char) {
    let count = 0;


    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === char) {
            count++;
        }
    }


    if (count === 0) {
        return -1;
    } else {
        return count;
    }
}

function runProgram() {

    let input = prompt("Enter characters separated by commas (e.g. a,b,c,a,d):");
    let arr = input.split(",").map(item => item.trim());


    let char = prompt("Enter the character to search for:");


    let result = countCharacter(arr, char);


    if (result === -1) {
        document.getElementById("output").innerHTML =
            `The character "${char}" was not found in the array.`;
    } else {
        document.getElementById("output").innerHTML =
            `The character "${char}" appears ${result} time(s) in the array.`;
    }
}