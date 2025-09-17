//ejercicio 1: funcion declarativa y expresada
function calcularCuadrado(numero){
    return numero ** 2;
}
const calcularCubo = function(numero){
    return numero ** 3;
}

console.log("Cuadrado de 2:", calcularCuadrado(2));
console.log("Cubo de 3:", calcularCubo(3));

//Arrow function
const saludar =  (nombre, edad = 18) => {
    console.log(`Hola ${nombre}, tienes ${edad} años`);
}

console.log("Funciones arrow");
saludar("Rodrigo", 34);
saludar("Rocio");

//Creacion de objetos
console.log("Objeto creado");
const persona = {
    nombre : "Rodrigo",
    edad: 34,
    comision: 3,
    carrera : "Tecnicatura Universitaria en Programacion",
    mostrarInfo() {
        console.log(`Hola soy ${this.nombre}, estoy en la Comision ${this.comision} de la carrera ${this.carrera} `);
    }
}
persona.mostrarInfo()