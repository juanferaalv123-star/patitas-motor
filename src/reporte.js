
const RegistroClinico = require("./RegistroClinico");

const registro = new RegistroClinico();

// ==================================
// DATOS DE LOLA
// ==================================

registro.registrarAtencion("Lola (gata)", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

registro.registrarAtencion("Lola (gata)", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

registro.registrarAtencion("Lola (gata)", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

// ==================================
// DATOS DE TOBY
// ==================================

registro.registrarAtencion("Toby (perro)", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000
});

registro.registrarAtencion("Toby (perro)", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000
});

registro.registrarAtencion("Toby (perro)", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

// ==================================
// DATOS DE MÍA
// ==================================

registro.registrarAtencion("Mía (gata)", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
});

registro.registrarAtencion("Mía (gata)", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
});

// ==================================
// GENERAR REPORTES
// ==================================

console.log("================================");
console.log("      PATITAS MOTOR");
console.log("      REPORTE CLÍNICO");
console.log("================================");

registro.obtenerMascotas().forEach(mascota => {

    const historial = registro.obtenerHistorial(mascota);

    let total = 0;
    let cantidad = 0;

    console.log("\n================================");
    console.log("MASCOTA:", mascota);
    console.log("================================");

    // Recorrer el historial
    historial.recorrer(atencion => {

        console.log("-------------------------------");
        console.log("Fecha:", atencion.fecha);
        console.log("Motivo:", atencion.motivo);
        console.log("Veterinario:", atencion.veterinario);
        console.log(
            "Costo: $" + atencion.costo.toLocaleString("es-CO")
        );

        total += atencion.costo;
        cantidad++;
    });

    // Buscar la última vacunación registrada
    const vacunacion = historial.buscar(atencion =>
        atencion.motivo.toLowerCase().includes("vacunación")
    );

    console.log("\nRESUMEN CLÍNICO");
    console.log("Número de atenciones:", cantidad);
    console.log(
        "Costo total: $" + total.toLocaleString("es-CO")
    );

    if (vacunacion !== null) {
        console.log(
            "Última vacunación registrada:",
            vacunacion.fecha
        );
    } else {
        console.log("Última vacunación: sin registro");
    }
});
