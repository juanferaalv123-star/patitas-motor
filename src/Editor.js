
const RegistroClinico = require("./RegistroClinico");
const Pila = require("./Pila");
const Nodo = require("./Nodo");

class Editor {
    constructor() {
        this.registro = new RegistroClinico();
        this.deshacerPila = new Pila();
        this.rehacerPila = new Pila();
    }

    // Inserta una atención en una posición específica
    insertarEnIndice(mascota, atencion, indice) {
        let historial = this.registro.obtenerHistorial(mascota);

        // Si no existe el historial, lo creamos
        if (historial === null) {
            this.registro.registrarAtencion(mascota, atencion);
            return;
        }

        const nuevoNodo = new Nodo(atencion);

        // Insertar al principio
        if (indice === 0) {
            nuevoNodo.siguiente = historial.cabeza;
            historial.cabeza = nuevoNodo;

            if (historial.cola === null) {
                historial.cola = nuevoNodo;
            }

            historial.tamanio++;
            return;
        }

        let actual = historial.cabeza;
        let posicion = 0;

        while (actual !== null && posicion < indice - 1) {
            actual = actual.siguiente;
            posicion++;
        }

        if (actual === null) {
            historial.agregarAlFinal(atencion);
            return;
        }

        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo;

        if (nuevoNodo.siguiente === null) {
            historial.cola = nuevoNodo;
        }

        historial.tamanio++;
    }

    // Busca la posición de una atención por referencia
    obtenerIndice(mascota, atencion) {
        const historial = this.registro.obtenerHistorial(mascota);

        if (historial === null) {
            return -1;
        }

        let actual = historial.cabeza;
        let indice = 0;

        while (actual !== null) {
            if (actual.dato === atencion) {
                return indice;
            }

            actual = actual.siguiente;
            indice++;
        }

        return -1;
    }

    // Agrega una atención al historial
    agregar(mascota, atencion) {
        const historial = this.registro.obtenerHistorial(mascota);
        const indice = historial === null ? 0 : historial.obtenerTamanio();

        this.registro.registrarAtencion(mascota, atencion);

        this.deshacerPila.apilar({
            tipo: "agregar",
            mascota,
            atencion,
            indice
        });

        // Una acción nueva elimina la posibilidad de rehacer
        this.rehacerPila = new Pila();
    }

    // Elimina la primera atención que cumple la condición
    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);

        if (historial === null) {
            return null;
        }

        let actual = historial.cabeza;
        let indice = 0;

        while (actual !== null && !condicion(actual.dato)) {
            actual = actual.siguiente;
            indice++;
        }

        if (actual === null) {
            return null;
        }

        const atencion = actual.dato;

        historial.eliminar(dato => dato === atencion);

        this.deshacerPila.apilar({
            tipo: "eliminar",
            mascota,
            atencion,
            indice
        });

        this.rehacerPila = new Pila();

        return atencion;
    }

    // Revierte la última acción
    deshacer() {
        const accion = this.deshacerPila.desapilar();

        if (accion === null) {
            return false;
        }

        if (accion.tipo === "agregar") {
            const historial = this.registro.obtenerHistorial(accion.mascota);

            if (historial !== null) {
                historial.eliminar(
                    dato => dato === accion.atencion
                );
            }
        } else if (accion.tipo === "eliminar") {
            this.insertarEnIndice(
                accion.mascota,
                accion.atencion,
                accion.indice
            );
        }

        this.rehacerPila.apilar(accion);

        return true;
    }

    // Repite la última acción deshecha
    r// Repite la última acción deshecha
rehacer() {
    const accion = this.rehacerPila.desapilar();

    if (accion === null) {
        return false;
    }

    if (accion.tipo === "agregar") {
        this.insertarEnIndice(
            accion.mascota,
            accion.atencion,
            accion.indice
        );

    } else if (accion.tipo === "eliminar") {
        const historial = this.registro.obtenerHistorial(accion.mascota);

        if (historial !== null) {
            historial.eliminar(
                dato => dato === accion.atencion
            );

            // Si el historial quedó vacío, retirar la mascota del Map.
            if (historial.estaVacia()) {
                this.registro.historiales.delete(accion.mascota);
            }
        }
    }

    this.deshacerPila.apilar(accion);

    return true;
};
}

module.exports = Editor;