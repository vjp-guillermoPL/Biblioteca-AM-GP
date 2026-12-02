// js/logica.js
// Funciones que trabajan con los datos.

export const LIBROS_ANTIGUOS = "1800-01-01";

export const DIAS_RECIENTE = 30;

// Patrones de validación.

export const patronCodigo = /^[A-Z]{3}-\d{4}$/;

export const patronTelefono = /^[6789]\d{8}$/;

export const patronCorreo = /^[A-Za-z0-9._-]+@[A-Za-z0-9-]+\.[A-Za-z]{2,}$/;


// ==================================================
// 1. LISTAR TODOS LOS LIBROS
// ==================================================

/**
 * Lista en la consola todos los libros de la colección.
 * @param {Libro[]} coleccion - La colección de libros.
 */
export function listarTodos(coleccion) {
    console.log("-- Todos los libros --");

    for (const libro of coleccion) {
        const etiqueta =
            libro.fechaSalida <= LIBROS_ANTIGUOS
                ? "Antiguo"
                : "Reciente";

        console.log(
            `ID: ${libro.id}, Título: ${libro.titulo}, ` +
            `Autor: ${libro.autor}, Etiqueta: ${etiqueta}`
        );
    }
}


// ==================================================
// 2. FILTRAR LIBROS CON UNA CONDICIÓN Y UN LÍMITE
// ==================================================

/**
 * Filtra los libros de tipo Novela con género distinto de Novela,
 * hasta llegar al límite indicado.
 * @param {Libro[]} coleccion - La colección de libros.
 * @param {number} limite - Número máximo de libros a mostrar.
 * @returns {number} Cuántos libros cumplen la condición.
 */
export function filtrar(coleccion, limite) {
    let encontrados = 0;

    console.log(
        "--- Filtro: tipo Novela y género distinto de Novela ---"
    );

    for (
        let i = 0;
        i < coleccion.length && encontrados < limite;
        i++
    ) {
        const libro = coleccion[i];

        if (
            libro.tipo === "Novela" &&
            libro.genero !== "Novela"
        ) {
            console.log(
                `${libro.id}. ${libro.titulo} - ${libro.genero}`
            );

            encontrados++;
        }
    }

    console.log(
        `${encontrados} de ${coleccion.length} libros cumplen la condición`
    );

    return encontrados;
}


// ==================================================
// 3. CONTAR LIBROS POR CATEGORÍA
// ==================================================

/**
 * Cuenta los libros agrupándolos por género, tipo o antigüedad.
 * @param {Libro[]} coleccion - La colección de libros.
 * @param {string} criterio - "genero", "tipo" o "territorio".
 * @returns {Object} Un objeto con cada categoría y su cantidad.
 */
export function contarPorCategoria(coleccion, criterio) {
    console.log(`--- Conteo por ${criterio} ---`);

    if (
        criterio !== "genero" &&
        criterio !== "tipo" &&
        criterio !== "territorio"
    ) {
        console.warn(
            `Criterio inesperado: ${criterio}. ` +
            "Usa 'genero', 'tipo' o 'territorio'."
        );
        return;
    }

    const conteos = coleccion
        .filter((libro) => typeof libro.id === "number" && !isNaN(libro.id))
        .reduce((acc, libro) => {
            let categoria;
            if (criterio === "genero") {
                categoria = libro.genero;
            } else if (criterio === "tipo") {
                categoria = libro.tipo;
            } else {
                categoria =
                    libro.fechaSalida <= LIBROS_ANTIGUOS
                        ? "Antiguo"
                        : "Reciente";
            }

            acc[categoria] = (acc[categoria] || 0) + 1;
            return acc;
        }, {});

    for (const categoria of Object.keys(conteos)) {
        console.log(`${categoria}: ${conteos[categoria]} libro(s)`);
    }

    return conteos;
}


// ==================================================
// 4. BUSCAR LIBROS POR TEXTO
// ==================================================

/**
 * Busca los libros cuyo título, autor, género o tipo contienen el texto.
 * No distingue mayúsculas y minúsculas.
 * @param {Libro[]} coleccion - La colección de libros.
 * @param {string} texto - El texto que se busca.
 * @returns {Libro[]} Los libros que contienen el texto.
 */
export function buscarPorTexto(coleccion, texto) {
    const buscado = String(texto || "")
        .toLowerCase()
        .trim();

    return coleccion.filter(libro => {
        return (
            String(libro.titulo).toLowerCase().includes(buscado) ||
            String(libro.autor).toLowerCase().includes(buscado) ||
            String(libro.genero).toLowerCase().includes(buscado) ||
            String(libro.tipo).toLowerCase().includes(buscado)
        );
    });
}


