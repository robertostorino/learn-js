export default function VariablesEjemplo(){
    let apellido = "Storino";
    let edad = 99;
    let fecha = new Date();

    // Inicializo un objeto con sus propiedades
    let persona = {
        nombre: 'Roberto',
        apellido: 'Storino',
        fechaActual: new Date(),
        estadoLogueado: true
    };

    //Una función
    let miFuncion = function duplicar(valor) {
        return 2 * valor
    };

    // Para las variables se puede utilizar let o var
    // Pero se termina utilizando let por estandar, ya que tiene un scope local y nos evitará problemas en un código muy extenso.

    // CONSTANTES

    const continente = "América";
    // No se puede reasignar el valor de una constante => No puedo hacer continente = "Europa"

    const ingredientes = ['Queso', 'Jamón'];

    // No se puede hacer =>      ingredientes = ['Salame'];
    ingredientes.push('Vegetales'); // Se puede ya que no estoy modificando el valor de ingredientes, sino que estoy modificando el objeto interno al que representa
    console.log(ingredientes);
    ingredientes.pop('Jamón');
    console.log(ingredientes);
}