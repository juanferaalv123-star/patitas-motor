Lista después de perder el enlace
cabeza
Nodo 1

Vacunación · $85.000
siguiente = null

Cadena interrumpida


¿Qué ocurre al ejecutar el recorrido?

El ciclo while solamente imprimirá la primera atención (vacunación).

Esto sucede porque:
1. El recorrido comienza desde cabeza.
2. Llega al primer nodo.
3. Consulta actual.siguiente.
4. Encuentra null porque eliminamos la conexión.
5. El ciclo termina y no puede llegar a los otros nodos.
Conclusión: una lista enlazada depende de sus referencias para conectar los elementos. Si se pierde un enlace, los nodos que están después de esa conexión dejan de ser accesibles desde la cabeza, aunque todavía existan en memoria.



//////////------//////////

Caso 1: Agregar al final de una lista vacía
ESTADO INICIAL
cabeza = null · cola = null · tamanio = 0


DESPUÉS DE AGREGAR A
cabeza y cola
[A]

siguiente = null


Ambas referencias apuntan al mismo nodo. tamanio = 1.

Caso 2: Agregar al inicio de una lista vacía
El resultado es igual al caso anterior: cabeza y cola apuntan al nuevo nodo y tamanio = 1.
Caso 3: Agregar al final de una lista con un nodo
ANTES
cabeza
cola

[A]

siguiente = null

DESPUÉS DE AGREGAR B AL FINAL
[A]
cabeza

[B]
cola


A.siguiente apunta a B. tamanio = 2.

Caso 4: Agregar al inicio de una lista con un nodo
ANTES
[A]
cabeza y cola

DESPUÉS DE AGREGAR B AL INICIO
[B]
cabeza

[A]
cola


B.siguiente apunta a A. tamanio = 2.

Caso 5: Agregar al final de una lista con varios nodos
ANTES
[A]

[B]

[C]


cabeza = A · cola = C

DESPUÉS DE AGREGAR D AL FINAL
[A]

[B]

[C]

[D]


C.siguiente apunta a D y cola cambia a D. tamanio = 4.

Caso 6: Agregar al inicio de una lista con varios nodos
ANTES
[A]

[B]

[C]


cabeza = A · cola = C

DESPUÉS DE AGREGAR D AL INICIO
[D]

[A]

[B]

[C]


D.siguiente apunta a A y cabeza cambia a D. La cola sigue siendo C. tamanio = 4.






Caso 1. Eliminar la cabeza
Antes
cabeza
A
B
C
cola


Después de eliminar A
cabeza
B
C
cola

La cabeza cambia para apuntar a B. La cola continúa apuntando a C. Tamaño: 2.

Caso 2. Eliminar un nodo intermedio
Antes
cabeza
A
B
C
cola


Después de eliminar B
cabeza
A
C
cola

A.siguiente ahora apunta a C. La cabeza y la cola no cambian. Tamaño: 2.

Caso 3. Eliminar la cola
Antes
cabeza
A
B
C
cola


Después de eliminar C
cabeza
A
B
cola

B.siguiente cambia a null y cola cambia para apuntar a B. Tamaño: 2.

¿Qué tienen en común los tres casos?

Siempre debemos actualizar las referencias necesarias y disminuir tamanio en uno. Si eliminamos el único nodo, tanto cabeza como cola deben quedar en null.


Los resultados esperados de los seis casos son:
Caso	Lista final	cabeza	cola	tamanio
Eliminar en lista vacía	[]	null	null	0
Eliminar único nodo A	[]	null	null	0
Eliminar cabeza A	[B,C]	B	C	2
Eliminar cola C	[A,B]	A	B	2
Eliminar Z inexistente	[A,B]	A	B	2
Insertar C después de B	[A,B,C]	A	C	3

Complejidad de las operaciones
Agrega esta tabla a tu bitácora:
Operación	Complejidad	Justificación
buscar()	O(n)	Puede recorrer todos los nodos.
insertarDespuesDe()	O(n)	Necesita encontrar el nodo donde insertar.
eliminar()	O(n)	Necesita encontrar el nodo y su anterior.
Eliminar cabeza	O(1)	Solo cambia la referencia cabeza.
Eliminar cola	O(n)	Debe recorrer la lista para encontrar el nodo anterior.

¿Por qué eliminar la cola requiere O(n)?
Esta es una de las preguntas más importantes de la actividad.