// ==================================================
// 5. ORDENAR LIBROS
// ==================================================

/**
 * Ordena una copia de la colección por el campo indicado.
 * @param {Libro[]} coleccion - La colección a ordenar.
 * @param {string} campo - El campo por el que se ordena.
 * @param {string} tipo - "texto", "numero" o "fecha".
 * @param {boolean} asc - true para ascendente, false para descendente.
 * @returns {Libro[]} Una nueva lista ordenada.
 */
export function ordenar(coleccion, campo, tipo, asc) {
    const copia = [...coleccion];

    copia.sort((a, b) => {
        let resultado;

        if (tipo === "numero") {
            resultado = Number(a[campo]) - Number(b[campo]);

        } else if (tipo === "fecha") {
            resultado =
                crearFecha(a[campo]) - crearFecha(b[campo]);

        } else {
            resultado = String(a[campo]).localeCompare(
                String(b[campo]),
                "es",
                { sensitivity: "base" }
            );
        }

        return asc ? resultado : -resultado;
    });

    return copia;
}


// ==================================================
// 6. AÑADIR LIBRO
// ==================================================

/**
 * Añade un libro a la colección y le asigna el siguiente ID libre.
 * @param {Libro[]} coleccion - La colección de libros.
 * @param {Libro} libro - El libro que se quiere añadir.
 * @returns {Libro|false} El libro añadido, o false si no se pasó nada.
 */
export function anadirLibro(coleccion, libro) {
    if (!libro) {
        console.warn("No se puede añadir un libro vacío.");
        return false;
    }

    libro.id = siguienteId(coleccion);
    coleccion.push(libro);

    return libro;
}


// ==================================================
// 7. ELIMINAR LIBRO
// ==================================================

/**
 * Elimina de la colección el libro con el ID indicado.
 * @param {Libro[]} coleccion - La colección de libros.
 * @param {number} id - El ID del libro a eliminar.
 * @returns {boolean} true si se eliminó, false si no existía.
 */
export function eliminarLibro(coleccion, id) {
    for (let i = 0; i < coleccion.length; i++) {
        if (coleccion[i].id === id) {
            coleccion.splice(i, 1);
            return true;
        }
    }

    return false;
}


// ==================================================
// 8. ESTADÍSTICAS
// ==================================================

/**
 * Calcula las estadísticas de una lista de libros con map, filter y reduce.
 * @param {Libro[]} lista - La lista de libros a analizar.
 * @returns {Object} totalLibros, novelas, paginasTotales y mediaPaginas.
 */
export function estadisticas(lista) {
    const paginas = lista.map((libro) => libro.paginas);

    const paginasTotales = paginas.reduce(
        (suma, pag) => suma + pag,
        0
    );

    const novelas = lista.filter(
        (libro) => libro.tipo === "Novela"
    ).length;

    const mediaPaginas = lista.length > 0
        ? paginasTotales / lista.length
        : 0;

    return {
        totalLibros: lista.length,
        novelas,
        paginasTotales,
        mediaPaginas
    };
}


// ==================================================
// FUNCIONES AUXILIARES DE FECHAS E ID
// ==================================================

/**
 * Convierte un texto de fecha (AAAA-MM-DD) en un objeto Date.
 * @param {string} texto - La fecha en formato AAAA-MM-DD.
 * @returns {Date} La fecha correspondiente.
 */
export function crearFecha(texto) {
    return new Date(texto + "T00:00");
}

/**
 * Devuelve la fecha en formato legible (por ejemplo, "6 de abril de 1943").
 * @param {string} texto - La fecha en formato AAAA-MM-DD.
 * @returns {string} La fecha en formato legible.
 */
export function fechaLegible(texto) {
    return crearFecha(texto).toLocaleDateString("es-ES", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

/**
 * Calcula cuántos días han pasado desde una fecha hasta hoy.
 * @param {string} texto - La fecha en formato AAAA-MM-DD.
 * @returns {number} Número de días transcurridos.
 */
export function diasDesde(texto) {
    const MS_DIA = 24 * 60 * 60 * 1000;

    const ms = Date.now() - crearFecha(texto).getTime();

    return Math.floor(ms / MS_DIA);
}

/**
 * Calcula el siguiente ID libre de la colección (el mayor + 1).
 * @param {Libro[]} coleccion - La colección de libros.
 * @returns {number} El siguiente ID disponible.
 */
export function siguienteId(coleccion) {
    const maximo = coleccion.reduce((max, libro) => {
        if (typeof libro.id === "number" && !isNaN(libro.id)) {
            return Math.max(max, libro.id);
        }
        return max;
    }, 0);
    return maximo + 1;
}