function duplicar(valor){
    return valor * 2;
}

// FUNCIÓN ANÓNIMA | ARROW FUNCTION
// Lo que está después del = es una función que no tiene nombre, y al utilizar => se le llama función flecha (Arrow Function)
// La => separa los parámetros de entrada del cuerpo de la función.

let funcionAnonima = (valor) => {
    return valor * 2;
}

// SI el cuerpo es de una sola línea, puedo simplificar
let funcionAnonima2 = (valor) => valor * 2;

funcionAnonima(3); // 6

// Función Anónima con varios argumentos
let sumar = (sumando1, sumando2) => sumando1 + sumando2;

sumar(1, 2); // 3

// Función Anónima sin argumentos
let imprimirAlgo = () => console.log('prueba');

imprimirAlgo();

// EJEMPLO

function FuncionQueRecibeComoParametroUnaFuncion(funcion){
    funcion();
}

FuncionQueRecibeComoParametroUnaFuncion(imprimirAlgo);

FuncionQueRecibeComoParametroUnaFuncion(() => console.log('lo que yo quiera')); // En lugar de pasarle el nombre de una función, le pasé la función anónima.

// Uso del THIS
// El this te permite acceder al contexto en el cual se ejecuta el código actual. No es lo mismo para una función ordinaria que para una anónima.
// En una función ordinaria, el this es el valor del objeto que hizo la invocación. El this varía según cómo ejecutamos la función.
// En una función flecha, el this no depende de quién llamó la función, sino el lugar en cual la función fue definida. El ambiente original


export function EjemploThis(){
    const persona = {
        nombre: 'Goku',
        edad: 99,

        saludarNormal: function(){
            setTimeout(function(){
                console.log('Hola, soy ' + this.nombre);
            }, 1000)
        },

        saludarFlecha: function(){
            setTimeout(() => {
                console.log('Hola, soy ' + this.nombre);
            }, 1000)
        }
    };

    persona.saludarNormal(); // Hola, soy undefined
    persona.saludarFlecha(); // Hola, soy Goku
}