Nuestra lista enlazada es simplemente enlazada. Eso significa que cada nodo solamente conoce al siguiente mediante siguiente.

Aunque tenemos una referencia directa a cola, esa referencia solamente nos permite llegar al nodo C.

Para eliminarlo necesitamos encontrar el nodo B,
Pero el nodo C no tiene una referencia hacia atrás que nos permita encontrar B directamente.

Por eso debemos recorrer la lista desde la cabeza hasta encontrar el nodo anterior a la cola.

Conclusión: eliminar la cabeza es O(1), mientras que eliminar la cola es O(n) en una lista simplemente enlazada.



Operación	Lista enlazada	Arreglo
Agregar al final	O(1)	O(1)*
Agregar al inicio	O(1)	O(n)
Acceder a atención número k	O(n)	O(1)
Buscar un elemento	O(n)	O(n)
Eliminar el primero	O(1)	O(n)

* En arreglos dinámicos, agregar al final es O(1) amortizado; ocasionalmente puede requerir O(n) al redimensionarse.
Explicación de la comparación
- Agregar al final: la lista enlazada utiliza la referencia cola, mientras que el arreglo normalmente agrega mediante push().
- Agregar al inicio: la lista enlazada solo cambia referencias; el arreglo debe desplazar los demás elementos.
- Acceder a la posición k: el arreglo permite acceder directamente mediante índices, pero la lista debe recorrer los nodos.
- Buscar: ambas estructuras pueden necesitar revisar todos sus elementos.
- Eliminar el primero: la lista cambia la cabeza, mientras que el arreglo debe desplazar los elementos restantes.
Conclusión: la lista enlazada es conveniente cuando necesitamos agregar o eliminar elementos al inicio y al final. El arreglo es más conveniente cuando necesitamos acceder frecuentemente a posiciones específicas.





Después de encolar los tres turnos
frente
Lola

Toby

Mía

final

Lola será atendida primero y Mía fue la última en llegar.

Después de desencolar una vez
frente
Toby

Mía

final
Antes: frente → Lola → Toby → Mía ← final



Después: frente → Toby → Mía ← final



Tamaño inicial: 3.



Tamaño después de desencolar: 2.


Operacion	Cola con nodos	Arreglo
Encolar  push	O1 	O1 amortizado
Desencolar  shift	O1	On;
Ver el frente	O1	O1
Comprobar si está vacía	O1	O1;
Consultar tamaño	O1	O1

Explicación:
- Cola con nodos: para encolar se conecta un nodo al final y para desencolar se mueve la referencia frente al siguiente nodo. No es necesario desplazar los demás elementos.
- Arreglo: push() agrega al final de forma amortizada constante, pero shift() elimina el primer elemento y debe reorganizar los índices de los elementos restantes. Por eso su complejidad es O(n).
- Ver el frente: en ambos casos se consulta directamente el primer elemento.
- Tamaño: en nuestra cola se guarda en cantidad; en JavaScript los arreglos tienen la propiedad length.


Implementación	Encolar 100.000	Desencolar 100.000	Tiempo total
Cola con nodos	___ ms	___ ms	___ ms
Arreglo (push / shift)	___ ms	___ ms	___ ms


Orden	Mascota	Tipo	Llegada	Inicio de atención	Espera
1	Toby	General	8:00	8:00	0 min
2	Luna	Urgencia	8:10	8:20	10 min
3	Kira	Urgencia	8:25	8:40	15 min
4	Rocky	Urgencia	9:00	9:00	0 min
5	Max	General	8:05	9:20	75 min
6	Simón	General	8:20	9:40	80 min
7	Nala	General	8:40	10:00	80 min

Explicación del orden:
1. A las 8:00 llega Toby y comienza su atención inmediatamente. Termina a las 8:20.
2. A las 8:20 ya esperan Max y Luna, y acaba de llegar Simón. Se atiende primero a Luna porque es una urgencia. Termina a las 8:40.
3. A las 8:40 esperan Kira, Max, Simón y acaba de llegar Nala. Se atiende a Kira por ser urgencia. Termina a las 9:00.
4. A las 9:00 llega Rocky. Como es una urgencia, se atiende antes que las consultas generales.
5. A las 9:20 ya no quedan urgencias, así que se atienden Max, Simón y Nala en el orden en que llegaron.

