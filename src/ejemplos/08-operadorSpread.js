export default function OperadorSpreadEjemplo(){
    //* Ejemplo 1: Operador spread con una función

    const sumar = (a,b) => a + b;

    const numeros = [2,3];

    // const resultado = sumar(numeros[0], numeros[1]);

    const resultado = sumar(...numeros); // rompe el arreglo y coloca el primer valor del arreglo en el primer parámetro de la función, el segundo valor del arreglo en el segundo parámetro de la función y así

    // console.log(resultado); // 5

    //* Ejemplo 2: Concatenar arreglos

    const masNumeros = [1, ...numeros]; // [1, 2, 3]

    const masNumeros2 = [1, numeros]; // [1, [2, 3]]

    // console.log(masNumeros);
    // console.log(masNumeros2);

    //* Ejemplo 3: Concatenando varios arreglos

    const otrosNumeros = [4, 5];

    const muchosNumeros = [...numeros, ...otrosNumeros]; // [2, 3, 4, 5]

    //* Ejemplo 4: Destructurando y usando el operador spread sobre un arreglo

    const [primero, ...resto] = muchosNumeros;

    // console.log(muchosNumeros);
    // console.log(primero);
    // console.log(resto);


    // Ejemplo 5: Clonando un arreglo
    //? NOTA: Los arreglos en JavaScript son tipo de Referencia. Cuando asigno a una variable un arreglo, estoy asignando una referencia al valor en memoria.
    //? Si modifico el valor que tiene en memoria, ese cambio se propaga a cualquier variable que haga referencia a dicho valor.

    // const muchosNumeros2 = muchosNumeros;
    // muchosNumeros2.push(6);

    // console.log(muchosNumeros);
    // console.log(muchosNumeros2);

    const muchosNumerosClonados = [...muchosNumeros]; // Creo un nuevo arreglo
    muchosNumerosClonados.push(6);

    // console.log(muchosNumeros);
    // console.log(muchosNumerosClonados);


    // Ejemplo 6: Operador spread sobre un objeto

    const persona = {
        nombre: 'Roberto',
        apellido: 'Storino'
    };

    const persona2 = {
        ...persona,
        edad: 999,
        dirección: {
            pais: "Argentina",
            provincia: "Buenos Aires"
        }
    }

    // console.log(persona2);

    // Ejemplo 7: Clonando un objeto

    const persona3 = {...persona2};
    persona3.nombre = "Claudia";

    // console.log(persona2);
    // console.log(persona3);

    // Ejemplo 8: Destructurar y operador spread sobre un objeto

    const {edad, dirección, ...persona4} = persona2;

    console.log(edad);
    console.log(dirección);
    console.log(persona4);



}