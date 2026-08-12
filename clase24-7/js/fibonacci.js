function Fibonacci(){
    var n = parseInt(document.getElementById("num").value);
    var cadena = " ";
    var a = 0, b = 1;
    c = 1;
    for (;;) {
        cadena = cadena + a + ", ";
        suma = a + b;
        a = b; 
        b = suma; 
        c++;
        if(c > n) break;   
    }
    document.getElementById("resu").innerText=cadena;
}