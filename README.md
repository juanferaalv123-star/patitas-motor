
# Patitas Motor v0.2

Motor de gestión de historiales clínicos y recepción veterinaria desarrollado con JavaScript y Node.js.

## Descripción

Patitas Motor permite registrar las atenciones médicas de mascotas, organizar los turnos de recepción mediante prioridades y administrar los historiales clínicos.

La versión 0.2 integra listas enlazadas, colas y pilas para simular el funcionamiento de una clínica veterinaria.

## Funcionalidades

- Registro de atenciones por mascota.
- Administración de historiales clínicos mediante listas enlazadas.
- Organización de turnos mediante colas FIFO.
- Prioridad de atención para las urgencias.
- Cálculo de tiempos de espera.
- Reportes de atención por mascota.
- Sistema de deshacer y rehacer mediante pilas LIFO.
- Corrección de registros equivocados.
- Validación cuando no existen turnos pendientes.

## Estructuras de datos

| Estructura | Función |
|---|---|
| Nodo | Almacena información y enlaces |
| Lista enlazada | Organiza los historiales clínicos |
| Cola | Administra los turnos de recepción |
| Pila | Permite deshacer y rehacer acciones |
| Map | Relaciona mascotas con sus historiales |

## Organización del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   ├── reporte.js
│   ├── Cola.js
│   ├── Recepcion.js
│   ├── simulacion.js
│   ├── Pila.js
│   └── Editor.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── operaciones.js
│   ├── cola.js
│   └── editor.js
├── bitacora.md
└── README.md
```

## Requisitos

- Node.js instalado.
- Git instalado.
- Un editor de código, como Visual Studio Code.

## Ejecución

Desde la carpeta raíz del proyecto, ejecutar:

### Simulación completa v0.2

```bash
node src/simulacion.js
```

### Reporte de historiales clínicos

```bash
node src/reporte.js
```

### Pruebas de nodos

```bash
node pruebas/nodos.js
```

### Pruebas de listas enlazadas

```bash
node pruebas/lista.js
```

### Pruebas de operaciones

```bash
node pruebas/operaciones.js
```

### Pruebas de colas

```bash
node pruebas/cola.js
```

### Pruebas de deshacer y rehacer

```bash
node pruebas/editor.js
```

## Versión

**v0.2 – Integración de estructuras de datos**

Esta versión integra la recepción con prioridad, el registro de historiales clínicos y la corrección de acciones mediante deshacer y rehacer.
