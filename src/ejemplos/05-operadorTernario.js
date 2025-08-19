export default function OperadorTernarioEjemplo(){
    const edad = 12;

    // Sin operador ternario
    // let mensaje;

    // if (edad >= 18) {
    //     mensaje = "Eres mayor de edad.";
    // } else {
    //     mensaje = "Eres menor de edad.";
    // }

    // Con operador ternario

    // EXPRESIÓN BOOLEANA ? SENTENCIA-TRUE : SENTENCIA-FALSE
    const mensaje = edad >= 18 ? "Eres mayor de edad." : "Eres menor de edad";

    console.log(mensaje);

}