
const Editor = require("../src/Editor");

const editor = new Editor();

const A = {
    id: "A",
    fecha: "01/06",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
};

const B = {
    id: "B",
    fecha: "02/06",
    motivo: "Control médico",
    veterinario: "Dr. Gómez",
    costo: 40000
};

const C = {
    id: "C",
    fecha: "03/06",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
};

// Convierte una pila en un arreglo para mostrarla
// desde el elemento más antiguo hasta el tope.
function mostrarPila(pila) {
    const elementos = [];
    let actual = pila.tope;

    while (actual !== null) {
        elementos.unshift(actual.dato.tipo + " " + actual.dato.atencion.id);
        actual = actual.siguiente;
    }

    return elementos.length > 0 ? elementos.join(" -> ") : "Vacía";
}

// Muestra el historial y las dos pilas
function mostrarEstado(paso) {
    const historial = editor.registro.obtenerHistorial("Lola");

    const atenciones = historial === null
        ? []
        : historial.aArreglo().map(atencion => atencion.id);

    console.log("\n" + paso);
    console.log("Historial:", atenciones.join(" -> ") || "Vacío");
    console.log("Deshacer:", mostrarPila(editor.deshacerPila));
    console.log("Rehacer:", mostrarPila(editor.rehacerPila));
}

// 1. Agregar A
editor.agregar("Lola", A);
mostrarEstado("1. Agregar A");

// 2. Agregar B
editor.agregar("Lola", B);
mostrarEstado("2. Agregar B");

// 3. Eliminar A
editor.eliminar("Lola", atencion => atencion.id === "A");
mostrarEstado("3. Eliminar A");

// 4. Deshacer eliminación de A
editor.deshacer();
mostrarEstado("4. Deshacer");

// 5. Deshacer agregado de B
editor.deshacer();
mostrarEstado("5. Deshacer");

// 6. Rehacer agregado de B
editor.rehacer();
mostrarEstado("6. Rehacer");

// 7. Agregar C: debe vaciar la pila de rehacer
editor.agregar("Lola", C);
mostrarEstado("7. Agregar C");

// 8. Intentar rehacer: no debe ocurrir nada
const resultado = editor.rehacer();

console.log("\n¿Se pudo rehacer la acción?", resultado);
mostrarEstado("8. Rehacer después de agregar C");
