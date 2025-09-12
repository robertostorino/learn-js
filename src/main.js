import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'

// módulos
// import funcionPrincipal, { funcionExportada, configuracionesGlobales } from './ejemplos/01-modulo.js'

// variables
//import VariablesEjemplo from './ejemplos/02-variables.js'

// arrowFunction
// import { EjemploThis } from './ejemplos/03-funcionesFlecha.js'

// Template strings
// import TemplateStringsEjemplo from './ejemplos/04-templateStrings.js'

// Operador Ternario
// import OperadorTernarioEjemplo from './ejemplos/05-operadorTernario.js'

// Literales de Objetos Mejorado
// import LiteralesDeObjetosMejorado from './ejemplos/06-literalesDeObjetosMejorado.js'

// Destructurar
// import DestructurarEjemplo from './ejemplos/07-destructurar.js'

// Operador Spread
// import OperadorSpreadEjemplo from './ejemplos/08-operadorSpread.js'

// Clases
// import { Cuadrado, Rectangulo } from './ejemplos/09-clases.js'

// Arreglo Map
// import MapEjemplo from './ejemplos/10-arregloMap.js'

//Promesa
// import { Promesa } from './ejemplos/11-asincrona.js'
import { AsyncAwait } from './ejemplos/11-asincrona.js'

document.querySelector('#app').innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1>Hello Vite!</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite logo to learn more
    </p>
  </div>
  <div id="listado">
  </div>
`

setupCounter(document.querySelector('#counter'))

// módulos
//funcionExportada();
//console.log(configuracionesGlobales.idioma);
//funcionPrincipal();

// variables
//VariablesEjemplo();

// arrowFunction

// Se está ejecutando en el contexto Window de mi navegador, por eso cuando se ejecuta saludarNormal no encuentra el valor de nombre.
// Por el contrario, en el arrow function su contexto es en donde fue declarado.

// window.nombre = 'Claudia'; // Pero si en window seteo la variable nombre, entonces toma eso para el contexto de saludoNormal.

// EjemploThis(); 


// Template Strings
//TemplateStringsEjemplo();

// Operador Ternario
// OperadorTernarioEjemplo();

// Literales de Objetos Mejorado
// LiteralesDeObjetosMejorado();

// Destructurar
// DestructurarEjemplo();

// Operador Spread
// OperadorSpreadEjemplo();

// Clases
// Instanciar: Crear una variable a partir del tipo
// const rectangulo1 = new Rectangulo(2, 3);

// console.log(rectangulo1.alto);
// rectangulo1.area();

// const reactangulo2 = new Rectangulo(4, 5);
// reactangulo2.area();

// const cuadrado1 = new Cuadrado(5);
// cuadrado1.area();

// Arreglo Map
// const lista = MapEjemplo();
// document.querySelector("#listado").innerHTML = lista;

// Promesa
// Promesa();
AsyncAwait();