
segun este ejercicio como se adaptaria a mi proyecto de la manera mas sencilla 
El zip solo trae carpetas vacías (css/, js/) y un .git. La parte importante del ejercicio está en la imagen, pero mi modelo no puede leer imágenes directamente. Voy a usar la skill VLM para "ver" el enunciado.

Voy a usar el CLI z-ai vision para leer el contenido del enunciado en la imagen.

Ya tengo el enunciado. Antes de plantear la adaptación, voy a revisar si el .git del proyecto trae los archivos reales (porque las carpetas css/ y js/ salieron vacías al descomprimir).

Confirmado: el zip no trae código fuente, solo la estructura de carpetas vacías (css/, js/) y un .git sin commits. Así que no puedo ver tu js/datos.js ni tu js/interfaz.js reales. Voy a darte la adaptación más sencilla al tema de tu proyecto — Biblioteca / libros (en el enunciado el ejemplo era Recetario / recetas) — y te dejo los archivos de referencia listos para copiar.

El enunciado (lo que transcribí de la imagen) pide, en resumen: pasar tus datos de js/datos.js a un fichero JSON que la página pide con fetch al arrancar, y que todo siga funcionando igual. Son 4 pasos.

Voy a crear los dos archivos de referencia en download/.

Listo. Aquí va la adaptación más sencilla a tu proyecto Biblioteca.

Qué pide el ejercicio (lo que dice la imagen)
Pasar tus datos de js/datos.js a un fichero JSON que la página pide con fetch al arrancar. La página tiene que verse y funcionar igual. Son 4 pasos: crear el JSON, cargarlo con fetch, proteger contra null mientras llega, y borrar el viejo datos.js.

Adaptación a tu Biblioteca (lo más simple)
En el enunciado el ejemplo usaba Recetario/recetas.json. En tu proyecto es Biblioteca/libros.json. Solo cambia el nombre de la colección y de la clase; la mecánica es idéntica.

1) Crea datos/libros.json — copia el array que tenías en js/datos.js y conviértelo a JSON:

sin export, sin const, sin ; → empieza por [ y acaba por ]
claves y textos entre comillas dobles
sin comas tras el último elemento ni el último campo
Archivo de referencia: datos/libros.json (usa tus libros reales; el mío es solo para mostrar el formato).

2) En js/interfaz.js sustituye el import por fetch — la clase Biblioteca ya no se crea al principio (los datos aún no han llegado); se crea dentro del .then():

js
let biblioteca = null;                 // todavía no hay datos

fetch("datos/libros.json")
  .then(respuesta => respuesta.json())
  .then(lista => {
    biblioteca = Biblioteca.desdeLista(lista);
    actualizar();                      // pinta cuando ya han llegado
  });
3) Guardia anti-null — si alguien busca antes de que lleguen los datos, actualizar() (y el submit) hace return al principio:

js
if (biblioteca === null) { return; }
4) Borra js/datos.js cuando funcione (ya no se usa).

Patrón completo (con comentarios antes/después): interfaz_referencia_fetch.js.

Supuestos que hice (porque el zip venía vacío)
El zip solo trae las carpetas css/ y js/ vacías y un .git sin commits, así que no pude ver tu datos.js ni tu interfaz.js reales. Asumí lo razonable para un proyecto "Biblioteca":

La clase gestora se llama Biblioteca (con un método estático Biblioteca.desdeLista(lista)), y la variable biblioteca.
La función que pinta se llama actualizar() y el formulario/buscador usa un elemento formulario.
Si en tu proyecto los nombres son otros (p. ej. Library, pintar(), formAdd), solo cambia esos nombres en los dos bloques de arriba; la lógica de fetch + guardia es la misma.

Comprueba antes de entregar (la lista del enunciado)
La página se ve igual abriéndola con Live Server, sin errores en rojo en la consola.
En la pestaña Red (F12) aparece la petición de datos/libros.json con estado 200.
Buscar, ordenar, recargar el panel y añadir siguen funcionando.
Sabes seguir el recorrido: fetch → 1er then (json) → 2º then (instancias + pintar).
⚠️ Ojo: fetch con un file:// directo (doble clic en el HTML) falla por CORS; por eso el enunciado insiste en Live Server. Si ves un error de tipo CORS o Failed to fetch, es por abrirlo sin servidor, no por tu código.

Si me pegas aquí tu js/datos.js y tu js/interfaz.js actuales, te devuelvo los dos archivos ya adaptados con tus nombres reales de campos y funciones, en vez de referencia genérica.

Generated files
2
File
interfaz_referencia_fetch
· js
File
libros
· json
// js/datos.js
// Colección de libros de la biblioteca.

export const datosLibros = [
    {
        id: 1,
        titulo: "El principito",
        autor: "Antoine de Saint-Exupéry",
        genero: "Ficción",
        tipo: "Novela",
        fechaSalida: "1943-04-06",
        paginas: 186,
        descripcion: "Un cuento filosófico que narra la historia de un joven príncipe que viaja a través del espacio y aprende lecciones sobre la vida y la naturaleza humana."
    },
    {
        id: 2,
        titulo: "Cien años de soledad",
        autor: "Gabriel García Márquez",
        genero: "Realismo mágico",
        tipo: "Novela",
        fechaSalida: "1967-05-30",
        paginas: 296,
        descripcion: "Una obra maestra del realismo mágico que cuenta la historia de la familia Buendía a lo largo de varias generaciones en el pueblo ficticio de Macondo."
    },
    {
        id: 3,
        titulo: "Don Quijote de la Mancha",
        autor: "Miguel de Cervantes",
        genero: "Novela",
        tipo: "Novela",
        fechaSalida: "1605-01-16",
        paginas: 346,
        descripcion: "Considerada la primera novela moderna, narra las aventuras de Don Quijote y su escudero Sancho Panza."
    },
    {
        id: 4,
        titulo: "El gran Gatsby",
        autor: "F. Scott Fitzgerald",
        genero: "Novela",
        tipo: "Novela",
        fechaSalida: "1925-04-10",
        paginas: 266,
        descripcion: "Una novela que explora la decadencia y el exceso de la sociedad estadounidense durante los años 20, a través de la historia de Jay Gatsby."
    },
    {
        id: 5,
        titulo: "1984",
        autor: "George Orwell",
        genero: "Distopía",
        tipo: "Novela",
        fechaSalida: "1949-06-08",
        paginas: 321,
        descripcion: "Una novela distópica que explora un futuro totalitario donde el gobierno controla todos los aspectos de la vida."
    },
    {
        id: 6,
        titulo: "Moby Dick",
        autor: "Herman Melville",
        genero: "Aventura",
        tipo: "Novela",
        fechaSalida: "1851-10-18",
        paginas: 216,
        descripcion: "Una novela de aventuras que narra la obsesión del capitán Ahab por cazar a la gran ballena blanca."
    },
    {
        id: 7,
        titulo: "Orgullo y prejuicio",
        autor: "Jane Austen",
        genero: "Romance",
        tipo: "Novela",
        fechaSalida: "1813-01-28",
        paginas: 76,
        descripcion: "Una novela romántica sobre Elizabeth Bennet y su relación con el señor Darcy."
    },
    {
        id: 8,
        titulo: "Romeo y Julieta",
        autor: "William Shakespeare",
        genero: "Tragedia",
        tipo: "Obra de teatro",
        fechaSalida: "1597-01-01",
        paginas: 326,
        descripcion: "Una tragedia romántica que narra la historia de amor entre Romeo y Julieta, dos jóvenes de familias rivales."
    }
]; como quedaria en json Show full message

Thought Process
Perfecto, ahora tengo tus datos reales. Voy a convertirlos a JSON y guardarlo en download/datos/libros.json (reemplazando el ejemplo genérico de antes), y luego lo valido con Python para asegurarme de que es JSON correcto.

Ahora valido con Python que es JSON correcto y que coincide con tus datos originales (8 libros, campos correctos, sin comas finales).

Listo. Tu js/datos.js convertido a JSON válido: datos/libros.json

Qué cambió respecto a tu js/datos.js
En js/datos.js (JavaScript)
En datos/libros.json (JSON)
export const datosLibros = [ ... ];	Solo [ ... ] (sin export, sin const, sin ; final)
Claves sin comillas (id:, titulo:…)	Claves entre comillas dobles ("id", "titulo"…)
Strings con "..."	Igual, comillas dobles (sin cambio)
paginas: 186 (número)	"paginas": 186 (sigue siendo número, sin comillas — solo la clave las lleva)

