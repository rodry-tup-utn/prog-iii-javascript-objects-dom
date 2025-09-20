//ejercicio 1: funcion declarativa y expresada
function calcularCuadrado(numero) {
  return numero ** 2;
}
const calcularCubo = function (numero) {
  return numero ** 3;
};

console.log("Cuadrado de 2:", calcularCuadrado(2));
console.log("Cubo de 3:", calcularCubo(3));

//Arrow function
const saludar = (nombre, edad = 18) => {
  console.log(`Hola ${nombre}, tienes ${edad} años`);
};

console.log("Funciones arrow");
saludar("Rodrigo", 34);
saludar("Rocio");

//Creacion de objetos
console.log("Objeto creado");
const persona = {
  nombre: "Rodrigo",
  edad: 34,
  comision: 3,
  carrera: "Tecnicatura Universitaria en Programacion",
  mostrarInfo() {
    console.log(
      `Hola soy ${this.nombre}, estoy en la Comision ${this.comision} de la carrera ${this.carrera} `
    );
  },
};
persona.mostrarInfo();

//Desestructuracion

const { nombre, edad, comision: miComision } = persona;	//se puede modificar el nombre de la propiedad al hacer la desestructuracion;
console.log("Propiedades desestructuradas:");
console.log("Nombre: " + nombre);
console.log("Edad: " + edad);
console.log("Comision: " + miComision);

//Spread - Rest
const numeros = [1, 2, 3];
numeros.push(...[4, 5, 6]);	//los elementos del array se agregan directamente a la lista, no se agrega otra lista.
console.log(numeros);

const sumarNumeros = function (...numeros) {	///aqui podemos enviar un numero variable de numeros
  return numeros.reduce((a, b) => a + b, 0);
};

const sumaTotal = sumarNumeros(1, 2, 3, 4, 5);
console.log(sumaTotal);

//Manipulacion del DOM
//seleccionamos los elementos del DOM
const $titulo = document.getElementById("titulo");
const $cambiarTituloboton = document.getElementById("cambiar-titulo");
const $botonAgregarElemento = document.getElementById("agregar-elemento");
const $lista = document.getElementById("lista-ejercicios");
const $listaDinamica = document.getElementById("lista-dinamica");

$cambiarTituloboton.addEventListener("click", function () {	//creamos la funcion para cambiar el titulo de la pagina
  const textoAnterior = "Trabajo Práctico de JavaScript";
  if ($titulo.textContent != textoAnterior) {
    $titulo.textContent = textoAnterior;
  } else {
    $titulo.textContent = "Se cambio el contenido del titulo";
  }
});

//funcion de agregar elemento a la lista dinamica en una constante para luego poder reutilizarla mas adelante.
const agregarAListaDinamica = function (
  texto = "Elemento agregado dinamicamente"
) {
  const $li = document.createElement("li");
  $li.textContent = texto;
  if (texto == "") {
    alert("Ingresa un texto!");
    return; //Si no hay texto no agregamos un elemento vacio
  }
  $li.style.cursor = "pointer";
  $li.addEventListener("click", function () {
    $listaDinamica.removeChild($li);
  });
  $listaDinamica.appendChild($li);
};

$botonAgregarElemento.addEventListener("click", () => {	//se pone la funcion dentro de la funcion anonima para su correcto funcionamiento
  agregarAListaDinamica();
});

//Agregar li con input y boton
const $input = document.getElementById("input-texto");
const $agregarTexto = document.getElementById("agregar-texto");

$agregarTexto.addEventListener("click", () => {
  agregarAListaDinamica($input.value);
  $input.value = "";
});

//event submit y preventDefault
const $inputFormulario = document.getElementById("input-formulario");
const $botonFormulario = document.getElementById("boton-formulario");

const enviarFormulario = function (e) {
  e.preventDefault();		//se previene el comportamiento predeterminado del evento
  const texto = $inputFormulario.value;
  if (texto === "") {
    alert("Debes ingresar algun texto");
    return;
  }
  alert(texto);
  $inputFormulario.value = "";
};

$botonFormulario.addEventListener("click", enviarFormulario);

//keydown y evento change
const KEY_INTRO = "Enter";	//la tecla que se va a identificar es enter la cual se coloca dentro de una variable
$inputFormulario.addEventListener("keydown", (e) => {
  if (e.key == KEY_INTRO) {
    enviarFormulario(e);
    console.log("Formulario enviado con tecla intro");
  }
});

const modificarParrafo = function (opcionElegida) {
	//Coloco los valores del select dentro de un objeto para acceder directamente despues.
  const OPCION = {
    opcionUno: "Opcion 1",
    opcionDos: "Opcion 2",
    opcionTres: "Opcion 3",
  };

  const texto = document.getElementById("parrafo-select");
  texto.textContent = `Seleccionaste la ${OPCION[opcionElegida]}`;
};

const $selectUsuario = document.getElementById("select-usuario");
$selectUsuario.addEventListener("change", () => {
  const texto = $selectUsuario.value;
  console.log("Seleccionaste", texto);
  modificarParrafo(texto);
});
