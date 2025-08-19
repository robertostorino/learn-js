export default function LiteralesDeObjetosMejorado(){

    let apellido = 'Storino';

    const paisProp = 'pais';
    const paisValor = 'RD';
    let persona = {
        nombre: 'Roberto',
        apellido,     // El objeto persona, en su propiedad "apellido", está tomando el valor de la variable "apellido" definida dentro de la función
        funcionNormal(){},
        functionFlecha: () => {},

        // Puedo colocar como el nombre de una propiedad una variable. Funciona si utilizo los corchetes.
        [paisProp]: paisValor,   // Aquí la propiedad dirá "pais" y el valor dirá "RD"
    };

    //! Es una función anónima que tiene como parámetro prop, y devuelve la propriedad "prop" de persona
    ///////////////////////////////////////////////////////////////////////////////
    //* NOTA: Utilizando [] puedo acceder dinámicamente a la propiedad de un objeto.  */  
    //////////////////////////////////////////////////////////////////////////////
    const retornarValorPropiedadPersona = (prop) => persona[prop];

    console.log(retornarValorPropiedadPersona('apellido'));

    console.log(persona);
}