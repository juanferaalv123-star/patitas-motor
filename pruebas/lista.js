
const assert = require("assert");
const ListaEnlazada = require("../src/ListaEnlazada");

// Función para verificar cabeza, cola y tamanio
function verificar(lista, primero, ultimo, cantidad) {
    assert.strictEqual(
        lista.cabeza?.dato,
        primero
    );

    assert.strictEqual(
        lista.cola?.dato,
        ultimo
    );

    assert.strictEqual(
        lista.obtenerTamanio(),
        cantidad
    );

    assert.strictEqual(
        lista.estaVacia(),
        cantidad === 0
    );

    console.log("Prueba correcta:", lista.aArreglo());
}

// =====================================
// CASO 1: Agregar al final de lista vacía
// =====================================

console.log("\nCASO 1");

const lista1 = new ListaEnlazada();

verificar(lista1, undefined, undefined, 0);

lista1.agregarAlFinal("A");

verificar(lista1, "A", "A", 1);

// =====================================
// CASO 2: Agregar al inicio de lista vacía
// =====================================

console.log("\nCASO 2");

const lista2 = new ListaEnlazada();

verificar(lista2, undefined, undefined, 0);

lista2.agregarAlInicio("A");

verificar(lista2, "A", "A", 1);

// =====================================
// CASO 3: Agregar al final con un nodo
// =====================================

console.log("\nCASO 3");

const lista3 = new ListaEnlazada();

lista3.agregarAlFinal("A");

verificar(lista3, "A", "A", 1);

lista3.agregarAlFinal("B");

verificar(lista3, "A", "B", 2);

// =====================================
// CASO 4: Agregar al inicio con un nodo
// =====================================

console.log("\nCASO 4");

const lista4 = new ListaEnlazada();

lista4.agregarAlFinal("A");

verificar(lista4, "A", "A", 1);

lista4.agregarAlInicio("B");

verificar(lista4, "B", "A", 2);

// =====================================
// CASO 5: Agregar al final con varios nodos
// =====================================

console.log("\nCASO 5");

const lista5 = new ListaEnlazada();

lista5.agregarAlFinal("A");
verificar(lista5, "A", "A", 1);

lista5.agregarAlFinal("B");
verificar(lista5, "A", "B", 2);

lista5.agregarAlFinal("C");
verificar(lista5, "A", "C", 3);

lista5.agregarAlFinal("D");

verificar(lista5, "A", "D", 4);

// =====================================
// CASO 6: Agregar al inicio con varios nodos
// =====================================

console.log("\nCASO 6");

const lista6 = new ListaEnlazada();

lista6.agregarAlFinal("A");
verificar(lista6, "A", "A", 1);

lista6.agregarAlFinal("B");
verificar(lista6, "A", "B", 2);

lista6.agregarAlFinal("C");
verificar(lista6, "A", "C", 3);

lista6.agregarAlInicio("D");

verificar(lista6, "D", "C", 4);

// =====================================
// PRUEBA DE RECORRER Y A ARREGLO
// =====================================

console.log("\nPRUEBA DE RECORRIDO");

lista6.recorrer((dato) => {
    console.log("Dato:", dato);
});

console.log("Arreglo:", lista6.aArreglo());

console.log("\nTODAS LAS PRUEBAS FINALIZARON CORRECTAMENTE");
