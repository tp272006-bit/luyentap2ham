function reverseArray(arr) {
    return arr.reverse();
}

function runProgram() {
    // Nhập chuỗi số, cách nhau bằng dấu phẩy
    let input = prompt("Enter numbers separated by commas (e.g. 1,2,3,4,5):");

    // Tách chuỗi thành mảng
    let array = input.split(",").map(Number);

    // Gọi hàm đảo ngược
    let reversed = reverseArray(array);

    // Hiển thị kết quả
    document.getElementById("output").innerHTML =
        "Reversed array: " + reversed.join(", ");
}