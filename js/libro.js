// js/libro.js
// La entidad Libro como clase, con constructor, getter, setter y métodos.

/**
 * Clase que representa un libro de la biblioteca.
 * El constructor recibe un objeto de datos y guarda cada campo.
 */
export class Libro {
    /**
     * Crea un libro a partir de un objeto de datos.
     * @param {Object} datos - El objeto con los datos del libro.
     * @param {number} datos.id - Identificador numérico (pasa por el setter).
     * @param {string} [datos.codigo] - Código del libro (por ejemplo, ABC-1234).
     * @param {string} datos.titulo - Título de la obra.
     * @param {string} datos.autor - Autor o autora.
     * @param {string} datos.genero - Género literario.
     * @param {string} datos.tipo - Tipo de obra (novela, teatro…).
     * @param {string} datos.fechaSalida - Fecha en formato AAAA-MM-DD.
     * @param {string} [datos.descripcion] - Resumen breve de la obra.
     * @param {number} [datos.paginas] - Número de páginas.
     */
    constructor(datos) {
        this.id = datos.id;             // pasa por el setter
        this.codigo = datos.codigo || "";
        this.titulo = datos.titulo;
        this.autor = datos.autor;
        this.genero = datos.genero;
        this.tipo = datos.tipo;
        this.fechaSalida = datos.fechaSalida;
        this.descripcion = datos.descripcion || "";

        this.paginas = datos.paginas || 0;
    }

    /**
     * Devuelve el ID del libro.
     * @returns {number} El ID del libro.
     */
    get id() {
        return this._id;
    }

    /**
     * Asigna el ID del libro. Solo admite números mayores que 0;
     * si el valor no es válido, lanza un error.
     * @param {number} valor - El ID que se quiere asignar.
     * @throws {Error} Si el valor no es un número o es menor o igual que 0.
     */
    set id(valor) {
        if (typeof valor !== "number" || valor <= 0) {
            throw new Error(
                `ID no válido en "${this.titulo || "libro"}": ${valor}`
            );
        }
        this._id = valor;
    }

    /**
     * Devuelve la fecha de salida en formato legible.
     * @returns {string} La fecha en formato "d de mes de aaaa".
     */
    get fechaTexto() {
        return new Date(this.fechaSalida + "T00:00").toLocaleDateString("es-ES", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    /**
     * Devuelve la descripción del libro para mostrarla en la tarjeta.
     * @returns {string} La descripción de la obra.
     */
    descripcionTarjeta() {
        return this.descripcion;
    }

    /**
     * Comprueba si el libro es más largo que el límite de páginas indicado.
     * Se usa en la página para marcar los libros largos.
     * @param {number} paginasLimite - Número de páginas a partir del cual se considera largo.
     * @returns {boolean} true si el libro supera el límite, false en caso contrario.
     */
    esLargo(paginasLimite) {
        return this.paginas > paginasLimite;
    }
}
