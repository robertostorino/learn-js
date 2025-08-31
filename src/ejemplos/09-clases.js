export class Rectangulo {
    constructor(alto, ancho){
        this.alto = alto; // Propiedad alto
        this.ancho = ancho; // Propiedad ancho
    }

    area(){
        console.log(`El área del rectángulo es ${this.alto * this.ancho}`);
    }
}


// Herencia
// Cuadrado hereda de Rectangulo
//* Rectangulo es la Clase Base
//* Cuadrado es la Clase Derivada

export class Cuadrado extends Rectangulo {
    constructor(alto){
        super(alto, alto); // Hace referencia a la clase base, en este caso Rectangulo
        this.alto = alto;
    }

    area(){
        console.log(`El área del cuadrado es ${this.alto * this.alto}`);
    }
}