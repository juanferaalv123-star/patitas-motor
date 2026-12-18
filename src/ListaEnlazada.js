
const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
        
    }


    // Buscar el primer dato que cumpla una condición
    buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }

            actual = actual.siguiente;
        }

        return null;
    }

    // Insertar después del primer nodo que cumpla la condición
    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevoNodo = new Nodo(dato);

                nuevoNodo.siguiente = actual.siguiente;
                actual.siguiente = nuevoNodo;

                // Si insertamos después de la cola,
                // la cola ahora será el nuevo nodo.
                if (actual === this.cola) {
                    this.cola = nuevoNodo;
                }

                this.tamanio++;
                return true;
            }

            actual = actual.siguiente;
        }

        return false;
    }

    // Eliminar el primer nodo que cumpla una condición
    eliminar(condicion) {
        if (this.estaVacia()) {
            return null;
        }

        let actual = this.cabeza;
        let anterior = null;

        while (actual !== null) {
            if (condicion(actual.dato)) {

                // Caso 1: eliminar la cabeza
                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    // Caso 2 y 3: eliminar un nodo posterior
                    anterior.siguiente = actual.siguiente;
                }

                // Si eliminamos la cola
                if (actual === this.cola) {
                    this.cola = anterior;
                }

                this.tamanio--;

                // Si la lista quedó vacía
                if (this.tamanio === 0) {
                    this.cabeza = null;
                    this.cola = null;
                }

                return actual.dato;
            }

            anterior = actual;
            actual = actual.siguiente;
        }

        return null;
    }


    // Agregar un nodo al final
    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }

        this.tamanio++;
    }

    // Agregar un nodo al inicio
    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }

        this.tamanio++;
    }

    // Recorrer la lista ejecutando un callback
    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    // Convertir los datos de la lista en un arreglo
    aArreglo() {
        const arreglo = [];

        this.recorrer((dato) => {
            arreglo.push(dato);
        });

        return arreglo;
    }

    // Comprobar si la lista está vacía
    estaVacia() {
        return this.tamanio === 0;
    }

    // Obtener la cantidad de nodos
    obtenerTamanio() {
        return this.tamanio;
    }
}

module.exports = ListaEnlazada;
