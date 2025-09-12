export function Promesa(){
    fetch('http://jsonplaceholder.typicode.com/todos/1')
    .then(respuesta => respuesta.json())
    .catch(error => console.error("Hubo un error:",error))
    .then(json => console.log(json));
}

// El fetch api retorna una promesa, por eso utilizo el primer then
// Luego, el json también retorna una promesa y por eso utilizo el segundo then

export async function AsyncAwait(){
    try{
        const respuesta = await fetch('http://jsonplaceholder.typicode.com/todos/1');
        const json = await respuesta.json(); // utilizo el await porque el json retorna una promesa
        console.log(json);
    }catch (error){
        console.error('Hubo un error en AsyncAwait');
    }
}


// NOTA: Para hacer un debug, debo colocar la palabra debugger en la siguiente línea que desee inspeccionar.
// Entonces al ejecutar y que el programa llegue al debugger, se pausará para inspeccionar.
//
// debugger;