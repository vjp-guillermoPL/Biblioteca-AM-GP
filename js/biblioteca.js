import { Libro } from "./libro.js";
import { buscarPorTexto, anadirLibro, estadisticas } from "./logica.js";

/**
 * Clase que guarda la colección de libros y ofrece los métodos
 * para trabajar con ella (añadir, eliminar, buscar y listar).
 */
export class Biblioteca {
    /**
     * Crea una biblioteca con la lista de libros indicada.
     * @param {Libro[]} libros - Los libros que tendrá la biblioteca.
     */
    constructor(libros) {
        this._libros = libros;
    }

    /**
     * Crea una biblioteca desde los datos que llegan del fichero JSON.
     * Es un método static: se llama con el nombre de la clase.
     * @param {Object[]} datos - Los objetos de datos del fichero JSON.
     * @returns {Biblioteca} Una biblioteca con un Libro por cada objeto.
     */
    static desdeDatos(datos) {
        const libros = datos.map((d) => new Libro(d));
        return new Biblioteca(libros);
    }

    /**
     * Devuelve cuántos libros tiene la biblioteca.
     * @returns {number} El total de libros.
     */
    get total() {
        return this._libros.length;
    }

    /**
     * Devuelve una copia de los libros, para que nadie cambie la original.
     * @returns {Libro[]} Una copia de la lista de libros.
     */
    listar() {
        return [...this._libros];
    }

    /**
     * Añade un libro a la colección y le asigna el siguiente ID libre.
     * @param {Libro} libro - El libro que se quiere añadir.
     * @returns {Libro|false} El libro añadido, o false si no se pasó nada.
     */
    anadir(libro) {
        return anadirLibro(this._libros, libro);
    }

    /**
     * Elimina de la colección el libro con el ID indicado.
     * @param {number} id - El ID del libro a eliminar.
     * @returns {boolean} true si se eliminó, false si no existía.
     */
    eliminar(id) {
        for (let i = 0; i < this._libros.length; i++) {
            if (this._libros[i].id === id) {
                this._libros.splice(i, 1);
                return true;
            }
        }
        return false;
    }

    /**
     * Busca los libros cuyo título, autor, género o tipo contienen el texto.
     * No distingue mayúsculas y minúsculas.
     * @param {string} texto - El texto que se está buscando.
     * @returns {Libro[]} Los libros que contienen el texto.
     */
    buscar(texto) {
        return buscarPorTexto(this._libros, texto);
    }

    /**
     * Calcula las estadísticas de los libros de la biblioteca,
     * o de la lista que se le pase.
     * @param {Libro[]} lista - La lista de libros a analizar.
     * @returns {Object} Estadísticas: totalLibros, novelas, paginasTotales y mediaPaginas.
     */
    estadisticas(lista) {
        return estadisticas(lista);
    }
}
