
const Recepcion = require("..src/Recepcion");
const Editor = require("./Editor");

const recepcion = new Recepcion();
const editor = new Editor();

const DURACION_ATENCION = 20;

// Convertir HH:MM a minutos
function convertirAMinutos(hora) {
    const [horas, minutos] = hora.split(":").map(Number);
    return horas * 60 + minutos;
}

// Convertir minutos a HH:MM
function convertirAHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;

    return `${String(horas).padStart(2, "0")}:${String(resto).padStart(2, "0")}`;
}

// Llegadas del sábado
const llegadas = [
    {
        mascota: "Toby",
        tutor: "Carlos",
        tipo: "General",
        horaLlegada: "08:00",
        motivo: "Control de vacunas"
    },
    {
        mascota: "Max",
        tutor: "María",
        tipo: "General",
        horaLlegada: "08:05",
        motivo: "Revisión de piel"
    },
    {
        mascota: "Luna",
        tutor: "Andrés",
        tipo: "Urgencia",
        horaLlegada: "08:10",
        motivo: "Intoxicación"
    },
    {
        mascota: "Simón",
        tutor: "Laura",
        tipo: "General",
        horaLlegada: "08:20",
        motivo: "Corte de uñas"
    },
    {
        mascota: "Kira",
        tutor: "Pedro",
        tipo: "Urgencia",
        horaLlegada: "08:25",
        motivo: "Herida en pata"
    },
    {
        mascota: "Nala",
        tutor: "Sofía",
        tipo: "General",
        horaLlegada: "08:40",
        motivo: "Desparasitación"
    },
    {
        mascota: "Rocky",
        tutor: "Julián",
        tipo: "Urgencia",
        horaLlegada: "09:00",
        motivo: "Dificultad para respirar"
    }
];

// Preparar eventos
const eventos = llegadas.map(turno => ({
    ...turno,
    minutoLlegada: convertirAMinutos(turno.horaLlegada)
}));

let indiceLlegada = 0;
let reloj = convertirAMinutos("08:00");

let turnoEnAtencion = null;
let finAtencion = null;

const resultados = [];
let errorSimulado = false;

// Registrar la atención cuando termina
function registrarAtencionFinalizada(turno, horaInicio, horaFinalizacion) {
    const atencion = {
        fecha: "Sábado",
        horaLlegada: turno.horaLlegada,
        horaAtencion: convertirAHora(horaInicio),
        horaFinalizacion: convertirAHora(horaFinalizacion),
        motivo: turno.motivo,
        veterinario: "Veterinario de turno",
        tutor: turno.tutor,
        tipo: turno.tipo,
        costo: 0
    };

    // Simular un error únicamente una vez
    if (!errorSimulado) {
        console.log("\n=== ERROR DE RECEPCIÓN ===");

        // Se registra incorrectamente la atención de Toby en Max
        editor.agregar("Max", atencion);

        console.log("La atención de Toby se registró en Max.");

        // Corregir el error
        editor.deshacer();

        console.log("Se deshizo el registro incorrecto.");

        // Registrar en la mascota correcta
        editor.agregar(turno.mascota, atencion);

        console.log("Atención registrada correctamente en Toby.");

        errorSimulado = true;
    } else {
        editor.agregar(turno.mascota, atencion);
    }
}

// Simulación principal
console.log("=== PATITAS MOTOR v0.2 ===\n");

while (
    indiceLlegada < eventos.length ||
    turnoEnAtencion !== null ||
    !recepcion.urgencias.estaVacia() ||
    !recepcion.generales.estaVacia()
) {

    // Registrar las llegadas ocurridas
    while (
        indiceLlegada < eventos.length &&
        eventos[indiceLlegada].minutoLlegada <= reloj
    ) {
        const turno = eventos[indiceLlegada];

        recepcion.registrarLlegada(turno);

        console.log(
            `Llegó ${turno.mascota} (${turno.tipo}) a las ${turno.horaLlegada}`
        );

        indiceLlegada++;
    }

    // Si hay una mascota siendo atendida
    if (turnoEnAtencion !== null) {

        const proximaLlegada = indiceLlegada < eventos.length
            ? eventos[indiceLlegada].minutoLlegada
            : Infinity;

        // Avanzar hasta una nueva llegada si ocurre antes
        // de que termine la atención
        if (proximaLlegada < finAtencion) {
            reloj = proximaLlegada;
            continue;
        }

        // Finalizar atención
        reloj = finAtencion;

        console.log(
            `Terminó ${turnoEnAtencion.mascota} a las ${convertirAHora(reloj)}`
        );

        registrarAtencionFinalizada(
            turnoEnAtencion,
            reloj - DURACION_ATENCION,
            reloj
        );

        turnoEnAtencion = null;
        finAtencion = null;

        continue;
    }

    // Consultar siguiente mascota
    const siguiente = recepcion.llamarSiguiente();

    if (siguiente !== null) {

        const horaInicio = reloj;
        const espera = horaInicio - siguiente.minutoLlegada;

        turnoEnAtencion = siguiente;
        finAtencion = reloj + DURACION_ATENCION;

        resultados.push({
            mascota: siguiente.mascota,
            tipo: siguiente.tipo,
            horaLlegada: siguiente.horaLlegada,
            horaAtencion: convertirAHora(horaInicio),
            horaFinalizacion: convertirAHora(finAtencion),
            espera
        });

        console.log(
            `Atendiendo a ${siguiente.mascota} desde las ${convertirAHora(horaInicio)}`
        );

    } else if (indiceLlegada < eventos.length) {
        reloj = eventos[indiceLlegada].minutoLlegada;
    }
}

// REPORTE FINAL
console.log("\n================================");
console.log("       REPORTE DE ATENCIÓN");
console.log("================================");

console.table(resultados);

// Calcular promedios
function calcularPromedio(tipo) {
    const turnos = resultados.filter(turno => turno.tipo === tipo);

    if (turnos.length === 0) {
        return 0;
    }

    const total = turnos.reduce(
        (suma, turno) => suma + turno.espera,
        0
    );

    return total / turnos.length;
}

console.log(
    "Promedio de urgencias:",
    calcularPromedio("Urgencia").toFixed(2),
    "minutos"
);

console.log(
    "Promedio de generales:",
    calcularPromedio("General").toFixed(2),
    "minutos"
);

// HISTORIALES CLÍNICOS
console.log("\n================================");
console.log("       HISTORIALES CLÍNICOS");
console.log("================================");

for (const mascota of editor.registro.obtenerMascotas()) {
    const historial = editor.registro.obtenerHistorial(mascota);

    console.log(`\nMascota: ${mascota}`);

    historial.recorrer(atencion => {
        console.log({
            fecha: atencion.fecha,
            horaAtencion: atencion.horaAtencion,
            motivo: atencion.motivo,
            veterinario: atencion.veterinario,
            tutor: atencion.tutor,
            costo: atencion.costo
        });
    });

    console.log("Total de atenciones:", historial.obtenerTamanio());
}

// PRUEBA DE SEGURIDAD
console.log("\n=== PRUEBA DE SALA VACÍA ===");

const ultimoTurno = recepcion.llamarSiguiente();

console.log("Resultado:", ultimoTurno);


