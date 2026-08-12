    // Funciones para procesar los números
    function serie() {        
        var n = parseInt(document.getElementById("n1").value);
        c = 1;
        cadena = '';
        while (c<=n) {
          cadena += c + "-";
          c++;
        }
        document.getElementById("res1").innerText=cadena;
    }

    // Función para calcular números primos
    function primos() {        
        var n = parseInt(document.getElementById("n2").value);
        var encontrados = 0;
        var c = 2;
        var cadena = '';
        while (encontrados < n) {
            var esPrimo = true;
            for (var i = 2; i < c; i++) {
                if (c % i === 0) {
                    esPrimo = false;
                    break;
                }
            }
            if (esPrimo) {
                cadena += c + ' ';
                encontrados++;
            }
            c++;
        }
        document.getElementById("res2").innerText = cadena.trim();
   
    }