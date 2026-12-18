
const ListaEnlazada = require("./ListaEnlazada");

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    // Registrar una atención para una mascota
    registrarAtencion(mascota, atencion) {

        // Crear el historial si no existe
        if (!this.historiales.has(mascota)) {
            this.historiales.set(
                mascota,
                new ListaEnlazada()
            );
        }

        // Obtener el historial de la mascota
        const historial = this.historiales.get(mascota);

        // Agregar la atención al final
        historial.agregarAlFinal(atencion);
    }

    // Obtener el historial de una mascota
    obtenerHistorial(mascota) {
        return this.historiales.get(mascota) || null;
    }

    // Obtener los nombres de las mascotas registradas
    obtenerMascotas() {
        return Array.from(this.historiales.keys());
    }
}

module.exports = RegistroClinico;
