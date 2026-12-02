# Biblioteca-AM-GP

## Qué hace la aplicación

La aplicación carga una colección de libros de ejemplo y muestra los datos en la consola del navegador. También permite listar los libros, filtrarlos, buscar títulos por texto, contar libros por categoría, añadir y eliminar libros, y mostrar estadísticas.

## Datos de cada elemento

Cada libro tiene estos campos:

| Campo | Descripción |
| --- | --- |
| `id` | Identificador numérico del libro. |
| `codigo` | Código del libro, con el formato `ABC-1234`. |
| `titulo` | Título de la obra. |
| `autor` | Autor o autora. |
| `genero` | Género literario. |
| `tipo` | Tipo de obra, por ejemplo novela u obra de teatro. |
| `fechaSalida` | Fecha de publicación en formato `AAAA-MM-DD`. |
| `paginas` | Número de páginas. |
| `descripcion` | Resumen breve de la obra. |

Los ocho libros de ejemplo son *El principito*, *Cien años de soledad*, *Don Quijote de la Mancha*, *El gran Gatsby*, *1984*, *Moby Dick*, *Orgullo y prejuicio* y *Romeo y Julieta*.

## Trabajo del Sprint 0

- Se muestran los libros con `console.table` y se pueden listar en la consola.
- Se filtran libros por tipo y género, con un límite indicado al llamar a la función.
- Se cuentan libros por género, tipo o antigüedad.
- La búsqueda de texto no distingue entre mayúsculas y minúsculas.
- Se pueden añadir y eliminar libros de la colección.
- Las estadísticas calculan el total y la media de los ID, y muestran el libro con el ID más alto. Si la lista está vacía, se avisa sin calcular.

## Sprint 1

- Se muestra la colección de libros en la página mediante tarjetas creadas con `createElement`, `textContent` y `append`.
- Se puede buscar por texto mientras se escribe, sin distinguir mayúsculas y minúsculas.
- Se pueden ordenar los libros por título, identificador y fecha de salida, sin modificar la colección original.
- Se guarda en una cookie el último criterio de ordenación y se recupera al volver a cargar la página.
- Las fechas se muestran en formato legible y los libros publicados entre hoy y los últimos 30 días se destacan visualmente.
- El formulario permite añadir libros y valida el código con una expresión regular antes de incorporarlos.
- Se muestra un resumen de los resultados encontrados y un mensaje cuando no hay coincidencias.

## Sprint 2

El proyecto se ha reorganizado por dentro: el código está repartido en módulos, los datos están en un fichero JSON que se carga con `fetch`, y las entidades son clases. Por fuera, la página se ve casi igual que en el sprint 1.

### Qué hay en cada módulo

| Módulo | Qué contiene |
| --- | --- |
| `js/libro.js` | La clase `Libro`: constructor que recibe un objeto de datos, un getter (`id`) y un getter (`fechaTexto`), un setter que valida el `id` numérico (lanza un error si no es válido) y un método `esLargo(paginasLimite)` que se usa en la página para marcar los libros largos. |
| `js/biblioteca.js` | La clase `Biblioteca`, que guarda la colección de libros y ofrece los métodos `anadir`, `eliminar`, `buscar`, `listar` y `estadisticas`. Además tiene el método static `desdeDatos(datos)`, que crea la biblioteca a partir de los datos que llegan del JSON. |
| `js/logica.js` | Las funciones que trabajan con los datos sin tocar la página: `listarTodos`, `filtrar`, `contarPorCategoria`, `buscarPorTexto`, `ordenar`, `anadirLibro`, `eliminarLibro`, `estadisticas` y las auxiliares de fechas e ID. |
| `js/interfaz.js` | Lo que toca la página: carga los datos con `fetch`, crea la `Biblioteca`, pinta las tarjetas y el panel de estadísticas, y gestiona los eventos y la cookie del orden. |
| `datos/libros.json` | Los ocho libros de ejemplo, en formato JSON. |

### Clases del proyecto

- **`Libro`**: la entidad. Constructor que recibe un objeto de datos, un getter `id` con su setter que valida que sea un número mayor que cero (si no, lanza un `Error`), un getter `fechaTexto` que devuelve la fecha en formato legible, un método `descripcionTarjeta()` y un método `esLargo(paginasLimite)` que se usa en las tarjetas.
- **`Biblioteca`**: la clase gestora. Guarda la colección y ofrece añadir, eliminar, buscar y listar. Tiene además el método static `desdeDatos(datos)`, que construye la biblioteca desde los datos del JSON (una instancia de `Libro` por cada objeto).

Las dos clases y todos sus métodos están documentados con comentarios JSDoc (`/** … @param … @returns … */`).

### Estadísticas

El panel de estadísticas se calcula con `map`, `filter` y `reduce`, sin bucles `for`. Muestra cuatro datos: total de libros encontrados, cuántas son novelas, páginas totales y media de páginas.

### De dónde salen los datos

Los datos ya no están escritos en el código: viven en `datos/libros.json` y se cargan al abrir la página con `fetch` y `async/await`. La carga se hace con `try/catch`: mientras llega el fichero se muestra «Cargando…» y, si no llega, un mensaje de error; la página no se rompe.

### Lo que se mantiene del sprint 1

Sigue funcionando todo lo del sprint 1: buscador, ordenación, «Mostrando X de Y», cookie con el último orden, fechas legibles y validación del campo código.

### Uso de IA

Redacción del README.

### Trabajo en pareja en este sprint

Reparto orientativo de este sprint (según el autor de cada commit):

- Ángel Montero: clase `Libro` (constructor, getter, setter y método `esLargo`), clase `Biblioteca` y su método static `desdeDatos`, y JSDoc de las clases.
- Guillermo Prol: carga de datos con `fetch` y `async/await` con «Cargando…» y mensaje de error, panel de estadísticas con `map`, `filter` y `reduce`, y adaptación de la interfaz para usar la clase `Biblioteca`.

## Cómo se ejecuta

Abre `index.html` con **Live Server** (no sirve abrirlo con doble clic: al usar módulos y `fetch`, hace falta un servidor). El HTML carga un solo script, `js/interfaz.js`, con `type="module"`. Abre la consola de las herramientas de desarrollo (F12) para ver los resultados de las pruebas.