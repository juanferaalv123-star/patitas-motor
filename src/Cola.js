
const Nodo = require("./Nodo");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    // Agrega un turno al final de la cola
    encolar(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.frente = nuevoNodo;
            this.final = nuevoNodo;
        } else {
            this.final.siguiente = nuevoNodo;
            this.final = nuevoNodo;
        }

        this.cantidad++;
    }

    // Retira y devuelve el primer turno
    desencolar() {
        if (this.estaVacia()) {
            return null;
        }

        const dato = this.frente.dato;
        this.frente = this.frente.siguiente;
        this.cantidad--;

        if (this.frente === null) {
            this.final = null;
        }

        return dato;
    }

    // Consulta el primer turno sin retirarlo
    verFrente() {
        if (this.estaVacia()) {
            return null;
        }

        return this.frente.dato;
    }

    // Comprueba si la cola está vacía
    estaVacia() {
        return this.frente === null;
    }

    // Devuelve la cantidad de turnos pendientes
    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;