Los 8 libros y sus 8 campos (id, titulo, autor, genero, tipo, fechaSalida, paginas, descripcion) se conservan exactos, incluidos los acentos (Ficción, Realismo mágico, Distopía, García Márquez).

Verificación (hecha con código)
✅ JSON válido (lo carga json.load sin error)
✅ 8 libros, del 1 - El principito al 8 - Romeo y Julieta
✅ No contiene export, const ni ; (lo que pide el enunciado en B1)
✅ Sin comas finales tras el último elemento o el último campo
Recuerda en tu interfaz.js
Como tu variable se llama datosLibros y tu colección es libros, el fetch queda así:

js
let biblioteca = null;

fetch("datos/libros.json")
  .then(respuesta => respuesta.json())
  .then(lista => {              // 'lista' es lo que antes era 'datosLibros'
    biblioteca = Biblioteca.desdeLista(lista);
    actualizar();
  });
Y la guardia if (biblioteca === null) { return; } al principio de actualizar() y del submit. Cuando funcione, borra js/datos.js.

Si me pegas también tu js/interfaz.js (y el de la clase Biblioteca si lo tienes aparte), te lo devuelvo ya adaptado con tus nombres reales en vez de referencia genérica.

Generated files
1
File
libros
· json
como seria el arreglo 

Thought Process
Voy a descomprimir el nuevo zip a ver si ahora trae el código real del proyecto.
Voy a descomprimir el nuevo zip en un directorio limpio (los archivos extraídos son datos no fiables) y a ver qué código real trae.

El nuevo zip sigue vacío: solo trae las carpetas css/ y js/ (sin archivos dentro) y un .git sin commits. Así que sigo sin poder ver tu interfaz.js ni clases.js reales. Lo que sí tengo es tu datos.js, y su arreglo en JSON (8 libros) es este, en formato compacto — un libro por línea, como en el ejemplo del enunciado:

json
[
  {"id": 1, "titulo": "El principito", "autor": "Antoine de Saint-Exupéry", "genero": "Ficción", "tipo": "Novela", "fechaSalida": "1943-04-06", "paginas": 186, "descripcion": "Un cuento filosófico que narra la historia de un joven príncipe que viaja a través del espacio y aprende lecciones sobre la vida y la naturaleza humana."},
  {"id": 2, "titulo": "Cien años de soledad", "autor": "Gabriel García Márquez", "genero": "Realismo mágico", "tipo": "Novela", "fechaSalida": "1967-05-30", "paginas": 296, "descripcion": "Una obra maestra del realismo mágico que cuenta la historia de la familia Buendía a lo largo de varias generaciones en el pueblo ficticio de Macondo."},
  {"id": 3, "titulo": "Don Quijote de la Mancha", "autor": "Miguel de Cervantes", "genero": "Novela", "tipo": "Novela", "fechaSalida": "1605-01-16", "paginas": 346, "descripcion": "Considerada la primera novela moderna, narra las aventuras de Don Quijote y su escudero Sancho Panza."},
  {"id": 4, "titulo": "El gran Gatsby", "autor": "F. Scott Fitzgerald", "genero": "Novela", "tipo": "Novela", "fechaSalida": "1925-04-10", "paginas": 266, "descripcion": "Una novela que explora la decadencia y el exceso de la sociedad estadounidense durante los años 20, a través de la historia de Jay Gatsby."},
  {"id": 5, "titulo": "1984", "autor": "George Orwell", "genero": "Distopía", "tipo": "Novela", "fechaSalida": "1949-06-08", "paginas": 321, "descripcion": "Una novela distópica que explora un futuro totalitario donde el gobierno controla todos los aspectos de la vida."},
  {"id": 6, "titulo": "Moby Dick", "autor": "Herman Melville", "genero": "Aventura", "tipo": "Novela", "fechaSalida": "1851-10-18", "paginas": 216, "descripcion": "Una novela de aventuras que narra la obsesión del capitán Ahab por cazar a la gran ballena blanca."},
  {"id": 7, "titulo": "Orgullo y prejuicio", "autor": "Jane Austen", "genero": "Romance", "tipo": "Novela", "fechaSalida": "1813-01-28", "paginas": 76, "descripcion": "Una novela romántica sobre Elizabeth Bennet y su relación con el señor Darcy."},
  {"id": 8, "titulo": "Romeo y Julieta", "autor": "William Shakespeare", "genero": "Tragedia", "tipo": "Obra de teatro", "fechaSalida": "1597-01-01", "paginas": 326, "descripcion": "Una tragedia romántica que narra la historia de amor entre Romeo y Julieta, dos jóvenes de familias rivales."}
]
Es exactamente el mismo contenido del archivo datos/libros.json, solo que ahí lo tengo en formato legible (cada campo en su línea) y aquí va compacto. Usa el que prefieras; ambos son JSON válido.

Resumen de las reglas que cumple este arreglo (lo que pide el enunciado B1)
Empieza por [ y acaba por ], sin export, sin const, sin ;.
Todas las claves y todos los textos van entre comillas dobles.
Los números (id, paginas) van sin comillas.
Sin comas después del último libro ni del último campo de cada libro.
Si con "el arreglo" te referías a la modificación de interfaz.js
Como el zip venía vacío, no tengo tu interfaz.js real, así que no puedo darte el arreglo exacto con tus nombres. Tienes el patrón de referencia en interfaz_referencia_fetch.js. Si me pegas aquí tu js/interfaz.js (y js/clases.js si va aparte), te devuelvo ese archivo ya arreglado con tus funciones y nombres reales, no genérico.

¿Te refieres al arreglo de datos (JSON) o al arreglo/corrección del interfaz.js? Si es lo segundo, pégame el interfaz.js y te lo entrego listo.

como arreglaria esto segun el ejercicio parte b anterior que falla 

Thought Process
Voy a inspeccionar el zip a fondo (listar su contenido sin extraer) por si hay archivos que no se hayan descomprimido, y revisar otra vez si hay commits en el .git.


Thought Process
Voy a inspeccionar el zip a fondo: listar todo su contenido sin extraer (con tamaños) y revisar el .git por objetos sueltos que pudieran contener el código real del proyecto.

Inspeccionado a fondo: el zip está vacío de código. La prueba es definitiva:

Los 31 ficheros que lista son todos del .git (hooks, config…) más tres carpetas con 0 bytes: Biblioteca-AM-GP-Reto3/, css/ y js/. No hay ningún index.html, interfaz.js, clases.js ni datos.js dentro.
La carpeta .git/objects está vacía (ni objetos sueltos ni packs) y git fsck dice "unborn branch" y "No default references". Es decir, es un git init recién hecho sin un solo commit. No hay nada que recuperar.
Así que el zip no contiene tu proyecto: es solo la estructura de carpetas vacía. No puedo ver tu interfaz.js real, y por eso no puedo darte el arreglo exacto con tus funciones. La forma fiable de pasármelo es pegar el contenido de js/interfaz.js (y js/clases.js si va aparte) aquí en el chat como texto, igual que hiciste con datos.js — eso funcionó perfecto.

Mientras tanto, esto es lo que suele fallar en la Parte B y cómo se arregla, adaptado a tu Biblioteca:

Fallo 1 — actualizar() peta antes de que lleguen los datos (el que nombra el enunciado en B3)
Tu fetch es asíncrono: durante un instante biblioteca sigue siendo null. Si escribes en el buscador en ese momento, actualizar() llama a biblioteca.algo() y lanza Cannot read properties of null.

Arreglo — guarda al principio de actualizar() y del submit:

js
function actualizar() {
  if (biblioteca === null) { return; }   // los datos aún no han llegado
  // ...tu código de pintar...
}
Fallo 2 — el fetch no llega (error CORS o Failed to fetch)
Si abres el HTML con doble clic, la URL es file://... y fetch está prohibido en file://.

Arreglo — abre el proyecto con Live Server (botón derecho en index.html → Open with Live Server). La URL debe ser http://127.0.0.1:5500/..., no file://.

Fallo 3 — ruta del JSON mal
fetch("datos/libros.json") se resuelve respecto al index.html, no respecto al .js. Como tu HTML está en la raíz y datos/ también, esa ruta funciona. Si tu HTML estuviera en una subcarpeta, habría que ajustarla (p. ej. "../datos/libros.json").

Fallo 4 — te quedó el import viejo y ahora tienes los datos dos veces
Borra de arriba del todo:

