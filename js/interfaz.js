// js/interfaz.js
// Funciones que interactúan con la página HTML.
// La interfaz habla con la clase Biblioteca, no con el array directamente.

import { Libro } from "./libro.js";
import {
    DIAS_RECIENTE,
    patronCodigo,
    ordenar,
    listarTodos,
    filtrar,
    contarPorCategoria,
    estadisticas,
    diasDesde,
    siguienteId
} from "./logica.js";
import { Biblioteca } from "./biblioteca.js";

const NOMBRE_APP = "Biblioteca-AM-GP";

// Los datos ya no se importan: llegan con fetch desde datos/libros.json.
// Hasta que lleguen, libros y biblioteca son null (guardia en actualizar()).
let libros = null;

let biblioteca = null;

/**
 * Pide el fichero JSON con fetch y devuelve los datos ya parseados.
 * Si la respuesta no es correcta, lanza un error.
 * @returns {Promise<Object[]>} La lista de libros como objetos de datos.
 * @throws {Error} Si la respuesta no es correcta.
 */
async function cargarLibros() {
    const respuesta = await fetch("datos/libros.json");

    if (!respuesta.ok) {
        throw new Error("Error " + respuesta.status);
    }

    return await respuesta.json();
}

/**
 * Arranca la aplicación: carga los datos, crea la biblioteca,
 * lanza las pruebas de consola y pinta la página.
 * Muestra "Cargando…" mientras espera y un mensaje de error si falla.
 */
async function iniciar() {
    const aviso = document.querySelector("#aviso");

    aviso.textContent = "Cargando…";

    try {
        const lista = await cargarLibros();

        // La biblioteca se crea desde los datos con el método static.
        biblioteca = Biblioteca.desdeDatos(lista);
        libros = biblioteca.listar();

        aviso.textContent = "";

        console.log("El principito:", libros[0].esLargo(300));
        console.log("Cien años de soledad:", libros[1].esLargo(300));
        console.log(`${NOMBRE_APP}: ${libros.length} libros`);
        console.table(libros);

        pruebasConsola();

        actualizar();

    } catch (error) {
        aviso.textContent = "No se pudieron cargar los datos.";
        console.log(error.message);
    }
}

iniciar();


// ==================================================
// 1. CREAR TARJETAS HTML
// ==================================================

/**
 * Crea la tarjeta HTML de un libro.
 * Usa getters y métodos de la clase Libro (fechaTexto, descripcionTarjeta, esLargo).
 * @param {Libro} libro - El libro que se va a pintar.
 * @returns {HTMLElement} La tarjeta creada.
 */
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

    // Reto 3: botones «Editar» y «Eliminar» con data-accion y data-id.
    // dataset guarda el id como texto; en el escuchador se pasa a número.
    const botonEditar = document.createElement("button");
    botonEditar.textContent = "Editar";
    botonEditar.dataset.accion = "editar";   // data-accion="editar"
    botonEditar.dataset.id = libro.id;       // data-id="<id del libro>"

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.dataset.accion = "eliminar"; // data-accion="eliminar"
    botonEliminar.dataset.id = libro.id;       // data-id="<id del libro>"

    tarjeta.append(botonEditar, botonEliminar);

    return tarjeta;
}


// ==================================================
// 2. PINTAR LIBROS Y ESTADÍSTICAS EN LA PÁGINA
// ==================================================

/**
 * Pinta la lista de libros en la página y, en el panel #estadisticas,
 * los datos que calcula la función estadisticas().
 * @param {Libro[]} lista - La lista de libros a pintar.
 */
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

    // El panel de estadísticas pinta lo que calcula estadisticas(),
    // no solo el número de libros encontrados.
    const datosEstadisticas = estadisticas(lista);

    const linea1 = document.createElement("p");
    linea1.textContent =
        `Libros encontrados: ${datosEstadisticas.totalLibros}`;

    const linea2 = document.createElement("p");
    linea2.textContent =
        `Novelas: ${datosEstadisticas.novelas}`;

    const linea3 = document.createElement("p");
    linea3.textContent =
        `Páginas totales: ${datosEstadisticas.paginasTotales}`;

    const linea4 = document.createElement("p");
    linea4.textContent =
        `Media de páginas: ${Math.round(datosEstadisticas.mediaPaginas)}`;

    estadisticasHTML.replaceChildren(linea1, linea2, linea3, linea4);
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

/**
 * Guarda una cookie con el nombre y valor indicados durante el número de días dado.
 * @param {string} nombre - El nombre de la cookie.
 * @param {string} valor - El valor de la cookie.
 * @param {number} dias - Cuántos días dura la cookie.
 */
