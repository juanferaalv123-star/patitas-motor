
const assert = require("assert");
const ListaEnlazada = require("../src/ListaEnlazada");

// Comprobar cabeza, cola y tamanio
function verificar(lista, primero, ultimo, cantidad, nombre) {
    assert.strictEqual(
        lista.cabeza ? lista.cabeza.dato : null,
        primero
    );

    assert.strictEqual(
        lista.cola ? lista.cola.dato : null,
        ultimo
    );

    assert.strictEqual(lista.tamanio, cantidad);

    assert.strictEqual(
        lista.estaVacia(),
        cantidad === 0
    );

    assert.strictEqual(
        lista.cabeza === null,
        cantidad === 0
    );

    assert.strictEqual(
        lista.cola === null,
        cantidad === 0
    );

    console.log("Correcto:", nombre);
    console.log("Lista:", lista.aArreglo());
    console.log("Tamaño:", lista.obtenerTamanio());
    console.log("--------------------------");
}

// Crear una condición para buscar por nombre
const porNombre = (nombre) => dato => dato === nombre;

// ====================================
// CASO 1: Eliminar en una lista vacía
// ====================================

console.log("\nCASO 1");

const lista1 = new ListaEnlazada();

const eliminado1 = lista1.eliminar(porNombre("A"));

assert.strictEqual(eliminado1, null);

verificar(lista1, null, null, 0, "Eliminar lista vacía");

// ====================================
// CASO 2: Eliminar el único nodo
// ====================================

console.log("\nCASO 2");

const lista2 = new ListaEnlazada();

lista2.agregarAlFinal("A");

verificar(lista2, "A", "A", 1, "Antes de eliminar único nodo");

const eliminado2 = lista2.eliminar(porNombre("A"));

assert.strictEqual(eliminado2, "A");

verificar(lista2, null, null, 0, "Eliminar único nodo");

// ====================================
// CASO 3: Eliminar la cabeza
// ====================================

console.log("\nCASO 3");

const lista3 = new ListaEnlazada();

lista3.agregarAlFinal("A");
lista3.agregarAlFinal("B");
lista3.agregarAlFinal("C");

verificar(lista3, "A", "C", 3, "Antes de eliminar cabeza");

const eliminado3 = lista3.eliminar(porNombre("A"));

assert.strictEqual(eliminado3, "A");

verificar(lista3, "B", "C", 2, "Eliminar cabeza");

// ====================================
// CASO 4: Eliminar la cola
// ====================================

console.log("\nCASO 4");

const lista4 = new ListaEnlazada();

lista4.agregarAlFinal("A");
lista4.agregarAlFinal("B");
lista4.agregarAlFinal("C");

verificar(lista4, "A", "C", 3, "Antes de eliminar cola");

const eliminado4 = lista4.eliminar(porNombre("C"));

assert.strictEqual(eliminado4, "C");

verificar(lista4, "A", "B", 2, "Eliminar cola");

// ====================================
// CASO 5: Eliminar algo que no existe
// ====================================

console.log("\nCASO 5");

const lista5 = new ListaEnlazada();

lista5.agregarAlFinal("A");
lista5.agregarAlFinal("B");

verificar(lista5, "A", "B", 2, "Antes de buscar inexistente");

const eliminado5 = lista5.eliminar(porNombre("Z"));

assert.strictEqual(eliminado5, null);

verificar(lista5, "A", "B", 2, "Eliminar dato inexistente");

// ====================================
// CASO 6: Insertar después de la cola
// ====================================

console.log("\nCASO 6");

const lista6 = new ListaEnlazada();

lista6.agregarAlFinal("A");
lista6.agregarAlFinal("B");

verificar(lista6, "A", "B", 2, "Antes de insertar");

const insertado = lista6.insertarDespuesDe(
    porNombre("B"),
    "C"
);

assert.strictEqual(insertado, true);

verificar(lista6, "A", "C", 3, "Insertar después de la cola");

// ====================================
// PRUEBAS DE BUSCAR E INSERTAR
// ====================================

console.log("\nPRUEBAS ADICIONALES");

const encontrado = lista6.buscar(porNombre("A"));

assert.strictEqual(encontrado, "A");

console.log("Buscar A:", encontrado);

const noEncontrado = lista6.buscar(porNombre("Z"));

assert.strictEqual(noEncontrado, null);

console.log("Buscar Z:", noEncontrado);

// Insertar después de un nodo intermedio
const resultado = lista6.insertarDespuesDe(
    porNombre("A"),
    "X"
);

assert.strictEqual(resultado, true);

verificar(lista6, "A", "C", 4, "Insertar después de A");

console.log("Todas las pruebas finalizaron correctamente.");