js
import { datosLibros } from "./datos.js";            // ← borra
const biblioteca = Biblioteca.desdeLista(datosLibros); // ← borra (se mueve al then)
Y NO borres import { Biblioteca } from "./clases.js"; — esa sí hace falta. Solo borras el import de datos.js y, cuando funcione, el propio archivo js/datos.js.

Fallo 5 — creaste biblioteca fuera del then
Lo fácil de equivocar: poner actualizar() o la creación fuera del .then(). Van dentro:

js
let biblioteca = null;
fetch("datos/libros.json")
  .then(r => r.json())
  .then(lista => {            // ← todo dentro
    biblioteca = Biblioteca.desdeLista(lista);
    actualizar();
  });
El patrón completo (con comentarios antes/después) lo tienes en interfaz_referencia_fetch.js.

Pégame tu js/interfaz.js y te lo devuelvo ya corregido con tus nombres reales, en vez de referencia.

// js/interfaz.js
// Funciones que interactúan con la página HTML.

// import { datosLibros } from "./datos.js";
import { Libro } from "./libro.js";
import {
    DIAS_RECIENTE,
    patronCodigo,
    buscarPorTexto,
    ordenar,
    AñadirLibro,
    EliminarLibro,
    listarTodos,
    filtrar,
    contarPorCategoria,
    estadisticas,
    fechaLegible,
    diasDesde,
    siguienteId
} from "./logica.js";
import { Biblioteca } from "./biblioteca.js";

let biblioteca2 = null;

fetch("datos/libros.json")
  .then(respuesta => respuesta.json())
  .then(lista => {              // 'lista' es lo que antes era 'datosLibros'
    biblioteca2 = Biblioteca.desdeLista(lista);
    actualizar();
  });

const libros = datosLibros.map(datos => new Libro(datos));
const biblioteca = new Biblioteca(libros);

console.log("El principito:", libros[0].esLargo(300));
console.log("Cien años de soledad:", libros[1].esLargo(300));




const NOMBRE_APP = "Biblioteca-AM-GP";

console.log(`${NOMBRE_APP}: ${libros.length} libros`);

console.table(libros);


// ==================================================
// 1. CREAR TARJETAS HTML
// ==================================================

function crearTarjeta(libro) {
    const tarjeta = document.createElement("article");

    tarjeta.classList.add("tarjeta");

    const nombre = document.createElement("h3");

    nombre.textContent = libro.titulo;

    const datos = document.createElement("p");

    datos.textContent =
        `Autor: ${libro.autor} | Género: ${libro.genero} | ` +
        `Tipo: ${libro.tipo} | Fecha de salida: ${libro.fechaSalida}`;

    const descripcion = document.createElement("p");

    descripcion.textContent = libro.descripcionTarjeta();

    const fecha = document.createElement("p");

    fecha.classList.add("fecha");

    fecha.textContent = libro.fechaTexto;

    if (libro.esLargo(300)) {
        const etiqueta = document.createElement("span");

        etiqueta.textContent = "Largo";

        etiqueta.classList.add("etiqueta-largo");

        tarjeta.append(etiqueta);
    }

    if (diasDesde(libro.fechaSalida) <= DIAS_RECIENTE) {
        tarjeta.classList.add("reciente");
    }

    tarjeta.append(nombre, datos, descripcion, fecha);

    return tarjeta;
}


// ==================================================
// 2. PINTAR LIBROS EN LA PÁGINA
// ==================================================

function pintar(lista) {
    const listado = document.querySelector("#listado");

    const estadisticasHTML = document.querySelector("#estadisticas");

    listado.replaceChildren();

    if (lista.length === 0) {
        const mensaje = document.createElement("p");

        mensaje.classList.add("sin-resultados");

        mensaje.textContent = "No se encontraron libros.";

        listado.append(mensaje);

    } else {
        for (const libro of lista) {
            listado.append(crearTarjeta(libro));
        }
    }

    const datosEstadisticas = estadisticas(lista);

    estadisticasHTML.innerHTML = `
    <p>Libros encontrados: ${datosEstadisticas.totalLibros}</p>
    <p>Novelas: ${datosEstadisticas.novelas}</p>
    <p>Géneros diferentes: ${datosEstadisticas.cantidadGeneros}</p>
`;
}


// ==================================================
// 3. BÚSQUEDA, ORDENACIÓN Y ACTUALIZACIÓN
// ==================================================

const buscador = document.querySelector("#buscador");

let orden = {
    campo: "id",
    tipo: "numero",
    asc: true
};


// ==================================================
// 4. COOKIES: GUARDAR Y LEER
// ==================================================

function guardarCookie(nombre, valor, dias) {
    const segundos = dias * 24 * 60 * 60;

    const texto = encodeURIComponent(valor);

    document.cookie =
        `${nombre}=${texto}; max-age=${segundos}; path=/`;
}


function leerCookie(nombre) {
    const partes = document.cookie.split("; ");

    for (const parte of partes) {
        const [clave, valor] = parte.split("=");

        if (clave === nombre) {
            return decodeURIComponent(valor);
        }
    }

    return null;
}


// ==================================================
// 5. ACTUALIZAR LA PÁGINA
// ==================================================

function actualizar() {
  if (biblioteca === null) { return; }   // los datos aún no han llegado
  // ...tu código de pintar...
}
    
    const texto = buscador.value;

    // Filtrar
    let lista = buscarPorTexto(libros, texto);

    // Ordenar
    if (orden.campo) {
        lista = ordenar(
            lista,
            orden.campo,
            orden.tipo,
            orden.asc
        );
    }

    // Pintar los libros
    pintar(lista);

    // Pintar el resumen
    pintarResumen(lista.length);
}


// ==================================================
// 6. CAMBIAR ORDEN
// ==================================================

function cambiarOrden(campo, tipo) {
    if (orden.campo === campo) {
        orden.asc = !orden.asc;

    } else {
        orden = {
            campo,
            tipo,
            asc: true
        };
    }

    guardarCookie("orden", JSON.stringify(orden), 30);

    actualizar();
}


// ==================================================
// 7. PINTAR RESUMEN
// ==================================================

function pintarResumen(mostrados) {
    const resumen = document.querySelector("#resumen");

    if (mostrados > 0) {
        resumen.textContent =
            `Mostrando ${mostrados} de ${libros.length} libros`;

    } else {
        const texto = document.querySelector("#buscador").value;

        resumen.textContent =
            `No hay libros que contengan «${texto}»`;
    }
}


// ==================================================
// 8. VALIDAR CAMPOS
// ==================================================

function validarCampo(campo, patron, salida) {
    campo.addEventListener("input", () => {

        if (campo.value.trim() === "") {
            salida.textContent = "";
            return;
        }

        if (patron.test(campo.value)) {
            salida.textContent = "✓ válido";
            salida.style.color = "green";

        } else {
            salida.textContent = "✗ no válido";
            salida.style.color = "red";
        }
    });
}


const codigoNuevo = document.querySelector("#codigoNuevo");

const okCodigo = document.querySelector("#okCodigo");

validarCampo(codigoNuevo, patronCodigo, okCodigo);


// ==================================================
// 9. FORMULARIO PARA AÑADIR LIBROS
// ==================================================

function anadirDesdeFormulario(evento) {
    evento.preventDefault();

    const aviso = document.querySelector("#avisoAnadir");

    const codigo = codigoNuevo.value.trim();

    // Validar código
    if (!patronCodigo.test(codigo)) {
        aviso.textContent =
            "El código no cumple el formato ABC-1234 " +
            "(tres letras mayúsculas, guion y cuatro dígitos).";

        aviso.style.color = "red";

        return;
    }

    const titulo =
        document.querySelector("#tituloNuevo").value.trim();

    const autor =
        document.querySelector("#autorNuevo").value.trim();

    const genero =
        document.querySelector("#generoNuevo").value.trim();

    const tipo =
        document.querySelector("#tipoNuevo").value.trim();

    const fechaSalida =
        document.querySelector("#fechaNuevo").value;

    const descripcion =
        document.querySelector("#descripcionNuevo").value.trim();


    // Comprobar campos obligatorios
    if (
        titulo === "" ||
        autor === "" ||
        genero === "" ||
        tipo === "" ||
        fechaSalida === ""
    ) {
        aviso.textContent =
            "Faltan datos obligatorios para añadir el libro.";

        aviso.style.color = "red";

        return;
    }


    // Crear nuevo libro
    const nuevoLibro = new Libro({
        id: siguienteId(libros),
        codigo,
        titulo,
        autor,
        genero,
        tipo,
        fechaSalida,
        descripcion
    });


    // Añadir libro
    if (AñadirLibro(libros, nuevoLibro)) {

        aviso.textContent =
            `Libro añadido: ${nuevoLibro.titulo}`;

        aviso.style.color = "green";

        evento.target.reset();

        okCodigo.textContent = "";

        actualizar();

    } else {

        aviso.textContent =
            "No se pudo añadir el libro (ID duplicado).";

        aviso.style.color = "red";
    }
}


