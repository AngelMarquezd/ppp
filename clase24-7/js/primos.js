function SeriePrimos(){
    var n = parseInt(document.getElementById("N").value);
    var cadena = " ";
    var num = 2, c = -1;
    for (i=1;i<=n;i++) {
        c = 0;
        for (j = 1; j<=num; j++) {
            if(num % j == 0) {
                c++;
            }
        }
        if(c == 2){
            cadena = cadena + num + ", ";
        }else{
            i--;
        }
        num++;
    }
    document.getElementById("res").innerText=cadena;
}