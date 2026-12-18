# Patitas Motor v1.0

Motor de gestión de historiales clínicos, recepción y catálogo de servicios para una clínica veterinaria, desarrollado con JavaScript y Node.js. No usa librerías externas.

## Descripción

Patitas Motor permite:

- Registrar las atenciones médicas de cada mascota en un historial.
- Organizar los turnos de recepción, con prioridad para las urgencias.
- Corregir registros equivocados con deshacer y rehacer.
- Consultar el catálogo de servicios, buscar un servicio con su ruta y calcular el precio de un paquete.

## Novedades de la v1.0 (MiniRetos 9 al 12)

- **MiniReto 9, catálogo recursivo:** `src/dominio/catalogo.js` con `contarServicios`, `listarCatalogo` y `profundidad`.
- **MiniReto 10, búsquedas y paquetes:** `buscarServicio`, `rutaDeServicio`, `precioPaquete` (10 % de descuento aplicado una sola vez) y `serviciosEnRango`.
- **MiniReto 11, historial recursivo:** `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo` e `imprimirAlReves` en la lista enlazada, comparados con sus versiones iterativas.
- **MiniReto 12, lanzamiento:** `demo.js`, `pruebas/todo.js`, organización en `estructuras/` y `dominio/`, y esta documentación.

## Estructuras implementadas y su uso en Patitas

| Estructura | Archivo | Uso en Patitas |
|---|---|---|
| Nodo | src/estructuras/Nodo.js | Guarda un dato y la referencia al siguiente nodo. Es la base de las demás |
| Lista enlazada | src/estructuras/ListaEnlazada.js | Historial clínico de cada mascota |
| Cola (FIFO) | src/estructuras/Cola.js | Turnos de la sala de espera: dos colas, una de urgencias y otra de consultas generales |
| Pila (LIFO) | src/estructuras/Pila.js | Acciones para deshacer y rehacer del editor |
| Map | (propio de JavaScript) | Relaciona cada mascota con su historial |
| Objetos anidados y recursión | src/dominio/catalogo.js | Catálogo de servicios por categorías y subcategorías |

Clases del dominio (src/dominio/):

- **RegistroClinico**: guarda un Map de mascota a lista enlazada de atenciones.
- **Recepcion**: dos colas; siempre se llama primero a las urgencias.
- **Editor**: registra y elimina atenciones y guarda cada acción en dos pilas para deshacer y rehacer.
- **catalogo**: el catálogo y sus funciones recursivas (contar, listar, profundidad, buscar, ruta, paquete y rango de precios).

## Organización del proyecto

```text
patitas-motor/
├── demo.js
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   ├── dominio/
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   └── catalogo.js
│   ├── simulacion.js
│   └── reporte.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── operaciones.js
│   ├── cola.js
│   ├── editor.js
│   ├── catalogo.js
│   ├── recursion.js
│   ├── rendimiento.js
│   └── todo.js
├── bitacora.md
├── RENDIMIENTO.md
└── README.md
```

## Requisitos

- Node.js instalado (se probó con la versión 22).
- Un editor de código, como Visual Studio Code.

No hay que instalar dependencias: no se necesita `npm install`.

## Cómo ejecutar la demostración

Desde la carpeta raíz del proyecto:

```bash
node demo.js
```

Muestra cinco secciones numeradas:

1. Catálogo de servicios con su jerarquía.
2. Simulación de la mañana con urgencias.
3. Corrección con deshacer y rehacer.
4. Historiales finales.
5. Búsqueda de un servicio con su ruta y el precio de un paquete.

## Cómo ejecutar las pruebas

Pruebas finales (un caso normal y uno borde de cada estructura, con OK o FALLA):

```bash
node pruebas/todo.js
```

