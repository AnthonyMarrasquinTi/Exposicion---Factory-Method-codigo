"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeneradorWord = void 0;
const GeneradorDocumento_1 = require("./GeneradorDocumento");
const WordDocumento_1 = require("../products/WordDocumento");
class GeneradorWord extends GeneradorDocumento_1.GeneradorDocumento {
    constructor(nombreArchivo = 'documento.docx', plantilla = 'Plantilla Estándar') {
        super();
        this.nombreArchivo = nombreArchivo;
        this.plantilla = plantilla;
    }
    crearDocumento(contenido) {
        return new WordDocumento_1.WordDocumento(contenido, this.nombreArchivo, this.plantilla);
    }
    obtenerNombreGenerador() {
        return 'GeneradorWord';
    }
}
exports.GeneradorWord = GeneradorWord;
