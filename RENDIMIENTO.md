# Rendimiento de Patitas Motor v1.0

Las mediciones salen de `pruebas/rendimiento.js` y de `pruebas/cola.js`, ejecutados con Node.js 22. Repetí cada prueba tres veces y puse la corrida del medio. Los tiempos cambian un poco de una ejecución a otra y de un equipo a otro, pero la proporción entre las implementaciones se mantiene.

Para repetirlas:

```bash
node pruebas/rendimiento.js
node pruebas/cola.js
```

## Complejidades

n es la cantidad de nodos, turnos o acciones.

| Estructura | Operación | Tiempo | Memoria extra |
|---|---|---|---|
| Lista enlazada | agregarAlInicio / agregarAlFinal | O(1) | O(1) |
| Lista enlazada | buscar | O(n) | O(1) |
| Lista enlazada | insertarDespuesDe | O(n) | O(1) |
| Lista enlazada | eliminar la cabeza | O(1) | O(1) |
| Lista enlazada | eliminar la cola o un nodo intermedio | O(n) | O(1) |
| Lista enlazada | recorrer / aArreglo | O(n) | O(1) / O(n) |
| Lista enlazada | métodos recursivos | O(n) | O(n) (pila de llamadas) |
| Cola | encolar, desencolar, verFrente, tamanio | O(1) | O(1) |
| Pila | apilar, desapilar, verTope, tamanio | O(1) | O(1) |
| Recepción | registrarLlegada, llamarSiguiente | O(1) | O(1) |
| Editor | agregar | O(1) | O(1) |
| Editor | eliminar, deshacer, rehacer | O(n) | O(1) |
| Catálogo | contar, listar, profundidad, paquete, rango | O(n) | O(profundidad) |
| Catálogo | buscarServicio, rutaDeServicio | O(n) en el peor caso | O(profundidad) |

## Mediciones

### Cola de turnos: nodos contra arreglo (encolar y desencolar todo)

| Turnos | Cola con nodos | Arreglo con push y shift |
|---|---|---|
| 10.000 | 3 ms | 3 ms |
| 50.000 | 8 ms | 244 ms |
| 100.000 | 12 ms | 978 ms |
| 200.000 | 20 ms | 4.067 ms |

Con pocos turnos casi no hay diferencia. Al doblar la cantidad, la cola con nodos tarda el doble (crece de forma lineal), mientras que el arreglo tarda cuatro veces más (crece de forma cuadrática), porque cada `shift()` mueve todos los elementos que quedan.

### Agregar al inicio del historial: lista contra arreglo

| Atenciones | Lista enlazada | Arreglo con unshift |
|---|---|---|
| 10.000 | 2 ms | 9 ms |
| 50.000 | 3 ms | 249 ms |
| 100.000 | 6 ms | 910 ms |

### Recorridos en una lista de 100.000 atenciones

| Operación | Resultado |
|---|---|
| buscar (el último elemento) | unos 2 ms |
| aArreglo | unos 3 ms |
| tamanioRecursivo | RangeError: Maximum call stack size exceeded |

La versión recursiva empieza a fallar cerca de los 14.000 nodos. Por eso las operaciones que pueden recorrer muchas atenciones deben usar las versiones iterativas.

## Proyección

Estimación a partir de las mediciones anteriores (no se midió directamente):

| Turnos | Cola con nodos | Arreglo con push y shift |
|---|---|---|
| 200.000 | 20 ms (medido) | 4 s (medido) |
| 500.000 | unos 50 ms | unos 25 s |
| 1.000.000 | unos 100 ms | unos 100 s |

Para la cola, el tiempo crece en proporción a n. Para el arreglo con `shift()`, crece con n al cuadrado: multiplicar los turnos por 5 multiplica el tiempo por 25. Una clínica real maneja pocos turnos al día, así que ninguna de las dos se nota en el uso diario, pero la cola con nodos no se degrada si el sistema crece.

## Comparación v0.1 contra v1.0

Tomé la v0.1 como la versión simple basada en arreglos (turnos con `push` y `shift`, historiales con arreglos). La v1.0 usa nodos.

| Aspecto | v0.1 (arreglos) | v1.0 (estructuras con nodos) |
|---|---|---|
| Desencolar un turno | O(n), 978 ms para 100.000 turnos | O(1), 12 ms para 100.000 turnos |
| Agregar al inicio del historial | O(n), 910 ms para 100.000 | O(1), 6 ms para 100.000 |
| Acceder a la atención número k | O(1) | O(n) |
| Deshacer y rehacer | no disponible | pilas, agregar es O(1) |
| Prioridad de urgencias | no disponible | dos colas, O(1) |
| Catálogo de servicios | no disponible | recursivo, O(n) |

Lo que se gana: operaciones de turnos y de inicio de lista en tiempo constante. Lo que se pierde: el acceso directo por posición que da el arreglo, y las versiones recursivas tienen un límite de tamaño por la pila de llamadas.
