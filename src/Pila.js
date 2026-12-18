
const Nodo = require("./Nodo");

class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    // Agrega un elemento en la cima
    apilar(dato) {
        const nuevoNodo = new Nodo(dato);

        nuevoNodo.siguiente = this.tope;
        this.tope = nuevoNodo;

        this.cantidad++;
    }

    // Retira y devuelve el elemento de la cima
    desapilar() {
        if (this.estaVacia()) {
            return null;
        }

        const dato = this.tope.dato;
        this.tope = this.tope.siguiente;

        this.cantidad--;

        return dato;
    }

    // Consulta el elemento de la cima sin retirarlo
    verTope() {
        if (this.estaVacia()) {
            return null;
        }

        return this.tope.dato;
    }

    // Comprueba si la pila está vacía
    estaVacia() {
        return this.tope === null;
    }

    // Devuelve la cantidad de elementos
    tamanio() {
        return this.cantidad;
    }
}

module.exports = Pila;
