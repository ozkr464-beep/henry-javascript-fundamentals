
console.log("JavaScript conectado correctamente");
const nombreUsuario = "Oscar";
let mensajes = 0;
const precioProducto = 1499;
let puntaje = 0;

console.log("Usuario:", nombreUsuario);
console.log("Mensajes:", mensajes);
console.log("Precio del producto:", precioProducto);
console.log("Puntaje:", puntaje);
puntaje = puntaje + 50;
console.log("Puntaje actualizado:", puntaje);

function saludar(nombre) {
  return `Hola, ${nombre}!`;
}
console.log(saludar("Aylin"));

function calcularDoble(numero) {
  return numero * 2;
}

console.log("Doble de 50:", calcularDoble(50));

const tareas = [
  "Diseñar física de derrape en curvas urbanas",
  "Modelar iluminación nocturna de la pista",
  "Ajustar sonido del escape de motos deportivas"
];

console.log("Tareas iniciales:", tareas);
console.log("Cantidad de tareas:", tareas.length);
console.log("Primera tarea:", tareas[0]);
console.log("Última tarea:", tareas[tareas.length - 1]);
tareas.push("Probar colisiones y rendimiento en FPS");
console.log("Tareas actualizadas:", tareas);

function clasificarNota(nota) {
  if (nota >= 60) {
    return "Aprobado";
  } else {
    return "Desaprobado";
  }
}
console.log(clasificarNota(45)); // "Desaprobado"
console.log(clasificarNota(59)); // "Desaprobado"
console.log(clasificarNota(60)); // "Aprobado"
console.log(clasificarNota(95)); // "Aprobado"

function clasificarNotaTernario(nota) {
  return nota >= 60 ? "Aprobado" : "Desaprobado";
}

console.log(clasificarNotaTernario(59)); // "Desaprobado"
console.log(clasificarNotaTernario(60)); // "Aprobado"

for (let i = 0; i < tareas.length; i++) {
  console.log(`Tarea ${i}: ${tareas[i]}`);
}
tareas.forEach(function(tarea) {
  console.log(tarea);
});


const indiceAleatorio = Math.floor(
  Math.random() * tareas.length
);

// Obtén la tarea utilizando indiceAleatorio.
const tareaSeleccionada = tareas[indiceAleatorio];

// Muestra el índice generado.
console.log("Índice aleatorio:", indiceAleatorio);

// Muestra la tarea seleccionada.
console.log("Tarea seleccionada:", tareaSeleccionada);