function guardarCookie(nombre, valor, dias) {
    const segundos = dias * 24 * 60 * 60;

    const texto = encodeURIComponent(valor);

    document.cookie =
        `${nombre}=${texto}; max-age=${segundos}; path=/`;
}


/**
 * Lee el valor de una cookie por su nombre.
 * @param {string} nombre - El nombre de la cookie.
 * @returns {string|null} El valor de la cookie, o null si no existe.
 */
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

/**
 * Filtra (con la clase Biblioteca), ordena, pinta los libros y el resumen.
 */
function actualizar() {
    if (biblioteca === null) { return; }   // los datos aún no han llegado

    const texto = buscador.value;

    // Filtrar con la clase Biblioteca
    let lista = biblioteca.buscar(texto);

    // Ordenar
    if (orden.campo) {
        lista = ordenar(
            lista,
            orden.campo,
            orden.tipo,
            orden.asc
        );
    }

    // Pintar los libros y las estadísticas
    pintar(lista);

    // Pintar el resumen
    pintarResumen(lista.length);
}


// ==================================================
// 6. CAMBIAR ORDEN
// ==================================================

/**
 * Cambia el criterio de ordenación y lo guarda en la cookie.
 * @param {string} campo - El campo por el que se ordena.
 * @param {string} tipo - "texto", "numero" o "fecha".
 */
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

/**
 * Pinta el resumen de cuántos libros se están mostrando.
 * @param {number} mostrados - Cuántos libros se muestran.
 */
function pintarResumen(mostrados) {
    const resumen = document.querySelector("#resumen");

    if (mostrados > 0) {
        resumen.textContent =
            `Mostrando ${mostrados} de ${biblioteca.total} libros`;

    } else {
        const texto = document.querySelector("#buscador").value;

        resumen.textContent =
            `No hay libros que contengan «${texto}»`;
    }
}


// ==================================================
// 8. VALIDAR CAMPOS
// ==================================================

/**
 * Valida un campo mientras se escribe y muestra ✓ válido o ✗ no válido.
 * @param {HTMLInputElement} campo - El input que se valida.
 * @param {RegExp} patron - La expresión regular que debe cumplir.
 * @param {HTMLElement} salida - El elemento donde se muestra el resultado.
 */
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

/**
 * Maneja el envío del formulario: valida el código, comprueba
 * los campos obligatorios y, si todo está bien, añade el libro
 * con la clase Biblioteca.
 * @param {Event} evento - El evento de envío del formulario.
 */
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


    // Crear el nuevo libro como instancia de la clase Libro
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


    // Añadir el libro con la clase Biblioteca
    if (biblioteca.anadir(nuevoLibro)) {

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

// Reto 3: un solo escuchador en el contenedor del listado (delegación).
// Va fuera de pintar(): así no se añade otro cada vez que se repinta.
// closest("button") llega al botón aunque el clic caiga en su texto;
// dataset da texto, por eso Number() para el id.
const listado = document.querySelector("#listado");

listado.addEventListener("click", (event) => {
    const boton = event.target.closest("button");
    if (boton === null) {
        return;                 // el clic fue fuera de un botón
    }
    const id = Number(boton.dataset.id);
    if (boton.dataset.accion === "eliminar") {
        biblioteca.eliminar(id);
        actualizar();
    } else if (boton.dataset.accion === "editar") {
        const libro = biblioteca.listar().find((l) => l.id === id);
        document.querySelector("#aviso").textContent =
            `Editando… ${libro.titulo}`;
    }
});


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
// (con fetch esto se hace dentro de iniciar(); aquí biblioteca aún es null,
//  así que actualizar() entra en la guardia y no hace nada)
actualizar();


// ==================================================
// 12. PRUEBAS DE LAS FUNCIONES EN CONSOLA
// (se llaman desde iniciar(), cuando los datos ya existen)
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
        id: siguienteId(libros),
        titulo: "Libro de prueba",
        autor: "Autor de prueba",
        genero: "Prueba",
        tipo: "Novela",
        fechaSalida: "2026-01-01",
        descripcion: "Libro temporal para probar su alta y eliminación."
    });

    // Se añade y se elimina con la clase Biblioteca, para no tocar
    // directamente el array: así el libro temporal no se queda pintado.
    if (biblioteca.anadir(libroTemporal)) {

        console.log("Libro añadido:", libroTemporal.titulo);

        console.log(
            "Libro eliminado:",
            biblioteca.eliminar(libroTemporal.id)
        );
    }


    // ==================================================
    // 14. ESTADÍSTICAS
    // ==================================================

    console.log(estadisticas(libros));

    console.log(estadisticas([]));
}