Pruebas de cada MiniReto:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/operaciones.js
node pruebas/cola.js
node pruebas/editor.js
node pruebas/catalogo.js
node pruebas/recursion.js
node pruebas/rendimiento.js
```

`pruebas/cola.js` incluye la comparación de rendimiento entre la cola con nodos y un arreglo con `push` y `shift` (100.000 turnos). `pruebas/recursion.js` muestra el desbordamiento de la pila con 100.000 nodos.

Otros programas de la versión anterior siguen funcionando:

```bash
node src/simulacion.js
node src/reporte.js
```

## Día 3: recursión (MiniRetos 9 al 12)

| MiniReto | Qué se agregó | Dónde |
|---|---|---|
| 9 | Catálogo anidado y funciones recursivas `contarServicios`, `listarCatalogo` y `profundidad` | src/dominio/catalogo.js |
| 10 | Búsqueda recursiva: `buscarServicio`, `rutaDeServicio`, `precioPaquete` (descuento del 10 % aplicado una sola vez) y `serviciosEnRango` | src/dominio/catalogo.js |
| 11 | Métodos recursivos de la lista enlazada: `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo` e `imprimirAlReves` | src/estructuras/ListaEnlazada.js |
| 12 | Demostración, pruebas finales, organización en carpetas y esta documentación | demo.js, pruebas/todo.js, README.md |

Pruebas de esta parte:

```bash
node pruebas/catalogo.js    # MiniRetos 9 y 10
node pruebas/recursion.js   # MiniReto 11 (incluye el desbordamiento de pila con 100.000 nodos)
node pruebas/todo.js        # MiniReto 12
```

Ejemplo de uso del catálogo:

```js
const { catalogo, rutaDeServicio, precioPaquete } = require("./src/dominio/catalogo");

rutaDeServicio(catalogo, "Gata");
// ["Patitas", "Cirugías", "Esterilización", "Gata"]

precioPaquete(catalogo.subcategorias[1]); // Cirugías: 702000
```

El diseño de cada función, la traza de la pila de llamadas y el análisis del error del descuento están en la bitácora.

## Complejidad de las operaciones

n es la cantidad de nodos, turnos, acciones o servicios (según la estructura).

| Estructura | Operación | Complejidad |
|---|---|---|
| Nodo | Crear un nodo | O(1) |
| Lista enlazada | agregarAlInicio | O(1) |
| Lista enlazada | agregarAlFinal | O(1) |
| Lista enlazada | buscar | O(n) |
| Lista enlazada | insertarDespuesDe | O(n) |
| Lista enlazada | eliminar (cabeza) | O(1) |
| Lista enlazada | eliminar (cola o nodo intermedio) | O(n) |
| Lista enlazada | recorrer / aArreglo | O(n) |
| Lista enlazada | tamanioRecursivo, costoTotalRecursivo, buscarRecursivo, imprimirAlReves | tiempo O(n), memoria O(n) por la pila de llamadas |
| Cola | encolar | O(1) |
| Cola | desencolar | O(1) |
| Cola | verFrente, estaVacia, tamanio | O(1) |
| Pila | apilar | O(1) |
| Pila | desapilar | O(1) |
| Pila | verTope, estaVacia, tamanio | O(1) |
| Map (historiales) | obtener un historial por mascota | O(1) promedio |
| Recepción | registrarLlegada, llamarSiguiente | O(1) |
| Editor | agregar | O(1) |
| Editor | eliminar, deshacer, rehacer | O(n) (hay que recorrer el historial) |
| Catálogo | contarServicios, listarCatalogo, profundidad, precioPaquete, serviciosEnRango | O(n) (recorre todo el catálogo) |
| Catálogo | buscarServicio, rutaDeServicio | O(n) en el peor caso (se detienen al encontrar el servicio) |

Nota sobre la recursión: las versiones recursivas sobre la lista gastan un marco de la pila de llamadas por nodo. Con listas de decenas de miles de nodos ocurre `RangeError: Maximum call stack size exceeded`, así que para operaciones que pueden recorrer muchos nodos conviene usar las versiones iterativas.

## Rendimiento

Las mediciones, la proyección y la comparación con la versión basada en arreglos están en [RENDIMIENTO.md](RENDIMIENTO.md).

## Versión

**v1.0 – Lanzamiento**

Integra historiales clínicos, recepción con prioridad, editor con deshacer y rehacer, y el catálogo de servicios con operaciones recursivas.
