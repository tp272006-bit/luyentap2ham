function getNum() {
    let num = prompt("Enter a number");
    area = 2 * 3.14159 * num;
    perimeter = 3.14159 * num * num;
    document.getElementById("output").innerHTML = "kết quả của chu vi là : " + area;
    document.getElementById("outpu").innerHTML = "Kết quả của diện tích là" + perimeter;


}