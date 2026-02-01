
function sum1() {
    const a = (document.getElementById("num1").value);
    const b = document.getElementById("num2").value;
    let y = +a + +b;
    console.log(y);
   document.getElementById("sum").innerHTML = y;
}
//const a = (document.getElementById("num1").value);
//console.log(a);
//let b = document.getElementById("num2");
//let y = sum(a,b);
//document.getElementById("sum").innerHTML = sum(a,b);
//console.log(y);
//document.writeln(y);
//alert("welcome to game");
//confirm("you want to inter the game");