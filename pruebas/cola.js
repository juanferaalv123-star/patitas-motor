
const Cola = require("../src/Cola");
const { performance } = require("perf_hooks");

const cola = new Cola();

// Cinco turnos de prueba
const turnos = [
    {
        mascota: "Lola",
        tutor: "Carlos",
        horaLlegada: "08:00",
        motivo: "Vacunación"
    },
    {
        mascota: "Toby",
        tutor: "María",
        horaLlegada: "08:05",
        motivo: "Control médico"
    },
    {
        mascota: "Mía",
        tutor: "Andrés",
        horaLlegada: "08:10",
        motivo: "Revisión"
    },
    {
        mascota: "Max",
        tutor: "Laura",
        horaLlegada: "08:15",
        motivo: "Baño y limpieza"
    },
    {
        mascota: "Luna",
        tutor: "Pedro",
        horaLlegada: "08:20",
        motivo: "Vacunación"
    }
];

console.log("=== PRUEBAS DE LA COLA ===");

// Encolar los cinco turnos
turnos.forEach(turno => cola.encolar(turno));

console.log("Cantidad de turnos:", cola.tamanio());
console.log("Primer turno:", cola.verFrente());

// Desencolar dos turnos
console.log("Turno atendido:", cola.desencolar());
console.log("Turno atendido:", cola.desencolar());

console.log("Turno que sigue:", cola.verFrente());
console.log("Turnos pendientes:", cola.tamanio());

// Mostrar los turnos restantes
console.log("\n=== TURNOS PENDIENTES ===");

while (!cola.estaVacia()) {
    console.log(cola.desencolar());
}

console.log("¿La cola está vacía?", cola.estaVacia());
console.log("Tamaño final:", cola.tamanio());

// Probar desencolar una cola vacía
console.log("Desencolar cola vacía:", cola.desencolar());

// ======================================
// COMPARACIÓN DE RENDIMIENTO: 100.000
// ======================================

const TOTAL = 100000;

const datos = Array.from({ length: TOTAL }, (_, i) => ({
    mascota: `Mascota ${i + 1}`,
    tutor: `Tutor ${i + 1}`,
    horaLlegada: "09:00",
    motivo: "Consulta"
}));

// Prueba con Cola basada en nodos
const colaPrueba = new Cola();

let inicio = performance.now();

datos.forEach(turno => colaPrueba.encolar(turno));

let finEncolarCola = performance.now();

while (!colaPrueba.estaVacia()) {
    colaPrueba.desencolar();
}

let finDesencolarCola = performance.now();

const tiempoEncolarCola = finEncolarCola - inicio;
const tiempoDesencolarCola = finDesencolarCola - finEncolarCola;

// Prueba con arreglo y push/shift
const arreglo = [];

inicio = performance.now();

datos.forEach(turno => arreglo.push(turno));

let finEncolarArreglo = performance.now();

while (arreglo.length > 0) {
    arreglo.shift();
}

let finDesencolarArreglo = performance.now();

const tiempoEncolarArreglo = finEncolarArreglo - inicio;
const tiempoDesencolarArreglo = finDesencolarArreglo - finEncolarArreglo;

console.log("\n=== RENDIMIENTO CON 100.000 TURNOS ===");

console.log("Cola con nodos:");
console.log("Encolar:", tiempoEncolarCola.toFixed(3), "ms");
console.log("Desencolar:", tiempoDesencolarCola.toFixed(3), "ms");
console.log(
    "Total:",
    (tiempoEncolarCola + tiempoDesencolarCola).toFixed(3),
    "ms"
);

console.log("\nArreglo con push y shift:");
console.log("Encolar:", tiempoEncolarArreglo.toFixed(3), "ms");
console.log("Desencolar:", tiempoDesencolarArreglo.toFixed(3), "ms");
console.log(
    "Total:",
    (tiempoEncolarArreglo + tiempoDesencolarArreglo).toFixed(3),
    "ms"
);


