// Map: Permite proyectar el contenido de un arreglo para transformarlo en otro
export default function MapEjemplo(){

    //* Ejemplo 1: Transformando números
    const numeros = [1,2,3,4,5];
    const cuadrados = numeros.map(valor => valor * valor); // Recorre el arreglo de números, en cada valor lo multiplica por si mismo. Ejemplo: 1*1 = 1, 2*2 = 4, etc. [1, 4, 9, 16, 25]
    // console.log(cuadrados);

    //* Ejemplo 2: Extrayendo un valor de un arreglo de objetos
    const personas = [
        {id: 1, nombre: 'Roberto', pais: "Argentina"},
        {id: 2, nombre: 'Nahuel', pais: "Francia"},
        {id: 3, nombre: 'Arturo', pais: "Portugal"},
    ];

    // console.log(personas);

    const ids = personas.map(persona => persona.id);
    // console.log(ids);

    const nombres = personas.map(persona => persona.nombre);
    // console.log(nombres);

    // Hago una proyección a un objeto nuevo
    const nombresYPaises = personas.map(persona => {
        return {
            nombre: persona.nombre,
            pais: persona.pais
        }
    });

    // console.log(nombresYPaises);

    //* Ejemplo 3: Generando UI

    const elementosDeLista = numeros.map(valor => 
        `<li>${valor}</li>`
    );

    // [1,2,3] => JOIN: 123  Con Join tomo cada elemento del arreglo y lo concateno.
    const lista = `
        <ul>
            ${elementosDeLista.join("")}
        </ul>
    `
    console.log(lista);
    return lista;
}