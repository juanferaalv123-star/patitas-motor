
const Cola = require("./Cola");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    // Registra una mascota según el tipo de atención
    registrarLlegada(turno) {
        if (turno.tipo.toLowerCase() === "urgencia") {
            this.urgencias.encolar(turno);
        } else if (turno.tipo.toLowerCase() === "general") {
            this.generales.encolar(turno);
        } else {
            throw new Error("Tipo de atención no válido");
        }
    }

    // Atiende primero las urgencias
    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }

        if (!this.generales.estaVacia()) {
            return this.generales.desencolar();
        }

        return null;
    }
}


const Cola = require("./Cola");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno.tipo.toLowerCase() === "urgencia") {
            this.urgencias.encolar(turno);
        } else if (turno.tipo.toLowerCase() === "general") {
            this.generales.encolar(turno);
        } else {
            throw new Error("Tipo de atención no válido");
        }
    }

    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }

        if (!this.generales.estaVacia()) {
            return this.generales.desencolar();
        }

        console.log("No hay mascotas esperando. La sala está vacía.");
        return null;
    }
}

module.exports = Recepcion;