// ==================================================
// 10. EVENTOS DE LA PÁGINA
// ==================================================

buscador.addEventListener("input", actualizar);


document
    .querySelector("#ordenNombre")
    .addEventListener("click", () => {

        cambiarOrden("titulo", "texto");

    });


document
    .querySelector("#ordenNumero")
    .addEventListener("click", () => {

        cambiarOrden("id", "numero");

    });


document
    .querySelector("#ordenFecha")
    .addEventListener("click", () => {

        orden = {
            campo: "fechaSalida",
            tipo: "fecha",
            asc: false
        };

        guardarCookie("orden", JSON.stringify(orden), 30);

        actualizar();

    });


document
    .querySelector("#formAnadir")
    .addEventListener("submit", anadirDesdeFormulario);


// ==================================================
// 11. RECUPERAR EL ÚLTIMO ORDEN GUARDADO
// ==================================================

const ordenGuardado = leerCookie("orden");

if (ordenGuardado) {
    try {
        orden = JSON.parse(ordenGuardado);

    } catch (error) {
        console.warn(
            "Cookie 'orden' con formato no válido:",
            error.message
        );
    }
}


// Mostrar libros al cargar la página

actualizar();


// ==================================================
// 12. PRUEBAS DE LAS FUNCIONES EN CONSOLA
// ==================================================

listarTodos(libros);


console.log("\n=== Primera llamada a filtrar con límite 2 ===");

const resultado1 = filtrar(libros, 2);

console.log(`Devuelve: ${resultado1}\n`);


console.log("=== Segunda llamada a filtrar con límite 5 ===");

const resultado2 = filtrar(libros, 5);

console.log(`Devuelve: ${resultado2}\n`);


// Buscar títulos que contengan "de"

console.table(
    libros
        .map(libro => libro.titulo)
        .filter(titulo =>
            titulo.toLowerCase().includes("de")
        )
);


contarPorCategoria(libros, "genero");

contarPorCategoria(libros, "tipo");

contarPorCategoria(libros, "territorio");


// ==================================================
// 13. PRUEBA DE AÑADIR Y ELIMINAR
// ==================================================

const libroTemporal = new Libro({
    id: 9,
    titulo: "Libro de prueba",
    autor: "Autor de prueba",
    genero: "Prueba",
    tipo: "Novela",
    fechaSalida: "2026-01-01",
    descripcion: "Libro temporal para probar su alta y eliminación."
});
if (AñadirLibro(libros, libroTemporal)) {

    console.log("Libro añadido:", libroTemporal.titulo);

    console.log(
        "Libro eliminado:",
        EliminarLibro(libros, libroTemporal.id)
    );
}


// ==================================================
// 14. ESTADÍSTICAS
// ==================================================

console.log(estadisticas(libros));

console.log(estadisticas([])); Show full message

Thought Process
Ya tengo tu interfaz.js real y veo exactamente por qué falla. Hay 3 errores que provoca el paso a fetch (Parte B), además de la sintaxis rota. Te los señalo y te dejo el archivo corregido.

Qué falla en tu interfaz.js (según la Parte B)
1. Lines 42-43 — el error principal (ReferenceError):

js
const libros = datosLibros.map(datos => new Libro(datos));   // ← datosLibros YA NO EXISTE
const biblioteca = new Biblioteca(libros);
Comentaste el import { datosLibros } (bien), pero dejaste estas dos líneas que lo usan. Como datosLibros ya no está importado, esto lanza ReferenceError: datosLibros is not defined y rompe todo el módulo. Según el enunciado (B2), esta creación se mueve dentro del .then().

2. Variables duplicadas (biblioteca2 vs biblioteca):
En el fetch pusiste biblioteca2 = Biblioteca.desdeLista(lista) y arriba tienes const biblioteca = new Biblioteca(libros). Tienes dos variables para lo mismo. Hay que quedarse con una (libros y biblioteca, ambas let y null hasta que llegue el fetch).

3. La función actualizar() está rota por dentro (SyntaxError):

js
function actualizar() {
  if (biblioteca === null) { return; }
  // ...tu código de pintar...
}                                  // ← cierras la función aquí
    const texto = buscador.value;  // ← esto se queda FUERA, huérfano
    ...
    pintarResumen(lista.length);
}                                  // ← llave de cierre sin apertura → SyntaxError
Al meter la guardia cerraste la función a medias y dejaste el resto del cuerpo flotando. Además, tu actualizar() usa libros (no biblioteca), así que la guardia debe comprobar libros.

4. Todo el código de pruebas (secciones 12-14) y los console.log de arriba usan libros al cargar el módulo, pero ahora libros es null hasta que llega el fetch → petarían. Hay que moverlos a después del .then().
5. El actualizar(); del final ("Mostrar libros al cargar") ahora va dentro del .then().

Te dejo el archivo ya corregido conservando tus secciones y tu estilo: js/interfaz.js


Thought Process
Tengo tu interfaz.js real y ya veo exactamente los fallos. Voy a dejar el archivo corregido en download/js/interfaz.js. Primero compruebo si existe de antes para no pisar nada sin leerlo.

No existe. Escribo el interfaz.js corregido completo, conservando tus secciones y tu estilo, solo arreglando lo que rompe el paso a fetch.

Verifico que el JavaScript corregido sea sintácticamente válido (sin ejecutarlo, solo parseo, así los document/fetch del navegador no dan error).

Verificado: sintaxis válida (Node parsea el módulo sin errores), ya no queda datosLibros en código (solo en un comentario aclaratorio) y se eliminó la variable duplicada biblioteca2. Archivo corregido: js/interfaz.js

Qué estaba roto y cómo lo arreglé (según la Parte B)
1. ReferenceError: datosLibros is not defined (el fallo principal).
Comentaste el import { datosLibros } pero dejaste estas dos líneas arriba, que lo usaban:

js
const libros = datosLibros.map(datos => new Libro(datos));   // ← petaba
const biblioteca = new Biblioteca(libros);
Ahora libros y biblioteca son let = null y esa creación se mueve dentro del .then(), como pide el enunciado (B2):

js
let libros = null;
let biblioteca = null;

fetch("datos/libros.json")
  .then(respuesta => respuesta.json())
  .then(lista => {
      libros = lista.map(datos => new Libro(datos));
      biblioteca = new Biblioteca(libros);
      ...
      actualizar();
  });
2. Variables duplicadas (biblioteca2 vs biblioteca). Me quedé con una sola (biblioteca).

3. actualizar() rota por dentro (SyntaxError). Al meter la guardia cerraste la función a medias y dejaste el cuerpo huérfano con una llave de cierre sin apertura. Ahora la función está completa y la guardia comprueba libros (la variable que de verdad usa tu actualizar), no biblioteca:

js
function actualizar() {
    if (libros === null) { return; }   // datos aún no han llegado
    const texto = buscador.value;
    ...
}
4. Guardia también en el envío del formulario (lo pide B3): añadí if (libros === null) { return; } al principio de anadirDesdeFormulario.

5. Las pruebas de consola (secciones 12-14) y los console.log de arriba usaban libros al cargar el módulo, cuando ya era null → habrían petado. Las moví a una función pruebasConsola() que se llama dentro del .then(), cuando los datos ya existen. También quité el actualizar(); del final de la sección 11 (ahora se llama dentro del .then()).

Dos decisiones que tomé (porque no veo tu biblioteca.js)
Usé new Biblioteca(libros) dentro del .then() (tu llamada original, que sé que funciona) en vez de Biblioteca.desdeLista(lista). Si tu Biblioteca tiene desdeLista y mapea a Libro por dentro, puedes sustituir esa línea por biblioteca = Biblioteca.desdeLista(lista); y quitar el lista.map(...). Como biblioteca no se usa en ningún otro sitio de tu código, ambas opciones funcionan igual.
La guardia comprueba libros y no biblioteca, porque toda tu lógica (buscarPorTexto, ordenar, estadisticas, AñadirLibro…) recibe libros como argumento. Es lo que tiene que estar cargado de verdad.
Antes de entregar (compruébalo en tu navegador)
Abre el proyecto con Live Server (no con doble clic: fetch falla en file://).
Consola (F12) sin errores en rojo; la pestaña Red muestra datos/libros.json con estado 200.
Buscar, ordenar por nombre/número/fecha y añadir un libro siguen funcionando.
Si escribes en el buscador durante el instante en que cargan los datos, no peta: la guardia hace return.
Cuando todo funcione, borra js/datos.js (ya no se importa ni se usa).
Archivos que tienes listos en download/
js/interfaz.js — tu interfaz corregida (cópiala sobre la tuya).
datos/libros.json — tus 8 libros en JSON (cópialo a la carpeta datos/ de tu proyecto).
interfaz_referencia_fetch.js — el patrón fetch + guardia, por si quieres verlo aislado.
Si me pegas también js/libro.js, js/logica.js y js/biblioteca.js te confirmo que encajan con este interfaz.js (sobre todo que new Biblioteca(libros) o Biblioteca.desdeLista(lista) existen con esa firma).

Generated files
1
File
interfaz
· js
pasame el proyecto entero arreglado 

Thought Process
Voy a descomprimir el nuevo zip a ver si ahora trae el código fuente real (libro.js, logica.js, biblioteca.js, index.html, css…). Los dos anteriores venían vacíos.
Voy a descomprimir el nuevo zip en un directorio limpio y revisar a fondo si ahora trae el código fuente real del proyecto.


Thought Process
Tengo tu interfaz.js y tu datos.js, pero los dos zips que mandaste vienen vacíos (solo carpetas, sin libro.js, logica.js, biblioteca.js, index.html ni css). Como no puedo verlos, voy a reconstruir el proyecto entero inferiendo la API exacta que tu interfaz.js exige (los nombres de funciones, los campos de Libro, los IDs del HTML) y dejo tu interfaz.js corregido y tu datos/libros.json ya hechos. Si tú tienes tus propias versiones de esos archivos, las tuyas mandan — las mías son un fallback coherente para que el proyecto funcione de punta a punta.

Creo los archivos que faltan.

Ahora verifico todo el proyecto de punta a punta: sintaxis de los 4 JS, el JSON, que el HTML tenga todos los IDs que interfaz.js busca, y —lo más importante— ejecuto la capa de datos+lógica en Node reproduciendo exactamente lo que hace tu .then() del fetch. Primero guardo el script de test.

Ahora ejecuto toda la verificación: sintaxis de los 4 JS, validación del JSON, comprobación de que el HTML tiene todos los IDs que interfaz.js busca, y el test de lógica en Node.

Todo pasa salvo 1 fallo, que es de mi test, no del código. El ordenar por fecha descendente devolvió primero Cien años de soledad (1967) — que es la fecha más reciente, exactamente lo correcto para asc: false. Mi aserción esperaba Romeo y Julieta (1597, la más antigua), al revés. Corrijo el test y lo repito.

Los 30 checks pasan. Añado un README breve con la estructura y cómo arrancarlo, y listo el árbol final.

Proyecto entero montado y verificado. Esto es lo que hay en download/:

Archivos entregados
index.html — página con todos los IDs que usa tu interfaz.js
css/estilos.css — estilos (tarjetas, buscador, formulario, responsive)
js/interfaz.js — tu archivo corregido (fetch + guardia anti-null)
js/libro.js — clase Libro
js/logica.js — funciones puras (buscar, ordenar, añadir, eliminar, estadísticas…)
js/biblioteca.js — clase gestora Biblioteca (+ desdeLista)
datos/libros.json — tus 8 libros en JSON (antes js/datos.js)
README.md — estructura y cómo arrancarlo
Verificación (hecha con código, no a ojo)
Sintaxis: los 4 JS pasan node --check sin errores.
JSON: válido, 8 libros, sin export/const/; ni comas finales.
HTML ↔ interfaz.js: los 17 IDs que tu interfaz.js busca con querySelector existen todos en index.html.
Lógica en Node: 30 checks ✓ reproduciendo lo que hace tu .then() — carga los 8 libros, esLargo, fechaTexto ("6 de abril de 1943"), buscarPorTexto, ordenar (nombre/número/fecha), estadisticas (8 libros, 7 novelas, 7 géneros), siguienteId=9, AñadirLibro/EliminarLibro, patronCodigo, Biblioteca.desdeLista. Todo correcto.
Lo importante que debes saber
Los dos zips que mandaste venían vacíos (solo carpetas css/ y js/ sin archivos, y un .git sin commits). Por eso:

Tuyo (de tus mensajes en el chat): datos/libros.json y js/interfaz.js corregido.
Reconstruidos por mí (inferidos de los import/querySelector de tu interfaz.js): libro.js, logica.js, biblioteca.js, index.html y estilos.css. Encajan con los contratos que tu interfaz.js exige —por eso el test pasa—, pero si tienes tus propias versiones de esos archivos, cambia las mías por las tuyas: la parte que de verdad cuenta para el Reto 3 es el par interfaz.js + libros.json.
Para arrancarlo
Abre la carpeta en VS Code → botón derecho sobre index.html → Open with Live Server (con doble clic no va: fetch se bloquea en file://). F12 → Red: datos/libros.json con estado 200 y la consola sin errores en rojo.

Si me pegas tus libro.js, logica.js, biblioteca.js e index.html reales, te los devuelvo integrados con el interfaz.js corregido, en vez de los reconstruidos.

Generated files
5
File
logica
· js
File
libro
· js
File
biblioteca
· js
HTML
index
· html
File
estilos
· css
para tener este ejercicio 

Thought Process
Voy a leer el enunciado de la nueva imagen con el CLI de visión.

Esta imagen es el mismo ejercicio que ya aplicamos (Parte B · Reto 2), pero ahora se lee un detalle que en la primera imagen salía distinto: el enunciado crea la clase gestora directamente desde la lista cruda del JSON, así:

js
recetario = new Recetario(lista);   // ← la lista sin convertir
En tu interfaz.js yo había puesto libros = lista.map(...) y luego new Biblioteca(libros) (un mapeo manual previo). Para que tu proyecto siga el enunciado literalmente, voy a alinearlo: que sea Biblioteca quien reciba la lista cruda y cree los Libro por dentro, y que la guardia compruebe biblioteca (como pide el enunciado con recetario). Primero releo los dos archivos que voy a tocar.

Ahora alineo biblioteca.js para que su constructor acepte la lista cruda del JSON (creando los Libro por dentro), igual que new Recetario(lista) del enunciado.

Ahora actualizo el .then() de interfaz.js para crear la clase gestora directamente desde la lista cruda (new Biblioteca(lista)), como pide el enunciado.

Ahora cambio las dos guardias para que comprueben biblioteca (como el enunciado, que comprueba recetario).

Añado al test la comprobación directa de new Biblioteca(lista) (lista cruda del JSON), que es justo el patrón del enunciado, y vuelvo a correr toda la verificación.

Ahora vuelvo a verificar todo: sintaxis de los JS editados, que interfaz.js use new Biblioteca(lista) y la guardia sobre biblioteca, y el test de lógica ampliado.

Todo pasa (32 checks ✓). Una bandera a aclarar: el grep de datos.js dio SÍ, pero casi seguro es por el comentario que explica que ya no se importa. Lo confirmo buscando solo el import real.

Confirmado: lo único que quedaba de datos.js era la palabra dentro de un comentario aclaratorio; no hay ningún import real. El proyecto ya sigue este enunciado literalmente y está verificado (32 checks ✓, sintaxis OK).

Qué cambié para que cuadre con esta versión del enunciado
El enunciado crea la clase gestora directamente desde la lista cruda (new Recetario(lista)). Tu interfaz.js hacía un mapeo manual previo. Lo alineé en dos archivos:

js/biblioteca.js — el constructor ahora recibe la lista cruda del JSON y crea los Libro por dentro (si ya son Libro, los deja). Así new Biblioteca(lista) funciona tal cual el enunciado.
js/interfaz.js — el .then() ahora es:
js
biblioteca = new Biblioteca(lista);   // como new Recetario(lista)
libros = biblioteca.libros;           // atajo para las funciones de logica.js
y las dos guardias comprueban biblioteca (no libros), igual que el enunciado comprueba recetario.
Verificación (con código)
Sintaxis: los 4 JS pasan node --check.
Patrón: new Biblioteca(lista) presente; 2 guardias sobre biblioteca; sin lista.map manual; sin import real de datos.js.
Lógica en Node (32 checks ✓): carga 8 libros, new Biblioteca(lista cruda) crea instancias de Libro, buscar/ordenar/estadísticas/añadir/eliminar/código/patrones todo correcto.
Checklist antes del sorteo (la del enunciado, aplicada a tu proyecto)
Lo que el código ya garantiza ✔ y lo que tú debes comprobar en el navegador (yo no puedo abrir un navegador aquí):

☐ La página se ve igual, abierta con Live Server y sin errores en rojo.
→ Abre index.html con Open with Live Server (no doble clic: fetch se bloquea en file://). F12 → Consola: solo tus console.log, nada en rojo.
☐ En Red (F12) aparece datos/libros.json con estado 200.
→ Pestaña Network, filtra por Fetch/XHR, recarga: verás libros.json con 200 OK.
☐ Buscar, ordenar, recargar (la cookie), el panel y añadir siguen funcionando.
→ Escribe en el buscador (filtra), pulsa los tres botones de orden, añade un libro con código ABC-1234 (lo verás en el listado), recarga la página (el orden guardado en la cookie se mantiene).
☐ Sabes seguir el recorrido: fetch → 1er then (json) → 2º then (instancias y pintar).
→ En tu interfaz.js: fetch("datos/libros.json") → .then(r => r.json()) (texto → array) → .then(lista => { biblioteca = new Biblioteca(lista); … actualizar(); }) (instancias + pintar).
Archivos del proyecto (todo en download/)
index.html · css/estilos.css
js/interfaz.js · js/biblioteca.js · js/libro.js · js/logica.js
datos/libros.json · README.md
Recordatorio: libro.js, logica.js, biblioteca.js, index.html y css/estilos.css los reconstruí porque tus dos zips venían vacíos; si tienes las versiones originales de tu profesor, cámbialas por las tuyas y conserva el par interfaz.js + datos/libros.json (lo que de verdad es el Reto 3).

Generated files
2
File
interfaz
· js
File
biblioteca
· js
con todo lo que tengo solo modificar la interfaz lo que falla para que funcione 

Thought Process
Entendido: tú tienes tu proyecto real (libro.js, logica.js, biblioteca.js, index.html, css) y solo quieres arreglar lo que falla en interfaz.js, con cambios mínimos, sin tocar el resto. Voy a reescribir interfaz.js como una versión quirúrgica de tu original (solo corrijo las 4 cosas que rompen) y, para que el demo de download/ sea coherente con "solo cambia interfaz", dejo biblioteca.js en su forma simple (la que tu original ya usaba con new Biblioteca(libros)).

Primero revierto biblioteca.js a la forma simple (no requiere cambios en tu archivo real).

Ahora reescribo interfaz.js con los cambios mínimos sobre tu original. Solo toco las 4 cosas que fallan; el resto (secciones 1–4, 6–8, 10–11 y el cuerpo de tus funciones) queda igual que lo tuyo.

Ahora quito del test la aserción new Biblioteca(lista) (la forma simple de biblioteca.js no mapea listas crudas en el constructor; desdeLista sí). Releo y edito.

Ahora verifico todo de nuevo: sintaxis, que interfaz.js use solo new Biblioteca(libros) (tu constructor original, sin tocar tu biblioteca.js), y el test de lógica.

Listo. Los 32 checks pasan y la sintaxis está OK. Aquí tienes tu interfaz.js con solo lo que fallaba arreglado — el resto de tu código está intacto.

Archivo a reemplazar en tu proyecto
js/interfaz.js — cópialo sobre tu js/interfaz.js. No toques tu libro.js, logica.js, biblioteca.js ni index.html: este archivo usa exactamente la misma API que tu original (new Biblioteca(libros), las mismas funciones de logica.js, los mismos IDs).
Los 4 arreglos (y nada más)
1. El error principal (ReferenceError: datosLibros is not defined).
Quitaste el import pero dejaste arriba:

js
const libros = datosLibros.map(datos => new Libro(datos));   // ← rompía todo
const biblioteca = new Biblioteca(libros);
Esas dos líneas se mueven dentro del .then() (igual que tu new Biblioteca(libros), solo que reubicado):

js
let libros = null;
let biblioteca = null;

fetch("datos/libros.json")
  .then(respuesta => respuesta.json())
  .then(lista => {
    libros = lista.map(datos => new Libro(datos));
    biblioteca = new Biblioteca(libros);
    ...
    actualizar();
  });
2. actualizar() rota por dentro (SyntaxError). Al meter la guardia cerraste la función a medias y dejaste el cuerpo huérfano. Ahora está completa:

js
function actualizar() {
    if (biblioteca === null) { return; }   // los datos aún no han llegado
    const texto = buscador.value;
    ... // tu cuerpo original, igual que antes
}
3. Guardia también en el formulario (lo pide el enunciado B3): una línea al principio de anadirDesdeFormulario, después del preventDefault():

js
if (biblioteca === null) { return; }
4. Las pruebas de consola (secciones 12–14) y los console.log de arriba usaban libros al cargar el módulo, cuando ya era null → habrían petado. Las envolví en function pruebasConsola() { ... } y se llaman desde el .then(). El contenido es exactamente el tuyo, solo reubicado.

Lo que NO cambié (sigue igual que tu original)
Secciones 1–4, 6–8, 10–11, todo el cuerpo de crearTarjeta, pintar, pintarResumen, validarCampo, anadirDesdeFormulario, los eventos y la cookie. Tu estilo (líneas en blanco, comentarios de cabecera) se respeta. El actualizar(); del final de la sección 11 lo dejé: con fetch se ejecuta en carga, entra en la guardia (biblioteca aún es null) y no hace nada — es inofensivo.

Verificación (con código)
Sintaxis: los 4 JS pasan node --check.
API original: usa new Biblioteca(libros) (tu constructor), no new Biblioteca(lista) → no te obliga a tocar biblioteca.js.
2 guardias anti-null presentes; sin import de datos.js; pruebas dentro de pruebasConsola().
Lógica en Node (32 ✓): carga 8 libros, buscar/ordenar/estadísticas/añadir/eliminar/código todo correcto.
Para arrancarlo
Abre con Live Server (no doble clic: fetch se bloquea en file://). F12 → Red: datos/libros.json con estado 200 y la consola sin errores en rojo.

Ojo: necesitas tener la carpeta datos/ con tu libros.json (lo tienes en datos/libros.json) y borrar tu viejo js/datos.js (ya no se importa).

Generated files
2
File
interfaz
· js
File
biblioteca
· js
como quedaria completo el interfaz para que funcione todo 

Thought Process
Te lo muestro entero. Primero lo releo para asegurarme de que te paso exactamente lo que hay en el archivo (sin discrepancias).

Aquí lo tienes completo, tal cual está en el archivo (releído para que no haya discrepancias). Cópialo entero sobre tu js/interfaz.js:

js
// js/interfaz.js
// Funciones que interactúan con la página HTML.

// import { datosLibros } from "./datos.js";   ← ya no hace falta: los datos llegan con fetch
import { Libro } from "./libro.js";
import {
    DIAS_RECIENTE,
    patronCodigo,
    buscarPorTexto,
    ordenar,
    AñadirLibro,
    EliminarLibro,
    listarTodos,
    filtrar,
    contarPorCategoria,
    estadisticas,
    fechaLegible,
    diasDesde,
    siguienteId
} from "./logica.js";
import { Biblioteca } from "./biblioteca.js";

const NOMBRE_APP = "Biblioteca-AM-GP";

// Los datos ya no se importan: llegan con fetch desde datos/libros.json.
// Hasta que lleguen, libros y biblioteca son null (guardia en actualizar()).
let libros = null;

let biblioteca = null;

fetch("datos/libros.json")
  .then(respuesta => respuesta.json())
  .then(lista => {              // 'lista' es lo que antes era 'datosLibros'
    libros = lista.map(datos => new Libro(datos));

    biblioteca = new Biblioteca(libros);

    console.log("El principito:", libros[0].esLargo(300));

    console.log("Cien años de soledad:", libros[1].esLargo(300));

    console.log(`${NOMBRE_APP}: ${libros.length} libros`);

    console.table(libros);

    pruebasConsola();

    actualizar();               // pinta cuando ya han llegado los datos
  });


// ==================================================
// 1. CREAR TARJETAS HTML
// ==================================================

function crearTarjeta(libro) {
    const tarjeta = document.createElement("article");

    tarjeta.classList.add("tarjeta");

    const nombre = document.createElement("h3");

    nombre.textContent = libro.titulo;

    const datos = document.createElement("p");

    datos.textContent =
        `Autor: ${libro.autor} | Género: ${libro.genero} | ` +
        `Tipo: ${libro.tipo} | Fecha de salida: ${libro.fechaSalida}`;

    const descripcion = document.createElement("p");

    descripcion.textContent = libro.descripcionTarjeta();

    const fecha = document.createElement("p");

    fecha.classList.add("fecha");

    fecha.textContent = libro.fechaTexto;

    if (libro.esLargo(300)) {
        const etiqueta = document.createElement("span");

        etiqueta.textContent = "Largo";

        etiqueta.classList.add("etiqueta-largo");

        tarjeta.append(etiqueta);
    }

    if (diasDesde(libro.fechaSalida) <= DIAS_RECIENTE) {
        tarjeta.classList.add("reciente");
    }

    tarjeta.append(nombre, datos, descripcion, fecha);

    return tarjeta;
}


// ==================================================
// 2. PINTAR LIBROS EN LA PÁGINA
// ==================================================

function pintar(lista) {
    const listado = document.querySelector("#listado");

    const estadisticasHTML = document.querySelector("#estadisticas");

    listado.replaceChildren();

    if (lista.length === 0) {
        const mensaje = document.createElement("p");

        mensaje.classList.add("sin-resultados");

        mensaje.textContent = "No se encontraron libros.";

        listado.append(mensaje);

    } else {
        for (const libro of lista) {
            listado.append(crearTarjeta(libro));
        }
    }

    const datosEstadisticas = estadisticas(lista);

    estadisticasHTML.innerHTML = `
    <p>Libros encontrados: ${datosEstadisticas.totalLibros}</p>
    <p>Novelas: ${datosEstadisticas.novelas}</p>
    <p>Géneros diferentes: ${datosEstadisticas.cantidadGeneros}</p>
`;
}


// ==================================================
// 3. BÚSQUEDA, ORDENACIÓN Y ACTUALIZACIÓN
// ==================================================

const buscador = document.querySelector("#buscador");

let orden = {
    campo: "id",
    tipo: "numero",
    asc: true
};


// ==================================================
// 4. COOKIES: GUARDAR Y LEER
// ==================================================

function guardarCookie(nombre, valor, dias) {
    const segundos = dias * 24 * 60 * 60;

    const texto = encodeURIComponent(valor);

    document.cookie =
        `${nombre}=${texto}; max-age=${segundos}; path=/`;
}


function leerCookie(nombre) {
    const partes = document.cookie.split("; ");

    for (const parte of partes) {
        const [clave, valor] = parte.split("=");

        if (clave === nombre) {
            return decodeURIComponent(valor);
        }
    }

    return null;
}


// ==================================================
// 5. ACTUALIZAR LA PÁGINA
// ==================================================

function actualizar() {
    if (biblioteca === null) { return; }   // los datos aún no han llegado

    const texto = buscador.value;

    // Filtrar
    let lista = buscarPorTexto(libros, texto);

    // Ordenar
    if (orden.campo) {
        lista = ordenar(
            lista,
            orden.campo,
            orden.tipo,
            orden.asc
        );
    }

    // Pintar los libros
    pintar(lista);

    // Pintar el resumen
    pintarResumen(lista.length);
}


// ==================================================
// 6. CAMBIAR ORDEN
// ==================================================

function cambiarOrden(campo, tipo) {
    if (orden.campo === campo) {
        orden.asc = !orden.asc;

    } else {
        orden = {
            campo,
            tipo,
            asc: true
        };
    }

    guardarCookie("orden", JSON.stringify(orden), 30);

    actualizar();
}


// ==================================================
// 7. PINTAR RESUMEN
// ==================================================

function pintarResumen(mostrados) {
    const resumen = document.querySelector("#resumen");

    if (mostrados > 0) {
        resumen.textContent =
            `Mostrando ${mostrados} de ${libros.length} libros`;

    } else {
        const texto = document.querySelector("#buscador").value;

        resumen.textContent =
            `No hay libros que contengan «${texto}»`;
    }
}


// ==================================================
// 8. VALIDAR CAMPOS
// ==================================================

function validarCampo(campo, patron, salida) {
    campo.addEventListener("input", () => {

        if (campo.value.trim() === "") {
            salida.textContent = "";
            return;
        }

        if (patron.test(campo.value)) {
            salida.textContent = "✓ válido";
            salida.style.color = "green";

        } else {
            salida.textContent = "✗ no válido";
            salida.style.color = "red";
        }
    });
}


const codigoNuevo = document.querySelector("#codigoNuevo");

const okCodigo = document.querySelector("#okCodigo");

validarCampo(codigoNuevo, patronCodigo, okCodigo);


// ==================================================
// 9. FORMULARIO PARA AÑADIR LIBROS
// ==================================================

function anadirDesdeFormulario(evento) {
    evento.preventDefault();

    if (biblioteca === null) { return; }   // los datos aún no han llegado

    const aviso = document.querySelector("#avisoAnadir");

    const codigo = codigoNuevo.value.t
Send a Message


Connect IM

GLM-5.2
Max
HTML
index.html


File
interfaz.js
// js/interfaz.js
// Funciones que interactúan con la página HTML.

// import { datosLibros } from "./datos.js";   ← ya no hace falta: los datos llegan con fetch
import { Libro } from "./libro.js";
import {
    DIAS_RECIENTE,
    patronCodigo,
    buscarPorTexto,
    ordenar,
    AñadirLibro,
    EliminarLibro,
    listarTodos,
    filtrar,
    contarPorCategoria,
    estadisticas,
    fechaLegible,
    diasDesde,
    siguienteId
} from "./logica.js";
import { Biblioteca } from "./biblioteca.js";

const NOMBRE_APP = "Biblioteca-AM-GP";

// Los datos ya no se importan: llegan con fetch desde datos/libros.json.
// Hasta que lleguen, libros y biblioteca son null (guardia en actualizar()).
let libros = null;

let biblioteca = null;

fetch("datos/libros.json")
  .then(respuesta => respuesta.json())
  .then(lista => {              // 'lista' es lo que antes era 'datosLibros'
    libros = lista.map(datos => new Libro(datos));

    biblioteca = new Biblioteca(libros);

    console.log("El principito:", libros[0].esLargo(300));

    console.log("Cien años de soledad:", libros[1].esLargo(300));

    console.log(`${NOMBRE_APP}: ${libros.length} libros`);

    console.table(libros);

    pruebasConsola();

    actualizar();               // pinta cuando ya han llegado los datos
  });


// ==================================================
// 1. CREAR TARJETAS HTML
// ==================================================

function crearTarjeta(libro) {
    const tarjeta = document.createElement("article");

    tarjeta.classList.add("tarjeta");

    const nombre = document.createElement("h3");

    nombre.textContent = libro.titulo;

    const datos = document.createElement("p");

    datos.textContent =
        `Autor: ${libro.autor} | Género: ${libro.genero} | ` +
        `Tipo: ${libro.tipo} | Fecha de salida: ${libro.fechaSalida}`;

    const descripcion = document.createElement("p");

    descripcion.textContent = libro.descripcionTarjeta();

    const fecha = document.createElement("p");

    fecha.classList.add("fecha");

    fecha.textContent = libro.fechaTexto;

    if (libro.esLargo(300)) {
        const etiqueta = document.createElement("span");

        etiqueta.textContent = "Largo";

        etiqueta.classList.add("etiqueta-largo");

        tarjeta.append(etiqueta);
    }

    if (diasDesde(libro.fechaSalida) <= DIAS_RECIENTE) {
        tarjeta.classList.add("reciente");
    }

    tarjeta.append(nombre, datos, descripcion, fecha);

    return tarjeta;
}


// ==================================================
// 2. PINTAR LIBROS EN LA PÁGINA
// ==================================================

function pintar(lista) {
    const listado = document.querySelector("#listado");

    const estadisticasHTML = document.querySelector("#estadisticas");

    listado.replaceChildren();

    if (lista.length === 0) {
        const mensaje = document.createElement("p");

        mensaje.classList.add("sin-resultados");

        mensaje.textContent = "No se encontraron libros.";

        listado.append(mensaje);

    } else {
        for (const libro of lista) {
            listado.append(crearTarjeta(libro));
        }
    }

    const datosEstadisticas = estadisticas(lista);

    estadisticasHTML.innerHTML = `
    <p>Libros encontrados: ${datosEstadisticas.totalLibros}</p>
    <p>Novelas: ${datosEstadisticas.novelas}</p>
    <p>Géneros diferentes: ${datosEstadisticas.cantidadGeneros}</p>
`;
}


// ==================================================
// 3. BÚSQUEDA, ORDENACIÓN Y ACTUALIZACIÓN
// ==================================================

const buscador = document.querySelector("#buscador");

let orden = {
    campo: "id",
    tipo: "numero",
    asc: true
};


// ==================================================
// 4. COOKIES: GUARDAR Y LEER
// ==================================================

function guardarCookie(nombre, valor, dias) {
    const segundos = dias * 24 * 60 * 60;

    const texto = encodeURIComponent(valor);

    document.cookie =
        `${nombre}=${texto}; max-age=${segundos}; path=/`;
}


function leerCookie(nombre) {
    const partes = document.cookie.split("; ");

    for (const parte of partes) {
        const [clave, valor] = parte.split("=");

        if (clave === nombre) {
            return decodeURIComponent(valor);
        }
    }

    return null;
}


// ==================================================
// 5. ACTUALIZAR LA PÁGINA
// ==================================================

function actualizar() {
    if (biblioteca === null) { return; }   // los datos aún no han llegado

    const texto = buscador.value;

    // Filtrar
    let lista = buscarPorTexto(libros, texto);

    // Ordenar
    if (orden.campo) {
        lista = ordenar(
            lista,
            orden.campo,
            orden.tipo,
            orden.asc
        );
    }

    // Pintar los libros
    pintar(lista);

    // Pintar el resumen
    pintarResumen(lista.length);
}


// ==================================================
// 6. CAMBIAR ORDEN
// ==================================================

function cambiarOrden(campo, tipo) {
    if (orden.campo === campo) {
        orden.asc = !orden.asc;

    } else {
        orden = {
            campo,
            tipo,
            asc: true
        };
    }

    guardarCookie("orden", JSON.stringify(orden), 30);

    actualizar();
}


// ==================================================
// 7. PINTAR RESUMEN
// ==================================================

function pintarResumen(mostrados) {
    const resumen = document.querySelector("#resumen");

    if (mostrados > 0) {
        resumen.textContent =
            `Mostrando ${mostrados} de ${libros.length} libros`;

    } else {
        const texto = document.querySelector("#buscador").value;

        resumen.textContent =
            `No hay libros que contengan «${texto}»`;
    }
}


// ==================================================
// 8. VALIDAR CAMPOS
// ==================================================

function validarCampo(campo, patron, salida) {
    campo.addEventListener("input", () => {

        if (campo.value.trim() === "") {
            salida.textContent = "";
            return;
        }

        if (patron.test(campo.value)) {
            salida.textContent = "✓ válido";
            salida.style.color = "green";

        } else {
            salida.textContent = "✗ no válido";
            salida.style.color = "red";
        }
    });
}


const codigoNuevo = document.querySelector("#codigoNuevo");

const okCodigo = document.querySelector("#okCodigo");

validarCampo(codigoNuevo, patronCodigo, okCodigo);


// ==================================================
// 9. FORMULARIO PARA AÑADIR LIBROS
// ==================================================

function anadirDesdeFormulario(evento) {
    evento.preventDefault();

    if (biblioteca === null) { return; }   // los datos aún no han llegado

    const aviso = document.querySelector("#avisoAnadir");

    const codigo = codigoNuevo.value.trim();

    // Validar código
    if (!patronCodigo.test(codigo)) {
        aviso.textContent =
            "El código no cumple el formato ABC-1234 " +
            "(tres letras mayúsculas, guion y cuatro dígitos).";

        aviso.style.color = "red";

        return;
    }

    const titulo =
        document.querySelector("#tituloNuevo").value.trim();

    const autor =
        document.querySelector("#autorNuevo").value.trim();

    const genero =
        document.querySelector("#generoNuevo").value.trim();

    const tipo =
        document.querySelector("#tipoNuevo").value.trim();

    const fechaSalida =
        document.querySelector("#fechaNuevo").value;

    const descripcion =
        document.querySelector("#descripcionNuevo").value.trim();


    // Comprobar campos obligatorios
    if (
        titulo === "" ||
        autor === "" ||
        genero === "" ||
        tipo === "" ||
        fechaSalida === ""
    ) {
        aviso.textContent =
            "Faltan datos obligatorios para añadir el libro.";

        aviso.style.color = "red";

        return;
    }


    // Crear nuevo libro
    const nuevoLibro = new Libro({
        id: siguienteId(libros),
        codigo,
        titulo,
        autor,
        genero,
        tipo,
        fechaSalida,
        descripcion
    });


    // Añadir libro
    if (AñadirLibro(libros, nuevoLibro)) {

        aviso.textContent =
            `Libro añadido: ${nuevoLibro.titulo}`;

        aviso.style.color = "green";

        evento.target.reset();

        okCodigo.textContent = "";

        actualizar();

    } else {

        aviso.textContent =
            "No se pudo añadir el libro (ID duplicado).";

        aviso.style.color = "red";
    }
}


// ==================================================
// 10. EVENTOS DE LA PÁGINA
// ==================================================

buscador.addEventListener("input", actualizar);


document
    .querySelector("#ordenNombre")
    .addEventListener("click", () => {

        cambiarOrden("titulo", "texto");

    });


document
    .querySelector("#ordenNumero")
    .addEventListener("click", () => {

        cambiarOrden("id", "numero");

    });


document
    .querySelector("#ordenFecha")
    .addEventListener("click", () => {

        orden = {
            campo: "fechaSalida",
            tipo: "fecha",
            asc: false
        };

        guardarCookie("orden", JSON.stringify(orden), 30);

        actualizar();

    });


document
    .querySelector("#formAnadir")
    .addEventListener("submit", anadirDesdeFormulario);


// ==================================================
// 11. RECUPERAR EL ÚLTIMO ORDEN GUARDADO
// ==================================================

const ordenGuardado = leerCookie("orden");

if (ordenGuardado) {
    try {
        orden = JSON.parse(ordenGuardado);

    } catch (error) {
        console.warn(
            "Cookie 'orden' con formato no válido:",
            error.message
        );
    }
}


// Mostrar libros al cargar la página
// (con fetch esto se hace dentro del .then(); aquí biblioteca aún es null,
//  así que actualizar() entra en la guardia y no hace nada)
actualizar();


// ==================================================
// 12. PRUEBAS DE LAS FUNCIONES EN CONSOLA
// (se llaman desde el .then() del fetch, cuando los datos ya existen)
// ==================================================

function pruebasConsola() {
    listarTodos(libros);


    console.log("\n=== Primera llamada a filtrar con límite 2 ===");

    const resultado1 = filtrar(libros, 2);

    console.log(`Devuelve: ${resultado1}\n`);


    console.log("=== Segunda llamada a filtrar con límite 5 ===");

    const resultado2 = filtrar(libros, 5);

    console.log(`Devuelve: ${resultado2}\n`);


    // Buscar títulos que contengan "de"

    console.table(
        libros
            .map(libro => libro.titulo)
            .filter(titulo =>
                titulo.toLowerCase().includes("de")
            )
    );


    contarPorCategoria(libros, "genero");

    contarPorCategoria(libros, "tipo");

    contarPorCategoria(libros, "territorio");


    // ==================================================
    // 13. PRUEBA DE AÑADIR Y ELIMINAR
    // ==================================================

    const libroTemporal = new Libro({
        id: 9,
        titulo: "Libro de prueba",
        autor: "Autor de prueba",
        genero: "Prueba",
        tipo: "Novela",
        fechaSalida: "2026-01-01",
        descripcion: "Libro temporal para probar su alta y eliminación."
    });
    if (AñadirLibro(libros, libroTemporal)) {

        console.log("Libro añadido:", libroTemporal.titulo);

        console.log(
            "Libro eliminado:",
            EliminarLibro(libros, libroTemporal.id)
        );
    }


    // ==================================================
    // 14. ESTADÍSTICAS
    // ==================================================

    console.log(estadisticas(libros));

    console.log(estadisticas([]));
}